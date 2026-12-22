"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { briefLabels } from "@/lib/contact-brief";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/contact-message";
import { getMessages, type Locale } from "@/lib/i18n";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm({
  locale,
  initialMessage = "",
  initialTopic = "dev",
}: {
  locale: Locale;
  initialMessage?: string;
  initialTopic?: ContactTopic;
}) {
  const t = getMessages(locale).contact;
  const zaza = getMessages(locale).zaza;
  const [state, setState] = useState<FormState>("idle");
  const [topic, setTopic] = useState<ContactTopic>(initialTopic);
  // 送信完了は1行表示だと気づきにくいので、ポップアップで確実に伝える
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // ポップアップ表示中: Escで閉じる・背面スクロール停止・ダイアログへフォーカス
  useEffect(() => {
    if (!showSuccess) return;
    dialogRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowSuccess(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showSuccess]);

  async function handleSubmit(formData: FormData) {
    setState("loading");
    setErrorMessage("");

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      topic,
      company: String(formData.get("company") || "").trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setState("success");
      setShowSuccess(true);
      formRef.current?.reset();
      track("Contact Form Submit", { locale, result: "success" });
    } catch (error) {
      setState("error");
      track("Contact Form Submit", { locale, result: "error" });
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send message.",
      );
    }
  }

  return (
    <Card
      gradientBorder
      className="relative overflow-hidden rounded-lg p-5 sm:p-7 md:p-9"
    >

      <div className="relative z-10">
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
          {t.primaryTitle}
        </h2>

        <p className="mt-4 max-w-xl text-base text-soft">
          {t.primaryDescription}
        </p>

        <form
          ref={formRef}
          className="mt-8 space-y-4"
          onFocusCapture={() => {
            if (startedRef.current) return;
            startedRef.current = true;
            track("Contact Form Start", { locale });
          }}
          action={async (formData) => {
            await handleSubmit(formData);
          }}
        >
          {/* Honeypot — 人間には見えない / SR からも無視される */}
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
            defaultValue=""
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-soft">{t.form.nameLabel}</span>
              <input
                type="text"
                name="name"
                required
                className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-[var(--accent-2)] focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                placeholder={t.form.namePlaceholder}
                autoComplete="name"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-soft">{t.form.emailLabel}</span>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-[var(--accent-2)] focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                placeholder={t.form.emailPlaceholder}
                autoComplete="email"
              />
            </label>
          </div>

          <div>
            <label className="block">
              <span className="mb-2 block text-sm text-soft">{t.form.topicLabel}</span>
              <select
                name="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value as ContactTopic)}
                className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-[var(--accent-2)] focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              >
                {CONTACT_TOPICS.map((key) => (
                  <option key={key} value={key}>
                    {t.form.topics[key]}
                  </option>
                ))}
              </select>
            </label>
            {/* アプリの不具合・要望は、アプリ名や版を一緒に送れる Feedback の窓も案内する */}
            {topic === "app" && (
              <p className="mt-2 text-sm text-muted">
                {t.form.appHint}{" "}
                <Link
                  href={`/${locale}/feedback`}
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  {t.form.appHintLink}
                </Link>
              </p>
            )}
          </div>

          <label className="block">
            <span className="mb-2 block text-sm text-soft">{t.form.messageLabel}</span>
            <textarea
              defaultValue={initialMessage}
              name="message"
              rows={6}
              required
              className="w-full rounded-md border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-[var(--accent-2)] focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              placeholder={t.form.messagePlaceholder}
            />
          </label>

          {initialMessage && <p className="text-sm text-muted">{briefLabels[locale].note}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              className="w-full px-7 font-bold sm:w-auto"
              disabled={state === "loading"}
            >
              {state === "loading" ? t.form.sending : t.form.submit}
            </Button>
          </div>

          {/* 安心のひとこと — 送るハードルを下げるマイクロコピー */}
          <p className="text-xs leading-relaxed text-muted">{t.form.note}</p>

          <div aria-live="polite" className="min-h-6 text-sm">
            {state === "error" && (
              <p className="text-[var(--color-error)]">
                {errorMessage || t.form.error}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* 送信完了ポップアップ — Zazaが喜んで知らせる。
          Cardのbackdrop-filterがfixedの基準を変えてしまうため、
          createPortalでbody直下に描画して画面中央に確実に出す */}
      {showSuccess &&
        createPortal(
        <div
          className="project-modal-backdrop fixed inset-0 z-9000 flex items-center justify-center p-4"
          onClick={() => setShowSuccess(false)}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            aria-labelledby="contact-success-title"
            aria-describedby="contact-success-body"
            className="project-modal-panel relative w-full max-w-sm rounded-lg p-7 text-center outline-none sm:p-9"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src="/Zaza/mascot/zaza-celebrate.png"
              alt=""
              aria-hidden
              width={140}
              height={140}
              className="mx-auto w-24 sm:w-28"
            />
            <p
              id="contact-success-title"
              className="mt-4 text-xl font-bold text-foreground sm:text-xl"
            >
              {zaza.formSuccess}
            </p>
            <p
              id="contact-success-body"
              className="mt-2 text-sm leading-7 text-soft"
            >
              {t.form.success}
            </p>
            <Button
              type="button"
              variant="primary"
              className="mt-6 w-full font-bold"
              onClick={() => setShowSuccess(false)}
            >
              {t.form.close}
            </Button>
          </motion.div>
        </div>,
        document.body,
      )}
    </Card>
  );
}
