import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedLink from "@/components/analytics/TrackedLink";
import AppReveal from "@/components/apps/AppReveal";
import AppVideo from "@/components/apps/AppVideo";
import SectionShell from "@/components/ui/SectionShell";
import {
  appIcon,
  appItems,
  appOgImage,
  appQrCode,
  appScreens,
  appStoreShots,
  appStoreUrl,
  appVideo,
  getApp,
} from "@/data/apps";
import { getMessages, locales, type Locale } from "@/lib/i18n";
import type { AppStory } from "@/lib/messages/types";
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

type App = NonNullable<ReturnType<typeof getApp>>;
type Messages = ReturnType<typeof getMessages>;

export default async function AppPage({ params }: { params: PageParams }) {
  const { locale: rawLocale, slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  const locale = resolveLocale(rawLocale);
  const messages = getMessages(locale);
  const item = messages.apps.items[app.slug];

  // story のあるアプリは「約束 → 章 → 質問 → もう一度ボタン」の並び。ほかは前からの並び
  if (item.story) {
    return (
      <StoryPage
        app={app}
        locale={locale}
        messages={messages}
        story={item.story}
      />
    );
  }

  const t = messages.apps;
  // 1 枚目は紹介動画にして、ストア画像は 2・3 枚目を並べる
  const shots = appStoreShots(app, locale).slice(1);
  const video = appVideo(app, locale);
  const shotsLabel = t.shotsLabel(item.name);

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
            <StoreActions app={app} locale={locale} messages={messages} />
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
            <MakerBlocks app={app} messages={messages} className="mt-10" />
          </div>

          <aside>
            <FactsAndLinks app={app} locale={locale} messages={messages} />
          </aside>
        </div>

        <OtherApps app={app} locale={locale} messages={messages} />
      </div>
    </SectionShell>
  );
}

type PartProps = { app: App; locale: Locale; messages: Messages };

/**
 * 広告から来た人向けの並び。
 * 約束 (動詞の 2〜3 行と紹介動画) → 章 01〜03 (1 つの動作と画面 1 枚、左右交互) → よくある質問
 * → もう一度 App Store のボタン → 作った人の話 (畳む) → ほかのアプリ。
 */
function StoryPage({
  app,
  locale,
  messages,
  story,
}: PartProps & { story: AppStory }) {
  const t = messages.apps;
  const item = t.items[app.slug];
  const video = appVideo(app, locale);
  const screens = appScreens(app, locale);
  // appScreens は 中央・左・右 = 1・2・3 枚目の順
  const screenOf = (n: 1 | 2 | 3) => screens[n - 1];
  const total = String(story.chapters.length).padStart(2, "0");

  return (
    <SectionShell className="app-page app-story">
      <div className="mx-auto max-w-6xl">
        <header className="app-story-hero">
          <div className="app-story-hero-text">
            <p className="flex items-center gap-3">
              <Image
                src={appIcon(app)}
                alt=""
                width={56}
                height={56}
                loading="eager"
                className="app-icon h-12 w-12 shrink-0 rounded-md sm:h-14 sm:w-14"
              />
              <span className="min-w-0">
                <span className="heading-display block text-xl leading-tight text-foreground">
                  {item.name}
                </span>
                <span className="block text-sm text-muted">{item.kind}</span>
              </span>
            </p>
            <h1 className="app-promise jp-phrase heading-display mt-7 text-foreground">
              {story.promise.map((line, index) => (
                <span
                  key={line}
                  className="app-promise-line"
                  style={{ "--line": index } as React.CSSProperties}
                >
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-soft sm:text-lg sm:leading-9">
              {item.summary}
            </p>
            <div className="mt-8 flex flex-col items-start gap-2">
              <StoreActions app={app} locale={locale} messages={messages} />
            </div>
          </div>
          <div className="app-story-hero-visual">
            <AppVideo
              src={video.src}
              poster={video.poster}
              label={t.videoLabel(item.name)}
              className="app-shot app-video app-story-video"
            />
          </div>
        </header>

        <ol className="app-chapters" aria-label={t.chaptersLabel(item.name)}>
          {story.chapters.map((chapter, index) => (
            <li key={chapter.title}>
              <AppReveal className="app-chapter">
                <div className="app-chapter-text">
                  <p className="app-chapter-number heading-display" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                    <span className="text-sm text-muted"> / {total}</span>
                  </p>
                  <h2 className="jp-phrase mt-4 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-8 text-soft">
                    {chapter.body}
                  </p>
                </div>
                <div className="app-chapter-visual">
                  <span className="app-fan-screen app-chapter-screen">
                    <Image
                      src={screenOf(chapter.screen)}
                      alt=""
                      width={560}
                      height={1216}
                      sizes="(min-width: 64rem) 256px, 62vw"
                      className="h-full w-full object-cover"
                    />
                  </span>
                </div>
              </AppReveal>
            </li>
          ))}
        </ol>

        <AppReveal className="app-faq">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {t.faqTitle}
          </h2>
          <div className="app-faq-list mt-6">
            {story.faq.map((entry) => (
              <details key={entry.question} className="app-faq-item">
                <summary className="app-faq-question">{entry.question}</summary>
                <p className="pb-5 text-base leading-8 text-soft">
                  {entry.answer}
                </p>
              </details>
            ))}
          </div>
        </AppReveal>

        <AppReveal className="app-cta">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={appIcon(app)}
                alt=""
                width={64}
                height={64}
                className="app-icon h-16 w-16 shrink-0 rounded-md"
              />
              <h2 className="jp-phrase heading-display text-2xl leading-tight text-foreground sm:text-3xl">
                {t.ctaTitle(item.name)}
              </h2>
            </div>
            <div className="mt-6 flex flex-col items-start gap-2">
              <StoreActions app={app} locale={locale} messages={messages} />
            </div>
          </div>
          <div>
            <FactsAndLinks app={app} locale={locale} messages={messages} />
          </div>
        </AppReveal>

        <details className="app-maker mt-12">
          <summary className="app-faq-question">{t.makerTitle}</summary>
          <MakerBlocks app={app} messages={messages} className="pb-4" />
        </details>

        <OtherApps app={app} locale={locale} messages={messages} />
      </div>
    </SectionShell>
  );
}

/** App Store のボタンと PC 用の QR。公開前は「まもなく」の文。Web 版があればそのリンク */
function StoreActions({ app, locale, messages }: PartProps) {
  const t = messages.apps;
  const item = t.items[app.slug];
  const storeUrl = appStoreUrl(app);

  return (
    <>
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
    </>
  );
}

/** 担当範囲・こだわり・制作の裏側 */
function MakerBlocks({
  app,
  messages,
  className = "",
}: {
  app: App;
  messages: Messages;
  className?: string;
}) {
  const item = messages.apps.items[app.slug];
  const blocks = [
    { label: messages.projects.scopeLabel, body: item.scope },
    { label: messages.projects.focusLabel, body: item.focus },
    { label: messages.projects.behindLabel, body: item.behind },
  ].filter((block) => block.body);

  return (
    <div className={`space-y-9 ${className}`}>
      {blocks.map((block) => (
        <section key={block.label}>
          <h2 className="text-sm font-bold text-muted">{block.label}</h2>
          <p className="mt-2 text-base text-soft">{block.body}</p>
        </section>
      ))}
    </div>
  );
}

/** 対応・価格・言語の表と、サポート・プライバシーへのリンク */
function FactsAndLinks({ app, locale, messages }: PartProps) {
  const t = messages.apps;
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

  return (
    <>
      <dl>
        {facts.map((fact) => (
          <div key={fact.label} className="app-facts-row">
            <dt className="shrink-0 text-sm text-muted">{fact.label}</dt>
            <dd className="text-right text-sm font-bold text-foreground">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-5">
        <li>
          <Link href={`/${locale}/contact`} className={textLinkClass}>
            {t.supportLink}
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/privacy`} className={textLinkClass}>
            {messages.footer.privacy}
          </Link>
        </li>
      </ul>
    </>
  );
}

function OtherApps({ app, locale, messages }: PartProps) {
  const t = messages.apps;
  const others = appItems.filter((other) => other.slug !== app.slug);

  return (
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
  );
}
