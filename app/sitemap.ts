import type { MetadataRoute } from "next";
import { appItems } from "@/data/apps";
import { isLocale, locales } from "@/lib/i18n";
import { getBlogPosts } from "@/lib/notion";

const BASE_URL = "https://www.ezaya.dev";

type PageConfig = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const staticPages: PageConfig[] = [
  { path: "",          changeFrequency: "weekly",  priority: 1.0 },
  { path: "/about",    changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact",  changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog",     changeFrequency: "weekly",  priority: 0.9 },
  { path: "/privacy",  changeFrequency: "yearly",  priority: 0.3 },
];

// 自分のアプリのページ (data/apps.ts)
const appPages: PageConfig[] = appItems.map((app) => ({
  path: `/apps/${app.slug}`,
  changeFrequency: "monthly",
  priority: 0.8,
}));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of locales) {
    for (const page of [...staticPages, ...appPages]) {
      entries.push({
        url: `${BASE_URL}/${locale}${page.path}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: {
            ...Object.fromEntries(
              locales.map((l) => [l, `${BASE_URL}/${l}${page.path}`])
            ),
            // 日本語が主言語 = 言語不明の訪問者にも /ja を既定として提示
            "x-default": `${BASE_URL}/ja${page.path}`,
          },
        },
      });
    }
  }

  // ブログの記事は、記事そのものの言語の URL だけを載せる
  try {
    for (const post of await getBlogPosts()) {
      const locale = isLocale(post.lang) ? post.lang : "ja";
      const date = post.date ? new Date(post.date) : now;
      entries.push({
        url: `${BASE_URL}/${locale}/blog/${post.slug}`,
        lastModified: Number.isNaN(date.getTime()) ? now : date,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  } catch {
    // Notion に届かないときは、記事なしの sitemap を返す
  }

  return entries;
}
