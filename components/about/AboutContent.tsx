import AboutCareer from "@/components/about/AboutCareer";
import AboutCharacters from "@/components/about/AboutCharacters";
import AboutHero from "@/components/about/AboutHero";
import AboutStrengths from "@/components/about/AboutStrengths";
import AppProcess from "@/components/about/process/AppProcess";
import Skills from "@/components/home/Skills";
import type { Locale } from "@/lib/i18n";

export default function AboutContent({ locale }: { locale: Locale }) {
  return (
    <div className="section-flow">
    <section className="section-space">
      <div className="container-custom">
        {/* SNSリンクは直下のフッターと同じアイコンが並ぶので、ここには置かない
            (AboutSocialLinks.tsx は温存) */}
        <div className="space-y-16 md:space-y-20">
          <AboutHero locale={locale} />
          <AboutCareer locale={locale} />
          <AboutStrengths locale={locale} />
          <AboutCharacters locale={locale} />
        </div>
      </div>
    </section>

    {/* 日本語は「アプリの作り方」(道具を使う順に見せる)。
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
