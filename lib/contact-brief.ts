import { isContactTopic, type ContactTopic } from "@/lib/contact-message";
import { getMessages, type Locale } from "@/lib/i18n";
export type ContactContext = {
  plan?: string | string[];
  project?: string | string[];
  /** アプリのページから来たとき: そのアプリの slug */
  app?: string | string[];
  /** はじめに選んでおくご用件 */
  topic?: string | string[];
};
export const briefLabels = {
  ja: {
    plan: "気になっているプラン：",
    project: "参考にしたい実績：",
    app: "アプリ：",
    consult: "この内容で相談する",
    note: "選んだ内容を入れました。自由に書き換えてください。",
  },
  en: {
    plan: "I'm interested in: ",
    project: "A project I liked: ",
    app: "App: ",
    consult: "Ask about this",
    note: "Your selection is included. Feel free to edit it.",
  },
  mn: {
    plan: "Сонирхож буй багц: ",
    project: "Сонирхсон төсөл: ",
    app: "Хэрэглүүр: ",
    consult: "Энэ талаар зөвлөлдөх",
    note: "Таны сонголтыг орууллаа. Чөлөөтэй засаж болно.",
  },
};
export function getBriefHref(
  locale: Locale,
  context: { plan?: string; project?: string; app?: string; topic?: ContactTopic },
) {
  return "/" + locale + "/contact?" + new URLSearchParams(context);
}
export function getContactBrief(locale: Locale, context: ContactContext) {
  const messages = getMessages(locale),
    t = briefLabels[locale],
    lines: string[] = [];
  if (typeof context.plan === "string" && /^[0-2]$/.test(context.plan)) {
    const plan = messages.services.packages?.items[Number(context.plan)];
    if (plan) lines.push(t.plan + plan.name + " — " + plan.price);
  }
  if (
    typeof context.project === "string" &&
    Object.hasOwn(messages.projects.items, context.project)
  )
    lines.push(t.project + messages.projects.items[context.project].title);
  if (
    typeof context.app === "string" &&
    Object.hasOwn(messages.apps.items, context.app)
  )
    lines.push(
      t.app + messages.apps.items[context.app as keyof typeof messages.apps.items].name,
    );
  return lines.length ? lines.join("\n") + "\n\n" : "";
}
/** はじめに選んでおくご用件。指定が無ければ、来た所から決める */
export function getContactTopic(context: ContactContext): ContactTopic {
  if (isContactTopic(context.topic)) return context.topic;
  if (typeof context.app === "string") return "app";
  return "dev";
}
