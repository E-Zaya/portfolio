import { describe, expect, it } from "vitest";
import { parseContact } from "./contact-message";

const base = { name: "Zaya", email: "a@example.com", message: "サイトを作りたい" };

describe("parseContact", () => {
  it("受け取れる形を通す", () => {
    expect(parseContact({ ...base, topic: "work" })).toEqual({
      ok: true,
      contact: { ...base, topic: "work" },
    });
  });
  it("ご用件が無い・知らない値なら「その他」にする", () => {
    expect(parseContact(base)).toEqual({ ok: true, contact: { ...base, topic: "other" } });
    const r = parseContact({ ...base, topic: "<b>x</b>" });
    expect(r.ok && "contact" in r && r.contact.topic).toBe("other");
  });
  it("罠の欄が埋まっていたら黙って捨てる", () => {
    expect(parseContact({ ...base, company: "spam" })).toEqual({ ok: true, drop: true });
  });
  it("空・型違い・長すぎ・壊れたメールを断る", () => {
    expect(parseContact(null).ok).toBe(false);
    expect(parseContact({ ...base, name: 123 }).ok).toBe(false);
    expect(parseContact({ ...base, message: "  " }).ok).toBe(false);
    expect(parseContact({ ...base, message: "a".repeat(5001) }).ok).toBe(false);
    expect(parseContact({ ...base, name: "a".repeat(101) }).ok).toBe(false);
    expect(parseContact({ ...base, email: "not-mail" }).ok).toBe(false);
  });
  it("名前の改行は空白にする (件名に入るため)", () => {
    const r = parseContact({ ...base, name: "Za\r\nBcc: x" });
    expect(r.ok && "contact" in r && r.contact.name).toBe("Za Bcc: x");
  });
});
