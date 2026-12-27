import Image from "next/image";
import { getMessages, type Locale } from "@/lib/i18n";

// 絵はアプリの素材から書き出した物 (背景は透明)。並びは messages の items と同じ
const pictures = [
  { src: "/images/characters/zaza.webp", width: 256, height: 360 },
  { src: "/images/characters/shiromaru.webp", width: 235, height: 360 },
  { src: "/images/characters/botgo.webp", width: 208, height: 360 },
  { src: "/images/characters/bird.webp", width: 318, height: 327 },
];

/** アプリのキャラクター 4 つと、このサイトの相棒 (Zaza) の紹介 */
export default function AboutCharacters({ locale }: { locale: Locale }) {
  const about = getMessages(locale).about;
  const t = about.characters;

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="text-xl font-bold text-foreground sm:text-2xl">
        {t.title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-soft">{t.lead}</p>

      <ul className="mt-8 grid grid-cols-2 items-end gap-x-4 gap-y-8 sm:grid-cols-4">
        {t.items.map((item, i) => (
          <li key={item.name} className="flex flex-col items-center text-center">
            <Image
              src={pictures[i].src}
              alt=""
              width={pictures[i].width}
              height={pictures[i].height}
              sizes="128px"
              className="h-28 w-auto sm:h-32"
            />
            <span className="mt-3 text-sm font-bold text-foreground">
              {item.name}
            </span>
            <span className="text-sm text-muted">{item.app}</span>
          </li>
        ))}
      </ul>

      <p className="mt-8 border-t border-(--line) pt-5 text-sm leading-7 text-soft">
        <span className="font-bold text-foreground">{about.zaza.name}</span>
        <span className="mx-2 text-muted">{about.zaza.role}</span>
        <br />
        {about.zaza.description}
      </p>
    </div>
  );
}
