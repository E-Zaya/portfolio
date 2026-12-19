import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedLink from "@/components/analytics/TrackedLink";
import AppVideo from "@/components/apps/AppVideo";
import SectionShell from "@/components/ui/SectionShell";
import {
  appIcon,
  appItems,
  appOgImage,
  appPrivacyLink,
  appQrCode,
  appStoreShots,
  appStoreUrl,
  appVideo,
  getApp,
} from "@/data/apps";
import { getMessages, locales } from "@/lib/i18n";
import { altLanguages, OG_LOCALE, resolveLocale } from "@/lib/seo";

type PageParams = Promise<{ locale: string; slug: string }>;

// アプリ 1 つのページ: /ja/apps/typemon など。
// SNS に貼るリンク・広告の着地ページと、App Store Connect の Marketing URL に使う。
// 来た人にしてほしいのは App Store を開くこと。だから押させるのは App Store の 1 つだけにする
// (Web 制作の相談の案内は出さない)。PC で開いた人には QR コードを出す。
// 並びと状態は data/apps.ts、文は messages の apps。
export const dynamic = "force-static";
// data/apps.ts に無い slug は 404
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    appItems.map((app) => ({ locale, slug: app.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const app = getApp(slug);
  if (!app) return {};

  const locale = resolveLocale(rawLocale);
  const t = getMessages(locale).apps;
  const item = t.items[app.slug];
  const title = t.metaTitle(item.name, item.kind);
  const description = item.summary;
  const path = `/apps/${app.slug}`;
  const url = `/${locale}${path}`;
  const ogImage = {
    url: appOgImage(app, locale),
    width: 1200,
    height: 630,
    alt: t.shotsLabel(item.name),
  };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: altLanguages(path),
    },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      locale: OG_LOCALE[locale],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

const textLinkClass =
  "home-inline-link inline-flex min-h-11 items-center text-sm font-bold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]";

const buttonClass =
  "services-primary-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-transparent px-7 text-sm font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-2)]";

export default async function AppPage({ params }: { params: PageParams }) {
  const { locale: rawLocale, slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);
  const t = messages.apps;
  const item = t.items[app.slug];
  const storeUrl = appStoreUrl(app);
  const privacy = appPrivacyLink(app, locale);
  // 1 枚目は紹介動画にして、ストア画像は 2・3 枚目を並べる
  const shots = appStoreShots(app, locale).slice(1);
  const video = appVideo(app, locale);
  const shotsLabel = t.shotsLabel(item.name);

  const blocks = [
    { label: messages.projects.scopeLabel, body: item.scope },
    { label: messages.projects.focusLabel, body: item.focus },
    { label: messages.projects.behindLabel, body: item.behind },
  ].filter((block) => block.body);

  const facts = [
    { label: t.factLabels.platform, value: t.platform },
    { label: t.factLabels.price, value: t.priceLabels[app.price] },
    {
      label: t.factLabels.languages,
      value: app.languages
        .map((language) => t.languageNames[language])
        .join(t.listSeparator),
    },
  ];

  const others = appItems.filter((other) => other.slug !== app.slug);

  return (
    <SectionShell className="app-page">
      <div className="mx-auto max-w-6xl">
        <header className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
          <div className="flex items-center gap-5 sm:gap-6">
            <Image
              src={appIcon(app)}
              alt=""
              width={96}
              height={96}
              loading="eager"
              className="app-icon h-20 w-20 shrink-0 rounded-lg sm:h-24 sm:w-24"
            />
            <div className="min-w-0">
              <h1 className="heading-display text-2xl leading-tight text-foreground sm:text-3xl">
                {item.name}
              </h1>
              <p className="jp-phrase mt-2 text-base text-soft sm:text-lg">
                {item.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            {storeUrl ? (
              <>
                <TrackedLink
                  href={storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="App Page Store Click"
                  eventProperties={{ locale, app: app.slug }}
                  className={buttonClass}
                >
                  {t.storeLink}
                </TrackedLink>
                {/* PC で開いた人向け。スマホでは読み取れないので広い画面だけに出す */}
                <div className="app-qr mt-3 hidden items-center gap-4 rounded-lg p-3 pr-5 lg:flex">
                  <Image
                    src={appQrCode(app)}
                    alt={t.qrAlt(item.name)}
                    width={112}
                    height={112}
                    unoptimized
                    className="h-28 w-28 shrink-0"
                  />
                  <p className="jp-phrase max-w-52 text-sm leading-6 text-foreground">
                    {t.qrCaption}
                  </p>
                </div>
              </>
            ) : (
              <p className="app-coming rounded-full px-5 py-3 text-sm font-bold text-foreground">
                {t.comingNote}
              </p>
            )}
            {app.webUrl && (
              <TrackedLink
                href={app.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="App Page Web Click"
                eventProperties={{ locale, app: app.slug }}
                className={textLinkClass}
              >
                {t.webLink}
              </TrackedLink>
            )}
          </div>
        </header>

        {/* ストア画像。スマホでは横に流すので、キーボードでも流せるように tabIndex を付ける */}
        <ul className="app-shots mt-10" aria-label={shotsLabel} tabIndex={0}>
          <li className="app-shots-item app-shots-video">
            <AppVideo
              src={video.src}
              poster={video.poster}
              label={t.videoLabel(item.name)}
              className="app-shot app-video h-auto w-full rounded-md"
            />
          </li>
          {shots.map((shot, index) => (
            <li key={shot} className="app-shots-item">
              <Image
                src={shot}
                alt={`${shotsLabel} ${index + 1}`}
                width={720}
                height={1564}
                loading="eager"
                sizes="(min-width: 64rem) 256px, (min-width: 40rem) 212px, 58vw"
                className="app-shot h-auto w-full rounded-md"
              />
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="max-w-2xl">
            <p className="text-lg leading-9 text-foreground">
              {item.summary}
            </p>
            <div className="mt-10 space-y-9">
              {blocks.map((block) => (
                <section key={block.label}>
                  <h2 className="text-sm font-bold text-muted">
                    {block.label}
                  </h2>
                  <p className="mt-2 text-base text-soft">{block.body}</p>
                </section>
              ))}
            </div>
          </div>

          <aside>
            <dl>
              {facts.map((fact) => (
                <div key={fact.label} className="app-facts-row">
                  <dt className="shrink-0 text-sm text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm font-bold text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5">
              <li>
                {/* お問い合わせは、このアプリの話だと分かる形で開く */}
                <Link
                  href={`/${locale}/contact?app=${app.slug}`}
                  className={textLinkClass}
                >
                  {t.supportLink}
                </Link>
              </li>
              <li>
                {/* このアプリのポリシー (App Store に登録してあるものと同じ場所) */}
                <Link
                  href={privacy.href}
                  className={textLinkClass}
                  {...(privacy.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {messages.footer.privacy}
                </Link>
              </li>
            </ul>
          </aside>
        </div>

        <nav className="app-others mt-16 pt-10" aria-labelledby="app-others">
          <h2 id="app-others" className="text-sm font-bold text-muted">
            {t.othersTitle}
          </h2>
          <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other) => {
              const otherItem = t.items[other.slug];

              return (
                <li key={other.slug}>
                  <Link
                    href={`/${locale}/apps/${other.slug}`}
                    className="app-other-link flex min-h-14 items-center gap-3 focus:outline-none"
                  >
                    <Image
                      src={appIcon(other)}
                      alt=""
                      width={48}
                      height={48}
                      className="app-icon h-12 w-12 shrink-0 rounded-sm"
                    />
                    <span className="min-w-0">
                      <span className="app-other-name block text-sm font-bold text-foreground">
                        {otherItem.name}
                      </span>
                      <span className="block text-xs text-muted">
                        {otherItem.kind}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </SectionShell>
  );
}
