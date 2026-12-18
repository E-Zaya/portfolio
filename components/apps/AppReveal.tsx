"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * アプリのページで、段が画面に入ったときに 1 回だけ下から入れる。
 * ここでやるのは、入ったときに data-seen を付けることだけ。動きは apps.css の .app-reveal が決める
 * (動きを減らす設定と JavaScript 無しのときは、はじめから見えたまま)。
 */
export default function AppReveal({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.seen = "true";
        seen.disconnect();
      },
      // 段の上端が画面の下から 1 割入ったところで
      { rootMargin: "0px 0px -10% 0px" },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={ref} className={`app-reveal ${className}`}>
      {children}
    </div>
  );
}
