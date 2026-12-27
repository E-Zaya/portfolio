import SectionShell from "@/components/ui/SectionShell";
import { type Locale } from "@/lib/i18n";
import HeroContent from "./HeroContent";
import HeroCtas from "./HeroCtas";
import HeroFaceApps from "./HeroFaceApps";
// 右は本人の写真と、つくった 5 つのアプリ。はじめて来た人に、誰が何を作っているかを 1 画面で見せる。
// スマホは 見出し・自己紹介 → ボタン → 写真とアイコン の順 (ボタンが 1 画面目に入る)。
// HeroPaperVideo(ペンの動画)、HeroVisual、HeroShowcase は温存中。

export default function Hero({ locale }: { locale: Locale }) {
  return (
    // section-space の上の余白 (4rem) はスマホだと 1 画面目を押し下げるので詰める
    <SectionShell className="max-md:pt-10! max-md:pb-8!">
      {/* 枠や紙に入れず、地に直接置く。余白だけでまとまりを作る */}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-6">
        <div className="min-w-0 lg:col-span-6 lg:row-start-2">
          <HeroContent locale={locale} />
        </div>
        <div className="mt-9 min-w-0 max-lg:order-last lg:col-span-6 lg:col-start-7 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center">
          <HeroFaceApps locale={locale} />
        </div>
        <div className="mt-7 min-w-0 lg:col-span-6 lg:row-start-3 lg:mt-9">
          <HeroCtas locale={locale} />
        </div>
      </div>
    </SectionShell>
  );
}
