"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import MarkerHighlight from "@/components/ui/MarkerHighlight";
import { getMessages, type Locale } from "@/lib/i18n";

// 絵は言語の切り替え (LangToggle) と同じ、手元の SVG。外の CDN から読まない
const languages = [
  { code: "MN", flagSrc: "/icons/flag-mn.svg", level: "Native" },
  { code: "JA", flagSrc: "/icons/flag-jp.svg", level: "Fluent" },
  { code: "EN", flagSrc: "/icons/flag-us.svg", level: "Business" },
];

/**
 * 「手紙」スタイルのAboutヒーロー。
 * 大きなポートレートはやめて、差出人の顔として小さな丸アバターを
 * 挨拶の左に置く。本文は1カラムで手紙のように流れ、署名で締まる。
 */
const zoomLabels: Record<Locale, string> = {
  ja: "写真を拡大表示",
  en: "View full photo",
  mn: "Зургийг томоор харах",
};

const noopSubscribe = () => () => {};

export default function AboutHero({ locale }: { locale: Locale }) {
  const t = getMessages(locale).about;
  const [photoOpen, setPhotoOpen] = useState(false);
  // ポータルは document.body が要るので、hydrate が済んでから出す
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const close = useCallback(() => setPhotoOpen(false), []);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [photoOpen, close]);

  return (
    <div className="mx-auto max-w-2xl">
      {/* 差出人 — 小さな顔の横に挨拶。スマホは顔と字を小さくして、横に 2 行で収める */}
      <div className="flex items-center gap-4 sm:gap-5">
        <button
          type="button"
          onClick={() => setPhotoOpen(true)}
          aria-label={zoomLabels[locale]}
          title={zoomLabels[locale]}
          className="shrink-0 cursor-zoom-in rounded-full border-0 bg-transparent p-0.5 transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]"
          style={{
            background: "color-mix(in srgb, var(--accent-2) 45%, transparent)",
          }}
        >
          <Image
            src="/images/zaya-avatar.webp"
            alt="Zaya"
            width={144}
            height={144}
            priority
            className="size-16 rounded-full border-2 sm:size-20 md:size-[104px]"
            style={{ borderColor: "var(--card)" }}
          />
        </button>

        <h1 className="heading-display jp-phrase min-w-0 text-2xl leading-tight text-foreground sm:text-3xl md:text-4xl">
          <MarkerHighlight wrap>{t.title}</MarkerHighlight>
        </h1>
      </div>

      <div className="mt-8 max-w-xl space-y-5 text-soft">
        {t.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {/* 手紙の署名 — 手書き風 */}
        <p
          className="-rotate-1 text-right text-sm font-bold italic"
          style={{ color: "var(--marker-ink)" }}
        >
          {t.signature}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {languages.map((lang) => (
          <div
            key={lang.code}
            className="inline-flex items-center gap-2 text-sm"
          >
            <Image
              src={lang.flagSrc}
              alt=""
              aria-hidden
              width={16}
              height={16}
              style={{ width: "1.1em", height: "1.1em" }}
            />
            <span className="font-normal text-foreground">{lang.code}</span>
            <span className="text-muted">{lang.level}</span>
          </div>
        ))}
      </div>

      {/* ライトボックス — アバターを押すと元のポートレートを大きく表示。
          Card等のfilter系の巻き込みを避けるためbody直下へポータル */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {photoOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={close}
                role="dialog"
                aria-modal="true"
                aria-label={zoomLabels[locale]}
                className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center p-4 sm:p-8"
                style={{ background: "var(--scrim)", backdropFilter: "blur(8px)" }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="relative"
                >
                  <Image
                    src="/images/zaya-photo.jpeg"
                    alt="Zaya"
                    width={900}
                    height={900}
                    className="size-[min(85vw,60vh,30rem)] rounded-full object-cover shadow-2xl"
                    style={{ border: "2px solid color-mix(in srgb, var(--on-image) 18%, transparent)" }}
                  />
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute -right-2 -top-2 flex size-9 cursor-pointer items-center justify-center rounded-full border shadow-lg transition-transform hover:scale-110"
                    style={{
                      background: "var(--card-strong)",
                      borderColor: "var(--border)",
                      color: "var(--foreground)",
                    }}
                  >
                    <X className="size-4" />
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
