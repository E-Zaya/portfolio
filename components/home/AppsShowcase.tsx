import Image from "next/image";
import Link from "next/link";
import TrackedLink from "@/components/analytics/TrackedLink";
import AppFan from "@/components/home/AppFan";
import SectionShell from "@/components/ui/SectionShell";
import { appIcon, appItems, appScreens, appStoreUrl } from "@/data/apps";
import { getMessages, type Locale } from "@/lib/i18n";

const linkClass =
  "home-inline-link inline-flex min-h-11 items-center text-sm font-bold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]";

/**
 * ホームの Hero のすぐ下。自分のアプリを 1 つずつ、画面と説明を左右交互に見せる。
 * 並び順と状態は data/apps.ts、文は messages の apps。
 */
export default function AppsShowcase({ locale }: { locale: Locale }) {
  const t = getMessages(locale).apps;

  return (
    <SectionShell className="home-apps-section">
      <div id="apps" className="mx-auto max-w-6xl scroll-mt-28">
        <div className="max-w-3xl">
          <h2 className="heading-display jp-phrase text-balance text-2xl leading-tight text-foreground sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted">{t.description}</p>
        </div>

        <div className="app-rows">
          {appItems.map((app) => {
            const item = t.items[app.slug];
            const href = `/${locale}/apps/${app.slug}`;
            const storeUrl = appStoreUrl(app);

            return (
              <article key={app.slug} className="app-row">
                <div className="app-row-text">
                  <div className="flex items-center gap-4">
                    <Image
                      src={appIcon(app)}
                      alt=""
                      width={64}
                      height={64}
                      className="app-icon h-16 w-16 shrink-0 rounded-md"
                    />
                    <div className="min-w-0">
                      <h3 className="heading-display text-xl leading-tight text-foreground sm:text-2xl">
                        {item.name}
                      </h3>
                      {app.status === "released" ? (
                        <p className="app-status-live mt-1.5 flex items-center gap-2 text-xs font-bold">
                          <span
                            aria-hidden
                            className="project-live-dot h-1.5 w-1.5 rounded-full"
                          />
                          {t.statusReleased}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-muted">
                          {t.statusComing}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="jp-phrase mt-6 text-lg font-bold text-foreground">
                    {item.tagline}
                  </p>
                  <p className="mt-3 max-w-md text-base text-muted">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-7">
                    <TrackedLink
                      href={href}
                      eventName="Home App Detail Click"
                      eventProperties={{ locale, app: app.slug }}
                      aria-label={`${item.name}: ${t.detailLink}`}
                      className={linkClass}
                    >
                      {t.detailLink}
                    </TrackedLink>
                    {storeUrl && (
                      <TrackedLink
                        href={storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        eventName="Home App Store Click"
                        eventProperties={{ locale, app: app.slug }}
                        aria-label={`${item.name}: ${t.storeLink}`}
                        className={linkClass}
                      >
                        {t.storeLink}
                      </TrackedLink>
                    )}
                  </div>
                </div>

                {/* 画面の絵もアプリのページへ。同じ行き先のリンクが上にあるので、読み上げと Tab からは外す */}
                <Link
                  href={href}
                  aria-hidden
                  tabIndex={-1}
                  className="app-row-visual"
                >
                  <AppFan screens={appScreens(app, locale)} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
