import SectionShell from "@/components/ui/SectionShell";
import { type Locale } from "@/lib/i18n";
import HeroContent from "./HeroContent";
import HeroCtas from "./HeroCtas";
import HeroFaceApps from "./HeroFaceApps";
// 右は本人の写真と、つくった 5 つのアプリ。はじめて来た人に、誰が何を作っているかを 1 画面で見せる。
// スマホは 見出し・自己紹介 → 写真とアイコン → ボタン の順 (ボタンを先に置くと 1 画面目が長くなる)。
// HeroPaperVideo(ペンの動画)、HeroVisual、HeroShowcase は温存中。

export default function Hero({ locale }: { locale: Locale }) {
  return (
    // section-space の上の余白 (4rem) はスマホだと 1 画面目を押し下げるので詰める
    <SectionShell className="max-md:pt-4!">
      {/* トンボ(印刷のコーナーマーク) — 「入稿された原稿」の記号。
          紙がoverflow-hiddenなので外側のラッパーに置く */}
      <div className="relative">
        <span className="crop-mark crop-mark-tl" aria-hidden />
        <span className="crop-mark crop-mark-tr" aria-hidden />
        <span className="crop-mark crop-mark-bl" aria-hidden />
        <span className="crop-mark crop-mark-br" aria-hidden />

        {/* Hero ごと一枚の紙。テーマに関係なく紙の色と墨の文字で組む */}
        <div className="hero-paper relative grid grid-cols-1 overflow-hidden rounded-lg px-5 py-7 sm:px-8 sm:py-9 md:px-12 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-6 lg:py-12">
          <div className="relative z-10 min-w-0 lg:col-span-6 lg:row-start-2">
            <HeroContent locale={locale} />
          </div>
          <div className="mt-5 min-w-0 lg:col-span-6 lg:col-start-7 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:self-center">
            <HeroFaceApps locale={locale} />
          </div>
          <div className="relative z-10 mt-2 min-w-0 lg:col-span-6 lg:row-start-3 lg:mt-9">
            <HeroCtas locale={locale} />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
