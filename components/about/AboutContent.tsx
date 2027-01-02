import AboutCareer from "@/components/about/AboutCareer";
import AboutCharacters from "@/components/about/AboutCharacters";
import AboutHero from "@/components/about/AboutHero";
import AboutStrengths from "@/components/about/AboutStrengths";
import AppProcess from "@/components/about/process/AppProcess";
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

    <section className="section-space">
      <div className="container-custom">
        <AppProcess locale={locale} />
      </div>
    </section>
    </div>
  );
}
