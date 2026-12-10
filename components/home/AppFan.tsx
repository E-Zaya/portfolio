"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, type MotionStyle } from "framer-motion";
import { useRef } from "react";

type Props = {
  /** 順に 中央・左・右 */
  screens: readonly [string, string, string];
};

/**
 * ホームのアプリの段に出す画面 3 枚。
 * 段が画面に入ってくるのに合わせて、後ろの 2 枚が左右へ開く。
 *
 * ここでやるのは「どこまで開いたか (0〜1)」を --fan-open に書くことだけ。
 * 位置・傾き・大きさは apps.css が --fan-open から決める。
 * 動きを減らす設定と JavaScript 無しのときは、apps.css が開いた形で固定する。
 */
export default function AppFan({ screens }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // 扇の上端が画面の下から入ったところで 0、扇の中央が画面の 6 割の高さまで来たら 1
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "center 0.6"],
  });
  // スクロールに少し遅れて付いてくるばね。行き過ぎて戻る揺れは出さない
  const open = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const [center, left, right] = screens;

  return (
    <motion.div
      ref={ref}
      className="app-fan"
      style={{ "--fan-open": open } as MotionStyle}
    >
      <FanScreen src={left} className="app-fan-side app-fan-left" />
      <FanScreen src={right} className="app-fan-side app-fan-right" />
      <FanScreen src={center} className="app-fan-center" />
    </motion.div>
  );
}

function FanScreen({ src, className }: { src: string; className: string }) {
  return (
    <span className={`app-fan-screen ${className}`}>
      <Image
        src={src}
        alt=""
        width={560}
        height={1216}
        sizes="(min-width: 64rem) 220px, (min-width: 48rem) 168px, 43vw"
        className="h-full w-full object-cover"
      />
    </span>
  );
}
