"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import DesktopNav from "./header/DesktopNav";
import DesktopDock from "./header/DesktopDock";
import MobileMenu from "./header/MobileMenu";
import Wordmark from "./header/Wordmark";
import { useHeaderScroll } from "@/hooks/useHeaderScroll";
import {
  getMessages,
  stripLocaleFromPathname,
  withLocale,
  type Locale,
} from "@/lib/i18n";

const primaryNavHrefs = ["/services", "/projects", "/blog"] as const;

export default function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const cleanPath = stripLocaleFromPathname(pathname);
  const t = getMessages(locale);
  const primaryNavItems = t.nav.filter((item) =>
    primaryNavHrefs.includes(item.href as (typeof primaryNavHrefs)[number]),
  );

  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useHeaderScroll();
  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);
  const openMobileMenu = useCallback(() => setMobileOpen(true), []);

  return (
    <>
      <DesktopDock
        locale={locale}
        currentPath={cleanPath}
        items={t.nav}
      />

      {/* 箱に入れず地に直接置く。スクロールしたら、下を通る文字が透けて混ざらないように地をぼかす */}
      <header
        className={cn("site-header sticky top-0 z-50 xl:hidden", scrolled && "site-header-scrolled")}
      >
        <div className="container-custom flex h-16 items-center justify-between gap-3 sm:gap-4">
          <Link
            href={withLocale(locale, "/")}
            className="site-header-logo"
            aria-label={t.header.logoAria}
          >
            <Wordmark />
          </Link>

          <DesktopNav locale={locale} currentPath={cleanPath} items={primaryNavItems} />

          <button
            onClick={openMobileMenu}
            className="menu-button"
            aria-label={t.header.menuAria}
            aria-expanded={mobileOpen}
            aria-controls="site-drawer"
            type="button"
          >
            <span className="menu-button-lines" aria-hidden />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <MobileMenu
          locale={locale}
          currentPath={cleanPath}
          onClose={closeMobileMenu}
        />
      )}
    </>
  );
}
