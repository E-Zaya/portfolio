import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { remark } from "remark";
import html from "remark-html";
import { getBlogPost, getBlogPosts } from "@/lib/notion";
import BlogPostHero from "@/components/blog/BlogPostHero";
import BlogPostTOC, { type BlogHeading } from "@/components/blog/BlogPostTOC";
import RelatedPostsRow from "@/components/blog/RelatedPostsRow";
import CodeCopy from "@/components/blog/CodeCopy";
import { getMessages, isLocale, locales, type Locale } from "@/lib/i18n";
import { altLanguages } from "@/lib/seo";
import {
  escapeHtmlAttribute,
  getRelatedPosts,
  slugifyHeading,
} from "@/components/blog/blog-utils";

// Refresh Notion-powered blog posts without requiring a redeploy.
export const revalidate = 300;
export const dynamic = "force-static";
export const dynamicParams = true;

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    try {
      const posts = await getBlogPosts(locale);
      for (const post of posts) {
        params.push({ locale, slug: post.slug });
      }
    } catch {
      // Notion API が build 時に失敗してもスキップ
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ja";
  const t = getMessages(locale).blog;
  const post = await getBlogPost(slug, locale);

  if (!post) {
    return { title: t.notFoundTitle };
  }

  // mn・en のページにも ja の記事が出る。検索には、記事そのものの言語の URL を正として伝える
  const postLocale: Locale = isLocale(post.lang) ? post.lang : locale;

  return {
    title: post.title || t.notFoundTitle,
    description: post.summary || t.noSummary,
    alternates:
      postLocale === locale
        ? {
            canonical: `/${locale}/blog/${slug}`,
            languages: altLanguages(`/blog/${slug}`),
          }
        : { canonical: `/${postLocale}/blog/${slug}` },
    openGraph: {
      title: post.title || t.notFoundTitle,
      description: post.summary || t.noSummary,
      type: "article",
      url: `/${locale}/blog/${slug}`,
      locale: locale === "ja" ? "ja_JP" : locale === "mn" ? "mn_MN" : "en_US",
      // images は opengraph-image.tsx で自動生成されるためここでは指定しない
    },
    twitter: {
      card: "summary_large_image",
      title: post.title || t.notFoundTitle,
      description: post.summary || t.noSummary,
    },
  };
}

function createHeadingIdFactory() {
  const used = new Map<string, number>();

  return (text: string) => {
    const base = slugifyHeading(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);

    return count === 0 ? base : `${base}-${count + 1}`;
  };
}

function injectIds(
  htmlStr: string,
  tocLabel: string,
): { newHtml: string; headings: BlogHeading[] } {
  const headings: BlogHeading[] = [];
  const makeId = createHeadingIdFactory();

  const newHtml = htmlStr.replace(/<h([1-3])>(.*?)<\/h\1>/g, (_, level, inner) => {
    const text = String(inner).replace(/<[^>]+>/g, "").trim();
    const id = makeId(text);
    const headingLevel = Number(level) as 1 | 2 | 3;
    const ariaLabel = escapeHtmlAttribute(`${tocLabel} ${text}`.trim());

    if (headingLevel === 2 || headingLevel === 3) {
      headings.push({
        id,
        text,
        level: headingLevel,
      });
    }

    return `<h${level} id="${id}" class="heading scroll-mt-28"><a href="#${id}" class="anchor" aria-label="${ariaLabel}">#</a>${inner}</h${level}>`;
  });

  return { newHtml, headings };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ja";

  const post = await getBlogPost(slug, locale);
  if (!post) notFound();

  // notFound() 後の型を明示的に確定させる
  const currentPost = post;

  const processed = await remark().use(html, { sanitize: true }).process(currentPost.content);
  const rawHtml = processed.toString();
  const t = getMessages(locale).blog;
  const { newHtml, headings } = injectIds(rawHtml, t.tocItemAria);

  const allPosts = await getBlogPosts(locale);
  const recommended = allPosts
    .filter((post) => post.pinned && post.slug !== currentPost.slug)
    .slice(0, 3);
  const recommendedSlugs = new Set(recommended.map((post) => post.slug));
  const related = getRelatedPosts(
    allPosts.filter((post) => !recommendedSlugs.has(post.slug)),
    currentPost,
    3,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: currentPost.title,
    description: currentPost.summary ?? "",
    datePublished: currentPost.date ?? new Date().toISOString(),
    author: {
      "@type": "Person",
      name: "Zaya E",
      url: "https://www.ezaya.dev",
    },
    publisher: {
      "@type": "Person",
      name: "Zaya E",
      url: "https://www.ezaya.dev",
    },
    url: `https://www.ezaya.dev/${locale}/blog/${slug}`,
    image: `https://www.ezaya.dev/${locale}/blog/${slug}/opengraph-image`,
    inLanguage: locale === "ja" ? "ja" : locale === "mn" ? "mn" : "en",
  };

  return (
    <main className="section-space pb-10 sm:pb-14 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-custom">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8">
          <div className="space-y-6 sm:space-y-8">
            <BlogPostHero post={currentPost} locale={locale} />

            {/* mobile の目次: hero直下に表示 */}
            <div className="lg:hidden">
              <BlogPostTOC headings={headings} locale={locale} mode="mobile" />
            </div>

            <article className="border-t border-(--line) pt-8">
              <CodeCopy locale={locale} />
              <div
                className="blog-article mx-auto max-w-[74ch]"
                dangerouslySetInnerHTML={{ __html: newHtml }}
              />
            </article>

            <RelatedPostsRow posts={recommended} locale={locale} title={t.recommended} />

            <RelatedPostsRow posts={related} locale={locale} />
          </div>

          {/* desktop の目次: 右サイドのみ */}
          <aside className="hidden lg:block">
            <BlogPostTOC headings={headings} locale={locale} mode="desktop" />
          </aside>
        </div>
      </div>
    </main>
  );
} 
