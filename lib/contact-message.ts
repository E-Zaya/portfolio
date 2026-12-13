// 問い合わせ (/api/contact) の入力チェック。形は /api/feedback の parseFeedback に合わせる。

export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000 } as const;

/** ご用件。dev = 開発の相談、work = 業務委託・採用、app = アプリのサポート、other = その他 */
export const CONTACT_TOPICS = ["dev", "work", "app", "other"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export function isContactTopic(value: unknown): value is ContactTopic {
  return CONTACT_TOPICS.includes(value as ContactTopic);
}

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
  topic: ContactTopic;
};

export type ContactParseResult =
  | { ok: true; contact: ContactMessage }
  | { ok: true; drop: true }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** 罠の欄 (company) が埋まっていたら drop を返し、呼び出し側は送らずに成功を返す */
export function parseContact(body: unknown): ContactParseResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid body." };
  }
  const b = body as Record<string, unknown>;

  if (text(b.company)) return { ok: true, drop: true };

  const name = text(b.name);
  const email = text(b.email);
  const message = text(b.message);
  // 知らない値や古いフォームからの送信は「その他」にして、送信そのものは止めない
  const topic = isContactTopic(b.topic) ? b.topic : "other";

  if (!name || !email || !message) {
    return { ok: false, error: "Missing required fields." };
  }
  if (
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    return { ok: false, error: "Message is too long." };
  }
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Invalid email." };

  // 件名に入るので改行は空白にする
  return { ok: true, contact: { name: name.replace(/\s+/g, " "), email, message, topic } };
}
