"use client";

import { track } from "@vercel/analytics";
import Button from "@/components/ui/Button";
import { getMessages, type Locale } from "@/lib/i18n";

/** Hero のボタン 2 つ。幅は文字に合わせ、スマホでも横に並べる */
export default function HeroCtas({ locale }: { locale: Locale }) {
  const t = getMessages(locale).hero;

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3 lg:justify-start">
      <Button
        href={`/${locale}#apps`}
        variant="primary"
        size="compact"
        className="min-h-12 whitespace-nowrap px-6 text-sm font-semibold sm:px-8 sm:py-4 sm:text-base"
        onClick={() => track("Hero Apps Click", { locale })}
      >
        {t.primaryCta}
      </Button>

      <Button
        href={`/${locale}/about`}
        variant="line"
        size="compact"
        className="min-h-12 whitespace-nowrap px-6 text-sm font-semibold sm:px-8 sm:py-4 sm:text-base"
        onClick={() => track("Hero About Click", { locale })}
      >
        {t.secondaryCta}
      </Button>
    </div>
  );
}
