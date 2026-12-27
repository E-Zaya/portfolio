import Image from "next/image";
import AboutHero from "@/components/about/AboutHero";
import AboutStrengths from "@/components/about/AboutStrengths";
import AppProcess from "@/components/about/process/AppProcess";
import Skills from "@/components/home/Skills";
import { getMessages, type Locale } from "@/lib/i18n";

export default function AboutContent({ locale }: { locale: Locale }) {
  return (
    <div className="section-flow">
    <section className="section-space">
      <div className="container-custom">
        {/* SNSリンクは直下のフッターと同じアイコンが並ぶので、ここには置かない
            (AboutSocialLinks.tsx は温存) */}
        <div className="space-y-16 md:space-y-20">
          <AboutHero locale={locale} />
          <AboutStrengths locale={locale} />
          <ZazaCard locale={locale} />
        </div>
      </div>
    </section>

    {/* 日本語は「アプリができるまで。」(道具を使う順に見せる)。
        en・mn は文がまだ無いので、前の Tech Stack のまま */}
    {locale === "ja" ? (
      <section className="section-space">
        <div className="container-custom">
          <AppProcess />
        </div>
      </section>
    ) : (
      <Skills locale={locale} />
    )}
    </div>
  );
}

/** 相棒の紹介 — マスコットに物語を持たせて「かわいい」を「ブランド」にする */
function ZazaCard({ locale }: { locale: Locale }) {
  const t = getMessages(locale).about.zaza;

  return (
    <div className="mx-auto flex max-w-xl items-center gap-5">
      <Image
        src="/Zaza/mascot/zaza-proud.png"
        alt={t.name}
        width={96}
        height={96}
        className="w-16 shrink-0 sm:w-20"
      />
      <div>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-lg font-bold text-foreground">{t.name}</span>
          <span
            className="text-xs font-bold"
            style={{ color: "var(--marker-ink)" }}
          >
            {t.role}
          </span>
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-soft">
          {t.description}
        </p>
      </div>
    </div>
  );
}