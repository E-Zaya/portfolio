"use client";
import Image from "next/image";
import Link from "next/link";
import { Clock3, Pin } from "lucide-react";
import { getMessages, withLocale, type Locale } from "@/lib/i18n";
import type { PostMeta } from "@/lib/notion";
import {
  formatPostDate,
  getCategoryLabel,
  getPostReadingMinutes,
  getSafeCategory,
  getSafeSummary,
  getSafeTitle,
  getVisibleTags,
} from "@/components/blog/blog-utils";

type Props = {
  post: PostMeta;
  locale: Locale;
};

export default function BlogCard({ post, locale }: Props) {
  const t = getMessages(locale).blog;

  const title = getSafeTitle(post.title, t.untitled);
  const summary = getSafeSummary(post.summary, t.noSummary);
  const category = getCategoryLabel(
    getSafeCategory(post.category, t.uncategorized),
    locale,
    t.uncategorized,
  );
  const readTime = getPostReadingMinutes(post);
  const visibleTags = getVisibleTags(post.tags);
  const formattedDate = formatPostDate(post.date, locale) ?? t.noDate;

  return (
    <article className="group h-full">
      <Link href={withLocale(locale, `/blog/${post.slug}`)} className="flex h-full flex-col">
        {post.cover ? (
          <div className="relative aspect-[1.75/1] overflow-hidden rounded-md bg-card-strong">
            <Image
              src={post.cover}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="grid aspect-[1.75/1] place-items-center rounded-md bg-card-strong px-6 text-center text-lg font-semibold text-foreground">
            {category}
          </div>
        )}

        <div className="flex flex-1 flex-col pt-4">
          <div className="mb-2 flex items-center gap-4 text-xs text-muted">
            <span>{formattedDate}</span>

            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" />
              {t.minRead(readTime)}
            </span>
          </div>

          {post.pinned ? (
            <span className="mb-2 inline-flex w-fit items-center gap-1 text-xs font-semibold text-foreground">
              <Pin className="h-3.5 w-3.5" aria-hidden="true" />
              {t.pinnedBadge}
            </span>
          ) : null}

          <h2 className="line-clamp-2 text-xl font-semibold text-foreground underline-offset-4 group-hover:underline">
            {title}
          </h2>

          {visibleTags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}

          <p className="mt-3 line-clamp-3 text-sm leading-7 text-soft">{summary}</p>

          <span className="mt-auto pt-4 text-sm font-bold text-foreground">{t.readMore}</span>
        </div>
      </Link>
    </article>
  );
}
