import { Resend } from "resend";
import { parseContact, type ContactTopic } from "@/lib/contact-message";
import { isAllowedOrigin, isRateLimited } from "@/lib/feedback";

const resend = new Resend(process.env.RESEND_API_KEY);

// 受け取る側 (自分) が件名で見分けるための名前
const topicLabels: Record<ContactTopic, string> = {
  dev: "Development",
  work: "Contract / Hiring",
  app: "App support",
  other: "Other",
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req.headers.get("origin"), new URL(req.url).host)) {
    return Response.json({ ok: false, error: "Origin not allowed." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = parseContact(body);
  if (!parsed.ok) {
    return Response.json({ ok: false, error: parsed.error }, { status: 400 });
  }
  if ("drop" in parsed) return Response.json({ ok: true });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (isRateLimited(`contact:${ip}`)) {
    return Response.json(
      { ok: false, error: "Too many messages. Try again later." },
      { status: 429 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) {
    console.error("[contact] Missing CONTACT_TO_EMAIL");
    return Response.json({ ok: false, error: "Failed to send email." }, { status: 500 });
  }
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const { name, email, message, topic } = parsed.contact;

  try {
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[${topicLabels[topic]}] New portfolio message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #111;">
          <h2 style="margin-bottom: 16px;">New Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Topic:</strong> ${topicLabels[topic]}</p>
          <p><strong>Message:</strong></p>
          <div style="white-space: pre-wrap; padding: 12px; background: #f5f5f5; border-radius: 8px;">
            ${escapeHtml(message)}
          </div>
        </div>
      `,
    });
    if (error || !data?.id) {
      console.error("[contact] Resend error:", error);
      return Response.json({ ok: false, error: "Failed to send email." }, { status: 502 });
    }
  } catch (error) {
    console.error("[contact] send failed:", error);
    return Response.json({ ok: false, error: "Failed to send email." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
