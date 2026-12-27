import Link from "next/link";
import { getMessages, withLocale, type Locale } from "@/lib/i18n";
import type { PostMeta } from "@/lib/notion";
import {
  formatPostDate,
  getSafeSummary,
  getSafeTitle,
} from "@/components/blog/blog-utils";

type Props = {
  posts: PostMeta[];
  locale: Locale;
  // 見出し。省略時は「関連記事」
  title?: string;
};

export default function RelatedPostsRow({ posts, locale, title }: Props) {
  const t = getMessages(locale).blog;

  if (!posts.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
        {title ?? t.related}
      </h2>

      <div className="grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => {
          const title = getSafeTitle(post.title, t.untitled);
          const summary = getSafeSummary(post.summary, t.noSummary);
          const formattedDate = formatPostDate(post.date, locale) ?? t.noDate;

          return (
            <Link
              key={post.slug}
              href={withLocale(locale, `/blog/${post.slug}`)}
              className="group block"
            >
              <article className="h-full border-t border-(--line) py-5">
                <div className="text-xs text-muted">{formattedDate}</div>

                <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-foreground underline-offset-4 group-hover:underline">
                  {title}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-soft">
                  {summary}
                </p>

                <span className="mt-4 inline-flex text-sm font-normal text-foreground">
                  {t.readMore}
                </span>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}