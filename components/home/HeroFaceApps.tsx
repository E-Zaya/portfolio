"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { track } from "@vercel/analytics";
import {
  appIcon,
  appItems,
  appScreens,
  appVideo,
  type AppEntry,
  type AppSlug,
} from "@/data/apps";
import { getMessages, type Locale } from "@/lib/i18n";

// 写真のまわりのアイコンの置き場。x・y は枠に対する中心の位置 (%)、
// scale は大きさの倍率 (もとの大きさは CSS の --hero-face-icon)、tilt は傾き (度)。
// わざと等間隔にしない。アプリを足したら、ここに置き場を足さないと型で落ちる。
const spots: Record<
  AppSlug,
  { x: number; y: number; scale: number; tilt: number }
> = {
  futari: { x: 56, y: 6, scale: 1, tilt: 6 },
  typemon: { x: 9, y: 29, scale: 1.12, tilt: -8 },
  zaza: { x: 92, y: 43, scale: 0.96, tilt: 7 },
  kintore: { x: 10, y: 72, scale: 0.9, tilt: 6 },
  "sain-baina-uu": { x: 77, y: 92, scale: 1.04, tilt: -6 },
};

// 出てくる順 (左上から時計回り)
const order: readonly AppSlug[] = [
  "typemon",
  "futari",
  "zaza",
  "sain-baina-uu",
  "kintore",
];

/** アイコンに触れているあいだ、写真の所でそのアプリの動画の一部をくり返す */
function Preview({ app, locale }: { app: AppEntry; locale: Locale }) {
  const video = appVideo(app, locale);
  const { start, length } = app.heroPreview;
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rewind = () => {
      if (el.currentTime >= start + length) el.currentTime = start;
    };
    el.addEventListener("timeupdate", rewind);
    // 自動再生を止められた端末では、最初の絵 (poster) のまま見せる
    el.play().catch(() => {});
    return () => el.removeEventListener("timeupdate", rewind);
  }, [start, length]);

  if (failed) {
    return (
      <Image
        src={appScreens(app, locale)[0]}
        alt=""
        width={560}
        height={1216}
        sizes="160px"
        className="hero-face-media"
      />
    );
  }

  return (
    <video
      ref={ref}
      className="hero-face-media"
      // #t= で読み込みを見せたい所から始める
      src={`${video.src}#t=${start}`}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      onError={() => setFailed(true)}
    />
  );
}

/**
 * Hero の右。本人の写真のまわりに、つくった 5 つのアプリのアイコンを置く。
 * - マウスやキーボードでは、アイコンに乗る・フォーカスすると写真がそのアプリの動画に替わり、押すとアプリのページへ
 * - タッチでは、1 回目のタップで動画に替え、下に出るリンクでアプリのページへ。同じアイコンか × で写真に戻る
 * 何もしなければ動かない。
 */
export default function HeroFaceApps({ locale }: { locale: Locale }) {
  const t = getMessages(locale).apps;
  const [active, setActive] = useState<AppSlug | null>(null);
  // タッチで選んだとき。リンクと × を出す
  const [pinned, setPinned] = useState(false);
  const current = active ? appItems.find((a) => a.slug === active) : undefined;
  const content = current ? t.items[current.slug] : undefined;

  const show = (slug: AppSlug) => {
    setActive(slug);
    setPinned(false);
  };
  const hide = () => {
    if (!pinned) setActive(null);
  };
  const close = () => {
    setActive(null);
    setPinned(false);
  };

  return (
    <div className="hero-face" data-active={active ? "" : undefined}>
      <div className="hero-face-stage">
        <Image
          src="/images/zaya-photo.jpeg"
          alt="Zaya"
          width={900}
          height={900}
          loading="eager"
          sizes="(min-width: 64rem) 280px, 200px"
          className="hero-face-photo app-icon"
        />

        <div className="hero-face-preview" aria-hidden={!current}>
          {current && (
            <Preview key={current.slug} app={current} locale={locale} />
          )}
        </div>

        {order.map((slug, index) => {
          const app = appItems.find((a) => a.slug === slug);
          if (!app) return null;
          const spot = spots[slug];
          const name = t.items[slug].name;
          return (
            <Link
              key={slug}
              href={`/${locale}/apps/${slug}`}
              className="hero-face-icon"
              aria-label={`${name}：${t.items[slug].kind}`}
              aria-current={active === slug ? "true" : undefined}
              style={
                {
                  "--x": `${spot.x}%`,
                  "--y": `${spot.y}%`,
                  "--scale": spot.scale,
                  "--tilt": `${spot.tilt}deg`,
                  // 写真の後ろから出てくる向き。中心までの 6 割の所から始める (枠の幅・高さが基準)
                  "--from-x": `${(50 - spot.x) * 0.6}cqw`,
                  "--from-y": `${(50 - spot.y) * 0.6}cqh`,
                  "--delay": `${300 + index * 70}ms`,
                } as React.CSSProperties
              }
              onMouseEnter={() => show(slug)}
              onMouseLeave={hide}
              onFocus={() => show(slug)}
              onBlur={hide}
              onClick={(event) => {
                // hover できない端末 (タッチ) は、まず動画を見せる
                if (window.matchMedia("(hover: none)").matches) {
                  event.preventDefault();
                  if (active === slug && pinned) {
                    close();
                  } else {
                    setActive(slug);
                    setPinned(true);
                  }
                  return;
                }
                track("Hero App Icon Click", { locale, app: slug });
              }}
            >
              <Image
                src={appIcon(app)}
                alt=""
                width={256}
                height={256}
                sizes="72px"
                className="app-icon"
              />
            </Link>
          );
        })}
      </div>

      {/* 動画の下の名前とひとこと。高さを先に取っておき、出し入れで下がずれないようにする */}
      <div className="hero-face-caption" aria-live="polite">
        {current && content && (
          <>
            <p className="hero-face-caption-text">
              <span className="font-bold text-foreground">{content.name}</span>
              <span className="text-soft">{content.kind}</span>
            </p>
            {pinned && (
              <p className="hero-face-caption-actions">
                <Link
                  href={`/${locale}/apps/${current.slug}`}
                  className="font-bold text-[color:var(--accent-2)] underline-offset-4 hover:underline"
                  onClick={() =>
                    track("Hero App Icon Click", {
                      locale,
                      app: current.slug,
                    })
                  }
                >
                  {t.detailLink}
                </Link>
                <button
                  type="button"
                  onClick={close}
                  aria-label={getMessages(locale).contact.form.close}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted"
                >
                  <X aria-hidden size={18} />
                </button>
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
