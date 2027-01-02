import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionShell from "@/components/ui/SectionShell";
import { getMessages, type Locale } from "@/lib/i18n";

/**
 * 「仕事のご相談」。サイトの主役は自分のアプリなので、
 * 受ける仕事は料金表を出さず、できることの一覧と連絡先だけにする。
 */
export default function WorkWithMe({ locale }: { locale: Locale }) {
  const t = getMessages(locale).services.work;

  return (
    <SectionShell>
      <div className="mx-auto max-w-3xl">
        <h1 className="heading-display section-title jp-phrase text-balance">
          {t.title}
        </h1>
        <p className="jp-body mt-6 max-w-2xl text-base text-soft sm:text-lg">
          {t.description}
        </p>

        <h2 className="mt-14 text-sm font-bold text-muted">{t.itemsTitle}</h2>
        <ul className="mt-4 border-t border-border">
          {t.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-1 border-b border-border py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8"
            >
              <p className="text-base font-bold text-foreground">
                {item.title}
              </p>
              <p className="text-sm leading-7 text-soft">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={`/${locale}/contact`}
            variant="primary"
            size="compact"
            className="min-h-12 font-bold sm:px-8"
          >
            <MessageCircle aria-hidden size={17} strokeWidth={1.9} />
            {t.cta}
          </Button>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-bold text-foreground underline-offset-4 hover:underline"
          >
            {t.casesLink}
            <ArrowUpRight aria-hidden size={16} strokeWidth={1.9} />
          </Link>
        </div>
      </div>
    </SectionShell>
  );
}
