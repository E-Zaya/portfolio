import "server-only";

import { Client } from "@notionhq/client";
import type {
  PageObjectResponse,
  QueryDatabaseParameters,
} from "@notionhq/client/build/src/api-endpoints";
import { NotionToMarkdown } from "notion-to-md";
import { replaceNotionMarkdownImages } from "@/lib/blog-content-images";
import { withNotionRetry } from "@/lib/notion-retry";

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

export const n2m = new NotionToMarkdown({ notionClient: notion });

function getBlogDatabaseId(): string {
  const dbId = process.env.NOTION_BLOG_DB_ID ?? "";

  if (!dbId) {
    throw new Error("Missing NOTION_BLOG_DB_ID");
  }

  return dbId;
}

// ブログ記事はページ言語ごとに表示対象を調整する
// ja → ja
// mn → ja + mn
// en → ja + en
function normalizeBlogLangs(lang?: string): string[] | undefined {
  if (!lang) return undefined;

  if (lang === "mn") return ["ja", "mn"];
  if (lang === "en") return ["ja", "en"];

  return [lang];
}

export type PostMeta = {
  id: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  published: boolean;
  slug: string;
  cover: string;
  readingTime: number;
  // Notion の Pinned (checkbox)。ON の記事は一覧の先頭と記事下の「おすすめ記事」に出る
  pinned: boolean;
  // Notion の Lang (select)。mn・en の一覧にも ja の記事が出るので、記事そのものの言語を持つ
  lang: string;
};

export type Post = PostMeta & {
  content: string;
};

type BlogPage = PageObjectResponse;

type NotionTag = {
  name?: string;
};

function getTextFromRichText(
  value: { plain_text?: string }[] | undefined,
): string {
  return (
    value
      ?.map((item) => item.plain_text ?? "")
      .join("")
      .trim() ?? ""
  );
}

function pageToPostMeta(page: BlogPage): PostMeta {
  const props = page.properties;

  const titleProperty = props.Title;
  const dateProperty = props.Date;
  const categoryProperty = props.Category;
  const tagsProperty = props.Tags;
  const summaryProperty = props.Summary;
  const publishedProperty = props.Published;
  const slugProperty = props.Slug;
  const readingTimeProperty = props.ReadingTime;
  const pinnedProperty = props.Pinned;
  const langProperty = props.Lang;

  // slug を先に確定させて cover パスの生成に使う
  const slug =
    slugProperty?.type === "rich_text"
      ? getTextFromRichText(slugProperty.rich_text) || page.id
      : page.id;

  return {
    id: page.id,

    title:
      titleProperty?.type === "title"
        ? getTextFromRichText(titleProperty.title)
        : "",

    date: dateProperty?.type === "date" ? (dateProperty.date?.start ?? "") : "",

    category:
      categoryProperty?.type === "select"
        ? (categoryProperty.select?.name ?? "diary")
        : "diary",

    tags:
      tagsProperty?.type === "multi_select"
        ? tagsProperty.multi_select
            .map((tag: NotionTag) => tag.name ?? "")
            .filter(Boolean)
        : [],

    summary:
      summaryProperty?.type === "rich_text"
        ? getTextFromRichText(summaryProperty.rich_text)
        : "",

    published:
      publishedProperty?.type === "checkbox"
        ? publishedProperty.checkbox
        : false,

    slug,

    // Notion の期限付き S3 URL を使わず、public 配下の静的パスを使う
    // 画像ファイルは /public/images/blog/{slug}.png に配置する想定
    cover: `/images/blog/${slug}.png`,

    // Notion DB の ReadingTime (Number) プロパティを使用
    // プロパティが未設定の場合は 1 分として扱う
    readingTime:
      readingTimeProperty?.type === "number"
        ? (readingTimeProperty.number ?? 1)
        : 1,

    pinned:
      pinnedProperty?.type === "checkbox" ? pinnedProperty.checkbox : false,

    lang:
      langProperty?.type === "select" ? (langProperty.select?.name ?? "ja") : "ja",
  };
}

function toFilter(
  filter: QueryDatabaseParameters["filter"],
): QueryDatabaseParameters["filter"] {
  return filter;
}

export async function getBlogPosts(lang?: string): Promise<PostMeta[]> {
  const blogLangs = normalizeBlogLangs(lang);

  const filter = blogLangs
    ? toFilter({
        and: [
          { property: "Published", checkbox: { equals: true } },
          {
            or: blogLangs.map((blogLang) => ({
              property: "Lang",
              select: { equals: blogLang },
            })),
          },
        ],
      })
    : toFilter({
        property: "Published",
        checkbox: { equals: true },
      });

  const response = await withNotionRetry(() =>
    notion.databases.query({
      database_id: getBlogDatabaseId(),
      filter,
      sorts: [{ property: "Date", direction: "descending" }],
    }),
  );

  const posts = response.results
    .filter((page): page is BlogPage => page.object === "page")
    .map(pageToPostMeta);

  // Pin した記事を先頭へ。並べ替えは安定なので、それぞれの中は Date の新しい順のまま
  return [...posts].sort((a, b) => Number(b.pinned) - Number(a.pinned));
}

export async function getBlogPost(
  slug: string,
  lang?: string,
): Promise<Post | null> {
  const blogLangs = normalizeBlogLangs(lang);

  const filter = blogLangs
    ? toFilter({
        and: [
          { property: "Published", checkbox: { equals: true } },
          { property: "Slug", rich_text: { equals: slug } },
          {
            or: blogLangs.map((blogLang) => ({
              property: "Lang",
              select: { equals: blogLang },
            })),
          },
        ],
      })
    : toFilter({
        and: [
          { property: "Published", checkbox: { equals: true } },
          { property: "Slug", rich_text: { equals: slug } },
        ],
      });

  const response = await withNotionRetry(() =>
    notion.databases.query({
      database_id: getBlogDatabaseId(),
      filter,
      page_size: 1,
    }),
  );

  const page = response.results.find(
    (result): result is BlogPage => result.object === "page",
  );

  if (!page) return null;

  const meta = pageToPostMeta(page);
  const mdBlocks = await withNotionRetry(() => n2m.pageToMarkdown(page.id));
  const content = replaceNotionMarkdownImages(
    n2m.toMarkdownString(mdBlocks).parent,
    meta.slug,
  );

  return {
    ...meta,
    content,
  };
}

export function getAllTags(posts: PostMeta[]): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags)))
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
}
