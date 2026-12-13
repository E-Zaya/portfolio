import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { locales } from "@/lib/i18n";
import {
  appIcon,
  appItems,
  appOgImage,
  appQrCode,
  appScreens,
  appStoreShots,
  appStoreUrl,
  getApp,
} from "./apps";

const inPublic = (path: string) => existsSync(join(process.cwd(), "public", path));

describe("appItems", () => {
  it("どの言語で見ても、出す画像のファイルがそろっている", () => {
    const missing: string[] = [];

    for (const app of appItems) {
      const paths = [
        appIcon(app),
        appQrCode(app),
        ...locales.flatMap((locale) => [
          ...appScreens(app, locale),
          ...appStoreShots(app, locale),
          appOgImage(app, locale),
        ]),
      ];
      for (const path of paths) {
        if (!inPublic(path)) missing.push(path);
      }
    }

    expect(missing).toEqual([]);
  });

  it("画像のある言語として書いたものは、その言語の画像を使う", () => {
    for (const app of appItems) {
      for (const locale of app.screenLocales) {
        expect(appScreens(app, locale)[0]).toContain(`/screens/${locale}/`);
      }
      for (const locale of app.storeLocales) {
        expect(appStoreShots(app, locale)[0]).toContain(`/listing/${locale}/`);
        expect(appOgImage(app, locale)).toContain(`/og/${locale}.jpg`);
      }
    }
  });

  it("ストア画像は App Store の検索結果に出るのと同じ 3 枚", () => {
    for (const app of appItems) {
      expect(appStoreShots(app, app.storeLocales[0])).toHaveLength(3);
    }
  });

  // 公開前の App Store の URL は開いても見つからないので、ボタンも QR コードも出さない
  it("App Store へのリンクは公開中のアプリだけに出る", () => {
    for (const app of appItems) {
      if (app.status === "released") {
        expect(appStoreUrl(app)).toBe(
          `https://apps.apple.com/app/id${app.appStoreId}`,
        );
      } else {
        expect(appStoreUrl(app)).toBeUndefined();
      }
    }
  });

  it("slug は重ならず、無い slug は見つからない", () => {
    const slugs = appItems.map((app) => app.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getApp("typemon")?.slug).toBe("typemon");
    expect(getApp("no-such-app")).toBeUndefined();
  });
});
