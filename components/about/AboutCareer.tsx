import { ArrowUpRight } from "lucide-react";
import { getMessages, type Locale } from "@/lib/i18n";

// 経歴の年表。幅は上の手紙にそろえる
export default function AboutCareer({ locale }: { locale: Locale }) {
  const t = getMessages(locale).about.career;

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">
        {t.title}
      </h2>

      <dl className="mt-6">
        {t.rows.map((row) => (
          <div
            key={row.when}
            className="grid gap-x-6 gap-y-1 border-t border-(--line) py-4 sm:grid-cols-[7.5rem_1fr]"
          >
            <dt className="text-sm font-bold text-foreground tabular-nums sm:pt-0.5">
              {row.when}
            </dt>
            <dd className="text-sm leading-7 text-soft">{row.what}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 border-t border-(--line) pt-5 text-sm leading-7 text-soft">
        {t.note}
        <a
          href={t.noteLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 w-fit items-center gap-1 font-bold text-foreground underline-offset-4 hover:underline"
        >
          {t.noteLink.label}
          <ArrowUpRight aria-hidden size={14} strokeWidth={1.8} />
        </a>
      </p>
    </div>
  );
}
