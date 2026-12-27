"use client";

import { getMessages, type Locale } from "@/lib/i18n";

type Props = {
  tags: string[];
  activeTag: string;
  onTagChange: (tag: string) => void;
  locale: Locale;
};

export default function BlogFilter({
  tags,
  activeTag,
  onTagChange,
  locale,
}: Props) {
  const t = getMessages(locale).blog;

  const baseClass =
    "min-h-11 rounded-full border px-4 text-sm font-normal transition-colors";
  const activeClass =
    "border-transparent bg-(--foreground) text-(--background)";
  const inactiveClass =
    "border-(--line) text-soft hover:text-foreground";

  return (
    <div className="space-y-3">
      <p className="text-sm font-normal text-soft">{t.filterLabel}</p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={activeTag === "all"}
          onClick={() => onTagChange("all")}
          className={`${baseClass} ${
            activeTag === "all" ? activeClass : inactiveClass
          }`}
        >
          {t.allTags}
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={activeTag === tag}
            onClick={() => onTagChange(tag)}
            className={`${baseClass} ${
              activeTag === tag ? activeClass : inactiveClass
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}