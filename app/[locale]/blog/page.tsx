import Link from "next/link";
import { getBlogPosts, getAllTags } from "@/lib/notion";
import BlogListClient from "@/components/blog/BlogListClient";
import { getMessages, isLocale, withLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

// Refresh the Notion-powered blog index without requiring a redeploy.
export const revalidate = 300;

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return buildPageMetadata(params, "blog", "/blog");
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ja";

  const t = getMessages(locale).blog;
  const posts = await getBlogPosts(locale);
  const tags = getAllTags(posts);

  return (
    <main className="section-space pb-12 sm:pb-16 md:pb-20">
      <section className="container-custom">
        <nav
          aria-label={t.breadcrumbAria}
          // Keep only the breadcrumb and remove the oversized hero/title block.
          className="mb-2 flex flex-wrap items-center gap-2 text-sm text-soft"
        >
          <Link
            href={withLocale(locale, "/")}
            className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
          >
            {t.breadcrumbHome}
          </Link>

          <span className="text-muted">/</span>

          <span className="font-normal text-foreground">{t.breadcrumbBlog}</span>
        </nav>

        {/* Leave a little breathing room so the list does not start too abruptly. */}
        <div className="pt-1 md:pt-2">
          <BlogListClient posts={posts} tags={tags} locale={locale} />
        </div>
      </section>
    </main>
  );
}
