"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { getMessages, withLocale, type Locale } from "@/lib/i18n";
import Wordmark from "./Wordmark";
type MobileMenuProps = {
  locale: Locale;
  currentPath: string;
  onClose: (options?: { restoreFocus?: boolean }) => void;
};
const labels = {
  ja: ["サイトメニュー", "メニューを閉じる"],
  en: ["Site menu", "Close menu"],
  mn: ["Сайтын цэс", "Цэс хаах"],
};
const languages: readonly { code: Locale; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "mn", label: "Монгол" },
  { code: "en", label: "English" },
];
const focusableSelector = 'a[href], button:not([disabled]), [tabindex="0"]';
export default function MobileMenu({
  locale,
  currentPath,
  onClose,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const restoreFocusOnCloseRef = useRef(true);
  const t = getMessages(locale);
  // 連絡先だけは、一覧ではなく下のボタンにする
  const pages = t.nav.filter((item) => item.href !== "/contact");
  useEffect(() => {
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    lastFocusedElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const getFocusableElements = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ??
          [],
      ).filter(
        (element) =>
          element.tabIndex !== -1 && !element.hasAttribute("disabled"),
      );

    const focusTimer = window.setTimeout(() => {
      const firstFocusable = getFocusableElements()[0];
      (firstFocusable ?? panelRef.current)?.focus({ preventScroll: true });
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocusOnCloseRef.current = true;
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        event.preventDefault();
        panelRef.current?.focus({ preventScroll: true });
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus({ preventScroll: true });
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus({ preventScroll: true });
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (restoreFocusOnCloseRef.current) {
        lastFocusedElementRef.current?.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  const closeMenu = (options: { restoreFocus?: boolean } = {}) => {
    restoreFocusOnCloseRef.current = options.restoreFocus ?? true;
    onClose(options);
  };

  return (
    <section
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={labels[locale][0]}
      tabIndex={-1}
      id="site-drawer"
      className="site-menu"
      data-locale={locale}
    >
      {/* 閉じるボタンは、開いたボタンと同じ場所に重ねる */}
      <div className="container-custom flex h-16 shrink-0 items-center justify-between">
        <Link
          href={withLocale(locale, "/")}
          className="site-header-logo"
          aria-label={t.header.logoAria}
          onClick={() => closeMenu({ restoreFocus: false })}
        >
          <Wordmark />
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-label={labels[locale][1]}
          onClick={() => closeMenu()}
        >
          <span className="menu-button-lines menu-button-lines-open" aria-hidden />
        </button>
      </div>

      <nav className="site-menu-nav container-custom">
        {pages.map((item, index) => (
          <Link
            key={item.href}
            style={{ "--i": index } as React.CSSProperties}
            href={withLocale(locale, item.href)}
            aria-current={
              currentPath === item.href ||
              currentPath.startsWith(item.href + "/")
                ? "page"
                : undefined
            }
            onClick={() => closeMenu({ restoreFocus: false })}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="site-menu-foot container-custom">
        <Link
          href={withLocale(locale, "/contact")}
          className="site-menu-contact"
          onClick={() => closeMenu({ restoreFocus: false })}
        >
          {t.homeOverview.contactLink}
        </Link>
        <div className="site-menu-settings">
          <div className="site-menu-langs">
            {languages.map((lang) => (
              <Link
                key={lang.code}
                href={withLocale(lang.code, currentPath)}
                lang={lang.code}
                aria-current={lang.code === locale ? "true" : undefined}
                onClick={() => closeMenu({ restoreFocus: false })}
              >
                {lang.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </section>
  );
}
