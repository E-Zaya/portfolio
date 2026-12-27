"use client";

import { track } from "@vercel/analytics";
import Button from "@/components/ui/Button";
import { getMessages, type Locale } from "@/lib/i18n";

/** Hero のボタン 2 つ。スマホでも横に並べる */
export default function HeroCtas({ locale }: { locale: Locale }) {
  const t = getMessages(locale).hero;

  return (
    <div className="grid w-full grid-cols-2 items-center gap-3 sm:flex sm:w-auto sm:justify-center lg:justify-start">
      <Button
        href={`/${locale}#apps`}
        variant="primary"
        size="compact"
        className="min-h-12 w-full whitespace-nowrap max-sm:px-3 font-bold sm:w-auto sm:px-8 sm:py-4 sm:text-base"
        onClick={() => track("Hero Apps Click", { locale })}
      >
        {t.primaryCta}
      </Button>

      <Button
        href={`/${locale}/about`}
        variant="secondary"
        size="compact"
        className="min-h-12 w-full whitespace-nowrap max-sm:px-3 font-semibold sm:w-auto sm:px-8 sm:py-4 sm:text-base"
        onClick={() => track("Hero About Click", { locale })}
      >
        {t.secondaryCta}
      </Button>
    </div>
  );
}
