"use client";

import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { FaFacebookMessenger } from "react-icons/fa6";
import { track } from "@vercel/analytics";
import { socialLinks } from "@/data/portfolio";
import { MESSENGER_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import { getMessages, type Locale } from "@/lib/i18n";

export default function ContactSocials({ locale }: { locale: Locale }) {
  const t = getMessages(locale).contact;

  // SNS欄ではメールを除外する
  const snsLinks = socialLinks.filter((item) => item.name !== "Email");
  const directLinks =
    locale === "mn"
      ? [
          {
            name: "Messenger",
            icon: FaFacebookMessenger,
            url: MESSENGER_URL,
            color: "var(--brand-facebook)",
          },
          ...snsLinks.filter((item) =>
            ["Facebook", "Instagram"].includes(item.name),
          ),
        ]
      : snsLinks;

  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground">
        {t.socialTitle}
      </h2>

      <div className="mt-4 border-t border-(--line)">
        {directLinks.map((item) => {
          // social icon
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={item.name}
              onClick={() =>
                track("Contact Channel Click", {
                  locale,
                  channel: item.name.toLowerCase(),
                })
              }
              className="group flex min-h-16 items-center justify-between border-b border-(--line) focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
            >
              <div className="flex items-center gap-4">
                <Icon
                  aria-hidden
                  className="h-5 w-5 shrink-0"
                  style={{ color: item.color }}
                />
                <p className="text-base font-bold text-foreground">
                  {item.name}
                </p>
              </div>

              {/* arrow */}
              <ArrowUpRight className="h-4 w-4 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </Link>
          );
        })}

        {/* 電話番号はこのページだけに出す (footer と llms.txt からは外した) */}
        <a
          href={PHONE_HREF}
          className="flex min-h-16 items-center gap-4 border-b border-(--line) focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
        >
          <Phone aria-hidden className="h-5 w-5 shrink-0 text-muted" />
          <span className="text-base font-bold text-foreground">
            {PHONE_DISPLAY}
          </span>
        </a>
      </div>

      <div className="mt-8">
        <p className="text-xs text-muted">
          {t.availabilityLabel}
        </p>
        <p className="jp-body mt-2 max-w-xl text-sm leading-7 text-soft">{t.availability}</p>
      </div>
    </div>
  );
}
