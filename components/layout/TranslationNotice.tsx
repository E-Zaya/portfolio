"use client";

import { Languages, X } from "lucide-react";
import { getMessages, type Locale } from "@/lib/i18n";
import {
  TRANSLATION_NOTICE_ATTRIBUTE,
  TRANSLATION_NOTICE_KEY,
} from "@/lib/translation-notice";

/**
 * mn / en のページの一番上に出す「翻訳にずれがあるかもしれない」の一言。
 * 原文の ja には文が無いので出ない。
 * 一度閉じたら次からは出さない。隠すのは <html> の印と CSS で行い、
 * 閉じた人の画面で一瞬出て消えないようにする ([locale]/layout.tsx の script が描く前に印を付ける)
 */
export default function TranslationNotice({ locale }: { locale: Locale }) {
  const notice = getMessages(locale).translationNotice;
  if (!notice) return null;

  const close = () => {
    document.documentElement.setAttribute(TRANSLATION_NOTICE_ATTRIBUTE, "closed");
    try {
      localStorage.setItem(TRANSLATION_NOTICE_KEY, "closed");
    } catch {
      // 保存できない browser では、開き直したときにまた出るだけ
    }
    // 押したボタンごと消えるので、キーボードの位置を本文へ移す
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <aside className="translation-notice" aria-label={notice.label}>
      <div className="container-custom flex items-center gap-3 py-1">
        <Languages className="translation-notice-icon" size={18} aria-hidden />
        <p className="min-w-0 flex-1 py-1.5 text-sm text-pretty">{notice.text}</p>
        <button
          type="button"
          onClick={close}
          className="translation-notice-close"
          aria-label={notice.close}
        >
          <X size={18} aria-hidden />
        </button>
      </div>
    </aside>
  );
}
