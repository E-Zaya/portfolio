import Link from "next/link";
import Wordmark from "@/components/layout/header/Wordmark";
import { socialLinks } from "@/data/portfolio";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";
import { getMessages, withLocale, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const t = messages.footer;
  const pages = [
    ...messages.nav,
    { label: t.privacy, href: "/privacy" },
    { label: t.feedback, href: "/feedback" },
  ];

  return (
    <footer className="site-footer">
      <div className="container-custom">
        <div className="site-footer-top">
          <Link
            href={withLocale(locale, "/")}
            className="site-header-logo"
            aria-label={messages.header.logoAria}
          >
            <Wordmark />
          </Link>

          <ul className="site-footer-links">
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={withLocale(locale, page.href)}>{page.label}</Link>
              </li>
            ))}
            <li>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </li>
          </ul>
        </div>

        <div className="site-footer-bottom">
          <p>{t.copyright}</p>
          <ul className="site-footer-socials">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              const isEmail = item.name === "Email";
              return (
                <li key={item.name}>
                  <a
                    href={item.url}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noreferrer"}
                    aria-label={isEmail ? t.emailLabel : item.name}
                  >
                    <Icon aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
