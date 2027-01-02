import type { Locale } from "@/lib/i18n";

// 自分でつくって App Store に出すアプリ。ここの並び順がホームに出る順になる。
// 名前や説明の文は lib/messages/<言語>.ts の apps.items[slug] に置く。
//
// App Store に出た日にやること: status を "released" に替える。
// それだけでホームとアプリのページに「App Store で見る」と PC 用の QR コードが出る
// (出たリンクは 1 回押して確かめる)。
//
// アプリのページの画像 (public/apps/<slug>/):
// - listing/<言語>/1〜3.webp: 各アプリの repo のストア画像 (6.9 の 1〜3 枚目) を 720x1564 の WebP に
// - og/<言語>.jpg: SNS の共有画像 1200x630。アイコンと上の 3 枚を、1 枚目の地の色を少し暗くした地に並べる
// - qr.svg: appStoreUrl と同じ URL の QR コード (誤り訂正 M)
// - video/<言語>.mp4 と .webp: 1 枚目に出す紹介動画 (SNS・広告用の縦動画を 720x1280、CRF 30 にしたもの) と最初の絵
// ストア画像を差し替えたら listing と og を作り直す。
export type AppStatus = "released" | "coming";

// 無料 / 無料で始められてアプリ内課金あり
export type AppPrice = "free" | "freemium";

export type AppItem = {
  /** URL に出る名前: /[locale]/apps/[slug] */
  slug: string;
  status: AppStatus;
  /** App Store Connect の Apple ID。公開前から決まっている */
  appStoreId: string;
  /** Web 版があるもの */
  webUrl?: string;
  price: AppPrice;
  /** アプリの画面の言語 */
  languages: readonly Locale[];
  /** ホームに出す画面 3 枚 (public/apps/<slug>/screens/<言語>/1〜3.webp) がある言語。
      見ている言語の分が無いときは先頭の言語を出す */
  screenLocales: readonly Locale[];
  /** アプリのページに並べるストア画像 (public/apps/<slug>/listing/<言語>/1〜3.webp) と
      SNS の共有画像 (public/apps/<slug>/og/<言語>.jpg) がある言語。無いときは先頭の言語を出す */
  storeLocales: readonly Locale[];
  /** アプリのページの 1 枚目に出す紹介動画 (public/apps/<slug>/video/<言語>.mp4 と .webp) がある言語。
      見ている言語の分が無いときは先頭の言語を出す (TypeMon はモンゴル語、ほかは日本語) */
  videoLocales: readonly Locale[];
  /** ホームの Hero でアイコンに触れたときに流す所。紹介動画の start 秒から length 秒をくり返す。
      動画そのものは appVideo と同じファイルなので、差し替えるときは video/ のファイルとこの 2 つの数字を直す */
  heroPreview: { start: number; length: number };
  /** そのアプリ専用のプライバシーポリシーのページ。App Store Connect に登録してある URL と同じにする。
      無いアプリは、このサイトの共通ページ (/[locale]/privacy) の中にそのアプリの段がある */
  privacyUrl?: string;
};

const appItemList = [
  {
    slug: "typemon",
    status: "released",
    appStoreId: "6838604757",
    webUrl: "https://type-mon.vercel.app/",
    price: "free",
    languages: ["mn"],
    screenLocales: ["mn"],
    storeLocales: ["mn", "ja", "en"],
    videoLocales: ["mn"],
    heroPreview: { start: 2, length: 5 },
    privacyUrl: "https://type-mon.vercel.app/privacy",
  },
  {
    slug: "futari",
    status: "released",
    appStoreId: "6838605308",
    webUrl: "https://futari.ezaya.dev/",
    price: "freemium",
    languages: ["ja", "en", "mn"],
    screenLocales: ["ja", "en", "mn"],
    storeLocales: ["ja", "en", "mn"],
    videoLocales: ["ja", "en", "mn"],
    heroPreview: { start: 0, length: 5 },
    privacyUrl: "https://futari.ezaya.dev/privacy",
  },
  {
    slug: "zaza",
    status: "released",
    appStoreId: "6845440044",
    webUrl: "https://zaza-lab.ezaya.dev/",
    price: "freemium",
    languages: ["ja"],
    screenLocales: ["ja"],
    storeLocales: ["ja", "en"],
    videoLocales: ["ja", "en"],
    heroPreview: { start: 2, length: 5 },
  },
  {
    slug: "sain-baina-uu",
    status: "released",
    appStoreId: "6838605564",
    price: "freemium",
    languages: ["ja", "en"],
    screenLocales: ["ja"],
    storeLocales: ["ja", "en"],
    videoLocales: ["ja", "en"],
    heroPreview: { start: 6, length: 4 },
    privacyUrl: "https://sain-baina-uu.vercel.app/privacy/",
  },
  {
    slug: "kintore",
    status: "released",
    appStoreId: "6845437163",
    price: "freemium",
    languages: ["ja", "en", "mn"],
    screenLocales: ["ja", "en", "mn"],
    storeLocales: ["ja", "en", "mn"],
    videoLocales: ["ja"],
    heroPreview: { start: 3, length: 4 },
  },
] as const satisfies readonly AppItem[];

export type AppSlug = (typeof appItemList)[number]["slug"];

/** slug が上の 5 つのどれかだと分かっているアプリ。文を引くとき messages の apps.items[slug] にそのまま使える */
export type AppEntry = AppItem & { slug: AppSlug };

export const appItems: readonly AppEntry[] = appItemList;

export function getApp(slug: string): AppEntry | undefined {
  return appItems.find((app) => app.slug === slug);
}

// 見ている言語の画像があればそれを、無ければ先頭の言語のものを使う
function pickLocale(available: readonly Locale[], locale: Locale): Locale {
  return available.includes(locale) ? locale : available[0];
}

/** App Store のページ。公開中のアプリだけ */
export function appStoreUrl(app: AppItem): string | undefined {
  return app.status === "released"
    ? `https://apps.apple.com/app/id${app.appStoreId}`
    : undefined;
}

/** そのアプリのプライバシーポリシーの場所。専用のページがあればそこ (別のサイト)、
    無ければこのサイトの共通ページの、そのアプリの段 */
export function appPrivacyLink(
  app: AppItem,
  locale: Locale,
): { href: string; external: boolean } {
  return app.privacyUrl
    ? { href: app.privacyUrl, external: true }
    : { href: `/${locale}/privacy#${app.slug}`, external: false };
}

export function appIcon(app: AppItem): string {
  return `/apps/${app.slug}/icon.webp`;
}

/** ホームに出す画面。順に 中央・左・右 */
export function appScreens(
  app: AppItem,
  locale: Locale,
): readonly [string, string, string] {
  const base = `/apps/${app.slug}/screens/${pickLocale(app.screenLocales, locale)}`;
  return [`${base}/1.webp`, `${base}/2.webp`, `${base}/3.webp`];
}

// アプリのページに出すストア画像の枚数。App Store の検索結果に出る最初の 3 枚と同じ
const STORE_SHOT_COUNT = 3;

/** アプリのページに並べるストア画像 (各アプリの repo のストア画像 6.9 の 1〜3 枚目) */
export function appStoreShots(app: AppItem, locale: Locale): string[] {
  const base = `/apps/${app.slug}/listing/${pickLocale(app.storeLocales, locale)}`;
  return Array.from(
    { length: STORE_SHOT_COUNT },
    (_, index) => `${base}/${index + 1}.webp`,
  );
}

/** アプリのページの 1 枚目に出す紹介動画 (縦 9:16、720x1280) と、読み込む前に出す絵 */
export function appVideo(
  app: AppItem,
  locale: Locale,
): { src: string; poster: string } {
  const base = `/apps/${app.slug}/video/${pickLocale(app.videoLocales, locale)}`;
  return { src: `${base}.mp4`, poster: `${base}.webp` };
}

/** PC で開いた人がスマホで読み取る QR コード。中身は App Store のページ (appStoreUrl と同じ URL) */
export function appQrCode(app: AppItem): string {
  return `/apps/${app.slug}/qr.svg`;
}

/** SNS で共有したときの画像 (1200x630)。アイコンとストア画像 3 枚 */
export function appOgImage(app: AppItem, locale: Locale): string {
  return `/apps/${app.slug}/og/${pickLocale(app.storeLocales, locale)}.jpg`;
}
