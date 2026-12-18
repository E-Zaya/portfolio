import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getMessages, locales } from "@/lib/i18n";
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
          appVideo(app, locale).src,
          appVideo(app, locale).poster,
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
      for (const locale of app.videoLocales) {
        expect(appVideo(app, locale).src).toContain(`/video/${locale}.mp4`);
      }
    }
  });

  // ユーザーの指示: TypeMon の動画はどの言語のページでもモンゴル語、ほかは無い言語だけ日本語
  it("動画の無い言語のページは、TypeMon はモンゴル語、ほかは日本語の動画を出す", () => {
    const typemon = getApp("typemon")!;
    const kintore = getApp("kintore")!;
    expect(appVideo(typemon, "ja").src).toBe("/apps/typemon/video/mn.mp4");
    expect(appVideo(kintore, "mn").src).toBe("/apps/kintore/video/ja.mp4");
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

  // story (約束 → 章 → 質問 の並び) は言語ごとに書く。1 つの言語だけ抜けると、その言語のページだけ前の並びに戻る
  it("story のあるアプリは、3 言語とも同じ形の story を持つ", () => {
    for (const app of appItems) {
      const shapes = locales.map((locale) => {
        const story = getMessages(locale).apps.items[app.slug].story;
        return story
          ? {
              promise: story.promise.length,
              screens: story.chapters.map((chapter) => chapter.screen),
              faq: story.faq.length,
            }
          : null;
      });
      for (const shape of shapes) expect(shape).toEqual(shapes[0]);
      if (shapes[0]) {
        expect(shapes[0].promise).toBeGreaterThanOrEqual(2);
        expect(shapes[0].promise).toBeLessThanOrEqual(3);
        expect(shapes[0].screens).toHaveLength(3);
      }
    }
  });
});
