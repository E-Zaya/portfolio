import Link from "next/link";
import { cn } from "@/lib/cn";
import { withLocale, type Locale } from "@/lib/i18n";
import { isNavActive } from "./navActive";

type HeaderNavItem = {
  label: string;
  href: string;
};

type DesktopNavProps = {
  locale: Locale;
  currentPath: string;
  items: readonly HeaderNavItem[];
};

export default function DesktopNav({ locale, currentPath, items }: DesktopNavProps) {
  return (
    <nav className="ml-auto mr-1 hidden items-center gap-1 lg:flex xl:gap-2">
      {items.map((item) => {
        const target = withLocale(locale, item.href);
        const active = isNavActive(currentPath, item.href);

        return (
          <Link
            key={item.href}
            href={target}
            aria-current={active ? "page" : undefined}
            className={cn(
              "header-nav-link group relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-normal transition duration-300 xl:px-4",
              active ? "header-link-active text-foreground" : "text-soft hover:text-foreground",
            )}
          >
            <span className="relative z-10">{item.label}</span>
            <span className="header-nav-link-glow pointer-events-none absolute inset-0 rounded-full opacity-0 blur-md transition duration-300 group-hover:opacity-100" />
            {active && (
              <>
                <span className="pointer-events-none absolute inset-0 rounded-full border border-(--header-active-border)]" />
                <span className="absolute left-1/2 top-full mt-1 h-0.75 w-8 -translate-x-1/2 rounded-full bg-[color:var(--accent-2)]" />
              </>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
