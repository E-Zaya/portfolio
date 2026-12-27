import { getMessages, type Locale } from "@/lib/i18n";

// 同じ形の列を 3 つ並べず、短い一覧にする。幅は上の手紙にそろえる
export default function AboutStrengths({ locale }: { locale: Locale }) {
  const t = getMessages(locale).about;

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">
        {t.strengthsTitle}
      </h2>

      <dl className="mt-6">
        {t.strengths.map((item) => (
          <div
            key={item.title}
            className="grid gap-x-6 gap-y-1 border-t border-(--line) py-4 sm:grid-cols-[13rem_1fr]"
          >
            <dt className="font-bold text-foreground">{item.title}</dt>
            <dd className="text-sm leading-7 text-soft">{item.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
