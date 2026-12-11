import Image from "next/image";
import Link from "next/link";
import { appIcon, appItems } from "@/data/apps";
import { projectItems } from "@/data/projects";
import { getMessages, type Locale } from "@/lib/i18n";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

/**
 * Projects セクション本体。
 * ホーム (`/[locale]`) と Projects ページ (`/[locale]/projects`) の両方から
 * 共通利用する。page.tsx 同士の import を避けるためにここへ切り出している。
 */
export default function ProjectsSection({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const t = messages.projects;
  const apps = messages.apps;

  const projects = projectItems
    .filter((project) => Boolean(t.items[project.slug]))
    .map((project) => ({
      item: project,
      text: t.items[project.slug]!,
    }));

  // 制作中(WIP)セクションは非表示に —
  // 「未完成を抱えている」印象を避けるため。data/projects.ts の wipItems と
  // WipSection.tsx は温存してあるので、復活させる場合はここに再接続するだけ。

  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="section-space">
      <div className="container-custom">
        <ProjectsClient locale={locale} projects={projects} t={t}>
          {/* 自分のアプリ。くわしくはアプリごとのページ (Web 版へのリンクもそこ) */}
          <section className="project-group">
            <h2 className="heading-display text-xl text-foreground sm:text-2xl">
              {t.kindLabels.product}
            </h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {appItems.map((app) => {
                const item = apps.items[app.slug];

                return (
                  <li key={app.slug}>
                    <Link
                      href={`/${locale}/apps/${app.slug}`}
                      className="app-other-link flex min-h-16 items-center gap-4 focus:outline-none"
                    >
                      <Image
                        src={appIcon(app)}
                        alt=""
                        width={56}
                        height={56}
                        className="app-icon h-14 w-14 shrink-0 rounded-sm"
                      />
                      <span className="min-w-0">
                        <span className="app-other-name block text-base font-bold text-foreground">
                          {item.name}
                        </span>
                        <span className="block text-sm text-muted">
                          {item.kind}
                        </span>
                        <span className="block text-xs text-muted">
                          {app.status === "released"
                            ? apps.statusReleased
                            : apps.statusComing}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </ProjectsClient>
      </div>
    </section>
  );
}
