import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import TrackedLink from "@/components/analytics/TrackedLink";
import BeforeAfterShowcase from "@/components/home/BeforeAfterShowcase";
import SectionShell from "@/components/ui/SectionShell";
import { getConsultHref, getConsultLinkProps } from "@/lib/contact";
import { projectItems, type ProjectItem } from "@/data/projects";
import { getMessages, type Locale } from "@/lib/i18n";

const featuredClientWork: readonly ProjectItem[] = projectItems
  .filter((project) => project.kind === "client")
  .slice(0, 3);

const actionClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]";

export default function HomeSalesOverview({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const t = messages.homeOverview;
  const consultHref = getConsultHref(locale);
  const consultLinkProps = getConsultLinkProps(locale);

  return (
    <div className="home-story">
      <SectionShell className="home-story-section home-projects-section">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-3xl">
              <h2 className="heading-display text-balance text-2xl leading-tight text-foreground sm:text-3xl">
                {t.projectsTitle}
              </h2>
              <p className="mt-4 max-w-xl text-base text-soft">
                {t.projectsDescription}
              </p>
            </div>

            <TrackedLink
              href={`/${locale}/projects`}
              eventName="Home All Projects Click"
              eventProperties={{ locale }}
              className="home-inline-link inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)] lg:mb-1"
            >
              {t.projectsLink}
            </TrackedLink>
          </div>

          <div className="home-projects-board mt-10 overflow-hidden">
            <div className="grid lg:grid-cols-3">
              {featuredClientWork.map((project) => {
                const content = messages.projects.items[project.slug];
                const href =
                  project.demo ??
                  project.links?.[0]?.href ??
                  `/${locale}/projects`;
                const primaryImage =
                  project.category === "app" && project.gallery?.[2]
                    ? project.gallery[2]
                    : project.image;

                return (
                  <article
                    key={project.slug}
                    className="home-project-billboard group"
                  >
                    <TrackedLink
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="Home Featured Project Click"
                      eventProperties={{ locale, project: project.slug }}
                      className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color:var(--accent-2)]"
                      aria-label={`${content.title}: ${content.description}`}
                    >
                      <div className="home-project-media relative aspect-[16/11] overflow-hidden">
                        {project.category === "app" && (
                          <Image
                            src={project.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 33vw, 100vw"
                            className="object-cover opacity-20 transition duration-700 group-hover:scale-[1.02]"
                          />
                        )}
                        <Image
                          src={primaryImage}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className={
                            project.category === "app"
                              ? "object-contain p-4 transition duration-500 group-hover:scale-[1.02] sm:p-6"
                              : "object-cover transition duration-700 group-hover:scale-[1.02]"
                          }
                        />
                        <div className="home-project-media-shade absolute inset-0" />
                        <p className="absolute left-5 top-5 z-10 text-xs font-bold text-on-image/85">
                          {messages.projects.laneLabels[project.category]}
                        </p>
                      </div>

                      <div className="flex items-start justify-between gap-5 p-6 sm:p-7">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[color:var(--accent-2)]">
                            {content.client}
                          </p>
                          <h3 className="mt-1 text-xl font-bold text-foreground">
                            {content.title}
                          </h3>
                          <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-7 text-soft">
                            {content.description}
                          </p>
                        </div>
                        <span className="home-project-arrow mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-muted transition">
                          <ArrowUpRight
                            aria-hidden
                            size={18}
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>
                    </TrackedLink>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </SectionShell>

      <BeforeAfterShowcase locale={locale} />

      <SectionShell className="home-story-section home-services-section">
        <div className="mx-auto max-w-6xl">
          <div className="relative grid gap-7 xl:grid-cols-[minmax(0,1fr)_minmax(24rem,0.72fr)] xl:items-end xl:gap-16">
            <div>
              <h2 className="heading-display jp-phrase max-w-4xl text-2xl leading-tight text-foreground sm:text-3xl xl:max-w-xl">
                {t.servicesTitle}
              </h2>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-xl text-base text-soft">
                {t.servicesDescription}
              </p>
              <TrackedLink
                href={`/${locale}/services`}
                eventName="Home Services Click"
                eventProperties={{ locale }}
                className="home-services-link mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]"
              >
                {t.servicesLink}
              </TrackedLink>
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell className="home-story-section home-contact-section">
        <div className="home-contact-panel mx-auto grid max-w-6xl gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-12">
          <div className="max-w-3xl">
            <h2 className="heading-display text-balance text-2xl leading-tight text-foreground sm:text-3xl">
              {t.contactTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base text-soft">
              {t.contactDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <TrackedLink
              href={consultHref}
              {...consultLinkProps}
              eventName="Home Contact CTA Click"
              eventProperties={{
                locale,
                destination: locale === "mn" ? "messenger" : "contact",
              }}
              className={`${actionClass} services-primary-button border-transparent px-6`}
            >
              <MessageCircle aria-hidden size={17} strokeWidth={1.9} />
              {locale === "mn" ? t.messengerLink : t.contactLink}
            </TrackedLink>

            {locale === "mn" && (
              <TrackedLink
                href={`/${locale}/contact`}
                eventName="Home Contact Page Click"
                eventProperties={{ locale }}
                className={`${actionClass} border-border bg-card text-foreground`}
              >
                {t.contactLink}
              </TrackedLink>
            )}
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
