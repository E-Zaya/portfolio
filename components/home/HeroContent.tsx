import MarkerHighlight from "@/components/ui/MarkerHighlight";
import { getMessages, type Locale } from "@/lib/i18n";

// 行末の句読点。下線はここまで伸ばさない
const TRAILING_MARK = /[。．.!?！？]$/;

export default function HeroContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale).hero;

  // 見出しは翻訳側で決めた改行どおりに出す (日本語は必ず 2 行)
  const titleLines = t.title.split("\n").filter((line) => line.trim());
  const highlightLines = t.highlight.split("\n").filter((line) => line.trim());
  const descriptionLines = t.description
    .split("\n")
    .filter((line) => line.trim());

  // 段は tokens.css の文字の段から。モンゴル語(キリル文字)は語が長いので1段小さく、
  // いちばん細い画面 (320px) ではもう1段小さくして 2 行に収める。
  // 字間は base.css の見出しの値 (欧文 -0.02em、和文 0)。
  const headingSizeClass =
    locale === "mn"
      ? "text-2xl max-[24rem]:text-xl md:text-3xl"
      : "text-3xl max-[23rem]:text-2xl lg:text-4xl";

  return (
    <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
      <h1 className={`heading-display jp-tight text-foreground ${headingSizeClass}`}>
        <span className="block">
          {titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
        <span className="block">
          {highlightLines.map((line) => {
            const mark = line.match(TRAILING_MARK)?.[0] ?? "";
            const words = mark ? line.slice(0, -mark.length) : line;
            return (
              <span key={line} className="block">
                <MarkerHighlight>{words}</MarkerHighlight>
                {mark}
              </span>
            );
          })}
        </span>
      </h1>
      {/* 自己紹介。1 文ずつ行を分け、折り返すときは行の長さをそろえる
          (「です。」だけが次の行に残らないように) */}
      <p className="mt-5 max-w-xl text-base text-muted sm:mt-7">
        {descriptionLines.map((line) => (
          <span key={line} className="block text-balance">
            {/* 日本語は読点の後ろでだけ折り返す (語の途中で切らない) */}
            {line.split(/(?<=、)/).map((phrase) => (
              <span key={phrase} className="inline-block">
                {phrase}
              </span>
            ))}
          </span>
        ))}
      </p>
    </div>
  );
}
