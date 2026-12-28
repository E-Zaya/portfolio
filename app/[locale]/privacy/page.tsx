import Link from "next/link";
import SectionShell from "@/components/ui/SectionShell";
import { appItems, appPrivacyLink } from "@/data/apps";
import { getMessages, isLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return buildPageMetadata(params, "privacy", "/privacy");
}

// ポリシー本文はこのページ専用なので、messages ではなくここで管理する
const CONTENT: Record<
  Locale,
  {
    title: string;
    updated: string;
    intro: string;
    /** アプリごとのポリシーの場所の一覧 (見出しと前置き)。並びとリンクは data/apps.ts から出す */
    apps: { heading: string; body: string; onThisPage: string };
    /** id はアプリのページから飛んでくる段にだけ付ける (data/apps.ts の slug と同じ) */
    sections: { heading: string; body: string; id?: string }[];
  }
> = {
  ja: {
    title: "プライバシーポリシー",
    updated: "最終更新日: 2026年12月28日",
    intro:
      "本サイト(ezaya.dev、以下「当サイト」)における個人情報の取り扱いについて、以下のとおり定めます。",
    apps: {
      heading: "アプリのプライバシーポリシー",
      body: "運営者が配布するアプリのポリシーは、アプリごとに次の場所にあります。",
      onThisPage: "このページ",
    },
    sections: [
      {
        heading: "1. 取得する情報",
        body: "お問い合わせフォームの送信時に、お名前・メールアドレス・ご相談内容を取得します。Feedback の窓からは、送られた文章と、任意のメールアドレス、アプリの版・端末・ページの情報を取得します。これら以外の個人情報を当サイトから取得することはありません。",
      },
      {
        heading: "2. 利用目的",
        body: "取得した情報は、お問い合わせへの返信およびご相談内容の確認のためにのみ利用します。広告配信や第三者への提供は行いません。",
      },
      {
        heading: "3. 送信・保管",
        body: "フォームと Feedback の内容はメール配信サービス(Resend)を通じて運営者のメールアドレスに送信されます。サーバー上のデータベースに保存されることはありません。",
      },
      {
        heading: "4. アクセス解析",
        body: "当サイトはVercel Analyticsを利用しています。これは個人を特定しない形でページ閲覧状況を計測するもので、Cookieによる横断的な追跡は行いません。",
      },
      {
        id: "zaza",
        heading: "5. アプリ「Zaza」",
        body: "運営者が配布するアプリ「Zaza」は、学習の記録(答えた問題、連続日数、設定)を端末の中だけに保存し、外部へ送信しません。アカウント登録と広告はありません。外部へ送信されるのは、アプリの「Feedback を送る」からご自身で送信した場合(内容は 1 のとおり。書いた文章、任意のメールアドレス、アプリの版、機種)と、7 の匿名の回数だけです。毎日のお知らせは端末の中で予約され、外部のサーバーを使いません。",
      },
      {
        id: "kintore",
        heading: "6. アプリ「超やさしい筋トレ」",
        body: "運営者が配布するアプリ「超やさしい筋トレ」は、トレーニングの記録(種目、重さ、回数、日付、設定)を端末の中だけに保存し、外部へ送信しません。アカウント登録と広告はなく、アプリから運営者へ送られるのは 7 の匿名の回数だけです。記録をファイルに書き出すときの保存先は、ご自身で選びます。有料パックの購入は Apple の App Store を通じて行われ、支払いの情報を運営者が受け取ることはありません。",
      },
      {
        heading: "7. アプリの匿名の回数",
        body: "アプリ「Zaza」と「超やさしい筋トレ」は、「初めて開いた」「最初の成功(Zaza は今日の 10 問をはじめて解き終えた、超やさしい筋トレは最初の 1 セットを記録した)」「初めて開いてから 7〜13 日後にまた開いた」の 3 つを、それぞれ 1 回だけ運営者のデータベース(Supabase)に送ります。「Zaza」は、「購入の画面を初めて開いた」も 1 回だけ送ります。一緒に送るのは、初めて開いた週、iOS か Android か、アプリの版だけです。端末やご本人を見分ける ID、名前、記録の中身は送りません。何人が最初の一歩まで進んだかを知り、アプリを改善するためだけに使います。受け取るサーバーには通信の記録として IP アドレスなどが短期間残ることがありますが、回数と結びつけて保存しません。",
      },
      {
        heading: "8. お問い合わせ",
        body: "個人情報の訂正・削除のご依頼やご質問は、フッター記載のメールアドレスまたは電話番号までご連絡ください。",
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: December 28, 2026",
    intro:
      "This page explains how personal information is handled on this website (ezaya.dev).",
    apps: {
      heading: "Privacy policies of the apps",
      body: "Each app distributed by the site owner has its policy at the following place.",
      onThisPage: "On this page",
    },
    sections: [
      {
        heading: "1. Information collected",
        body: "When you submit the contact form, your name, email address, and message are collected. The feedback window collects your message, an optional email address, and the app version, device, and page. No other personal information is collected on this site.",
      },
      {
        heading: "2. How it is used",
        body: "The information is used only to reply to your inquiry and understand your request. It is never used for advertising or shared with third parties.",
      },
      {
        heading: "3. Delivery and storage",
        body: "Contact form and feedback submissions are delivered to the site owner's email via Resend, an email delivery service. They are not stored in any database on the server.",
      },
      {
        heading: "4. Analytics",
        body: "This site uses Vercel Analytics, which measures page views without identifying individuals and does not use cross-site tracking cookies.",
      },
      {
        id: "zaza",
        heading: "5. The Zaza app",
        body: "The Zaza app, distributed by the site owner, keeps your study record (answered questions, streak, and settings) only on your device and does not send it anywhere. It has no account and no ads. Data leaves the app only when you choose to send feedback from \"Feedback を送る\" (the data described in section 1: your message, an optional email address, the app version, and the device model) and as the anonymous counts in section 7. Daily reminders are scheduled on the device and use no external server.",
      },
      {
        id: "kintore",
        heading: "6. The 超やさしい筋トレ app",
        body: "The 超やさしい筋トレ app (a workout log), distributed by the site owner, keeps your workout record (exercises, weights, reps, dates, and settings) only on your device and does not send it anywhere. It has no account and no ads, and the only thing the app sends to the site owner is the anonymous counts in section 7. When you export your record to a file, you choose where it is saved. Paid packs are bought through Apple's App Store, and the site owner does not receive your payment details.",
      },
      {
        heading: "7. Anonymous counts from the apps",
        body: "The Zaza and 超やさしい筋トレ apps send three events to the site owner's database (Supabase), each only once: the first open, the first success (in Zaza, finishing the day's 10 questions for the first time; in 超やさしい筋トレ, recording the first set), and opening the app again 7 to 13 days after the first open. Zaza also sends one more, only once: the first time its purchase screen is opened. Only the week of the first open, iOS or Android, and the app version go with them. No ID that tells your device or you apart, no name, and none of your records are sent. They are used only to learn how many people reach the first step and to improve the apps. The receiving server may briefly keep connection logs such as IP addresses, but they are not stored with the counts.",
      },
      {
        heading: "8. Contact",
        body: "To request correction or deletion of your information, or for any questions, please reach out via the email address or phone number in the footer.",
      },
    ],
  },
  mn: {
    title: "Нууцлалын бодлого",
    updated: "Сүүлд шинэчилсэн: 2026 оны 12-р сарын 28",
    intro:
      "Энэ хуудсанд тус вэбсайт (ezaya.dev) дээрх хувийн мэдээллийн боловсруулалтыг тайлбарлав.",
    apps: {
      heading: "Хэрэглүүрүүдийн нууцлалын бодлого",
      body: "Сайтын эзэмшигчийн гаргасан хэрэглүүр тус бүрийн бодлого дараах газар байна.",
      onThisPage: "Энэ хуудсанд",
    },
    sections: [
      {
        heading: "1. Цуглуулах мэдээлэл",
        body: "Холбоо барих маягт илгээх үед таны нэр, цахим шуудангийн хаяг, хүсэлтийн агуулгыг хүлээн авна. Санал хүсэлтийн цонхоор бичсэн агуулга, хүсвэл үлдээсэн цахим шуудангийн хаяг, хэрэглүүрийн хувилбар, төхөөрөмж, хуудасны мэдээллийг хүлээн авна. Үүнээс өөр хувийн мэдээлэл цуглуулдаггүй.",
      },
      {
        heading: "2. Ашиглах зорилго",
        body: "Хүлээн авсан мэдээллийг зөвхөн таны хүсэлтэд хариулах зорилгоор ашиглана. Зар сурталчилгаанд ашиглах болон гуравдагч этгээдэд дамжуулахгүй.",
      },
      {
        heading: "3. Илгээлт ба хадгалалт",
        body: "Маягт болон санал хүсэлтийн агуулга цахим шуудангийн үйлчилгээ (Resend)-ээр дамжин сайт эзэмшигчийн цахим шуудан руу илгээгдэнэ. Серверийн өгөгдлийн санд хадгалагдахгүй.",
      },
      {
        heading: "4. Аналитик",
        body: "Тус сайт Vercel Analytics ашигладаг. Энэ нь хувь хүнийг таниулахгүйгээр хуудасны үзэлтийг хэмждэг бөгөөд хөндлөн мөрдөх cookie ашигладаггүй.",
      },
      {
        id: "zaza",
        heading: "5. «Zaza» хэрэглүүр",
        body: "Сайтын эзэмшигчийн гаргасан «Zaza» хэрэглүүр нь суралцсан тэмдэглэл (хариулсан асуулт, дараалсан өдөр, тохиргоо)-ийг зөвхөн таны төхөөрөмж дотор хадгалах бөгөөд гадагш илгээдэггүй. Бүртгэл, зар сурталчилгаа байхгүй. Зөвхөн «Feedback を送る» хэсгээс та өөрөө илгээсэн үед 1-д дурдсан мэдээлэл (бичсэн агуулга, хүсвэл үлдээсэн цахим шуудангийн хаяг, хэрэглүүрийн хувилбар, төхөөрөмжийн загвар), мөн 7-д дурдсан нэргүй тоо илгээгдэнэ. Өдөр тутмын сануулга нь төхөөрөмж дотор товлогддог бөгөөд гадны сервер ашигладаггүй.",
      },
      {
        id: "kintore",
        heading: "6. «超やさしい筋トレ» хэрэглүүр",
        body: "Сайтын эзэмшигчийн гаргасан «超やさしい筋トレ» хэрэглүүр нь дасгалын тэмдэглэл (дасгал, жин, давталт, огноо, тохиргоо)-ийг зөвхөн таны төхөөрөмж дотор хадгалах бөгөөд гадагш илгээдэггүй. Бүртгэл, зар сурталчилгаа байхгүй. Хэрэглүүр сайтын эзэмшигч рүү зөвхөн 7-д дурдсан нэргүй тоог илгээнэ. Тэмдэглэлээ файл болгон хадгалах үед хадгалах газрыг та өөрөө сонгоно. Төлбөртэй багцыг Apple-ийн App Store-оор худалдан авах бөгөөд төлбөрийн мэдээллийг сайтын эзэмшигч хүлээн авдаггүй.",
      },
      {
        heading: "7. Хэрэглүүрийн нэргүй тоо",
        body: "«Zaza», «超やさしい筋トレ» хэрэглүүр нь «анх нээсэн», «анхны амжилт (Zaza-д өнөөдрийн 10 асуултыг анх удаа дуусгасан, 超やさしい筋トレ-д анхны сетээ тэмдэглэсэн)», «анх нээснээс хойш 7–13 өдрийн дараа дахин нээсэн» гэсэн 3 зүйлийг тус бүр нэг л удаа сайтын эзэмшигчийн өгөгдлийн сан (Supabase) руу илгээнэ. «Zaza» хэрэглүүр нь «худалдан авах дэлгэцийг анх нээсэн» гэдгийг мөн нэг л удаа илгээнэ. Үүнтэй хамт зөвхөн анх нээсэн 7 хоног, iOS эсвэл Android, хэрэглүүрийн хувилбарыг илгээнэ. Төхөөрөмж эсвэл таныг ялгах ID, нэр, тэмдэглэлийн агуулгыг илгээдэггүй. Хэдэн хүн анхны алхмаа хийснийг мэдэж, хэрэглүүрээ сайжруулахад л ашиглана. Хүлээн авах сервер дээр холболтын бүртгэл (IP хаяг гэх мэт) богино хугацаанд үлдэж болох ч энэ тоотой холбож хадгалдаггүй.",
      },
      {
        heading: "8. Холбоо барих",
        body: "Мэдээллээ засуулах, устгуулах хүсэлт болон асуултаа footer дэх цахим шуудангийн хаяг эсвэл утасны дугаараар илгээнэ үү.",
      },
    ],
  },
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ja";
  const t = CONTENT[locale];
  const appNames = getMessages(locale).apps.items;

  return (
    <SectionShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{t.title}</h1>
        <p className="mt-3 text-xs text-muted">{t.updated}</p>
        <p className="mt-6 text-sm leading-7 text-soft">{t.intro}</p>

        {/* アプリごとのポリシーの場所。専用のページを持つアプリはそこへ、無いアプリはこのページの段へ */}
        <section className="mt-10" aria-labelledby="app-policies">
          <h2 id="app-policies" className="text-lg font-bold text-foreground">
            {t.apps.heading}
          </h2>
          <p className="mt-2 text-sm leading-7 text-soft">{t.apps.body}</p>
          <ul className="mt-3 space-y-1 text-sm leading-7 text-soft">
            {appItems.map((app) => {
              const link = appPrivacyLink(app, locale);
              return (
                <li key={app.slug}>
                  {appNames[app.slug].name}:{" "}
                  <Link
                    href={link.href}
                    className="font-semibold text-foreground underline underline-offset-4"
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.external
                      ? link.href.replace(/^https:\/\//, "").replace(/\/$/, "")
                      : t.apps.onThisPage}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-10 space-y-8">
          {t.sections.map((section) => (
            <section
              key={section.heading}
              id={section.id}
              className={section.id ? "scroll-mt-28" : undefined}
            >
              <h2 className="text-lg font-bold text-foreground">{section.heading}</h2>
              <p className="mt-2 text-sm leading-7 text-soft">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
