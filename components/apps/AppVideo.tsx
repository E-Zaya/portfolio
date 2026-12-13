"use client";

import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
  className?: string;
};

// アプリのページの 1 枚目の紹介動画。音を消して繰り返し流す (ブラウザは音ありの自動再生を止めるため)。
// 動きを減らす設定の人には自動で流さず、操作の部品から自分で再生してもらう。
export default function AppVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // 自動再生が断られても、操作の部品から再生できるので何もしない
    video.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      width={720}
      height={1280}
      className={className}
    />
  );
}
