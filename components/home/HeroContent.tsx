import { getMessages, type Locale } from "@/lib/i18n";

export default function HeroContent({ locale }: { locale: Locale }) {
  const t = getMessages(locale).hero;

  const descriptionLines = t.description
    .split("\n")
    .filter((line) => line.trim());

  // 名前だけの見出しなので、どの言語も 1 行に収まる
  const headingSizeClass =
    locale === "mn"
      ? "text-2xl max-[24rem]:text-xl md:text-3xl"
      : "text-3xl lg:text-4xl";

  return (
    <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
      {/* 本人のひとことなので、ほかの見出しの明朝ではなく本文と同じ書体で */}
      <h1 className={`font-bold text-foreground ${headingSizeClass}`}>{t.title}</h1>
      {/* 自己紹介。1 文ずつ行を分け、折り返すときは行の長さをそろえる
          (「です。」だけが次の行に残らないように) */}
      <p className="jp-body mt-5 max-w-xl text-lg text-soft sm:mt-7">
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
