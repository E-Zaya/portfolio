import { isLocale, type Locale } from "@/lib/i18n";
import WorkWithMe from "@/components/services/WorkWithMe";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return buildPageMetadata(params, "services", "/services");
}

/** 「仕事のご相談」。前の料金つきの紹介 (ServicesContent) は使っていない。 */
export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ja";

  return <WorkWithMe locale={locale} />;
}