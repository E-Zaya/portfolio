import type { AppSlug } from "@/data/apps";
import type { Locale } from "@/lib/i18n";

// 道具の順と色は 3 言語で同じ。絵 (glass.ts) もこの順に描く。
// 最後の段は道具が無く、全部を 1 つに重ねて見せる
export const steps = [
  { tool: "AGENTS.md", color: "#84aaff" },
  { tool: "Claude Code", color: "#f5996c" },
  { tool: "Codex", color: "#52acff" },
  { tool: "Claude · Codex", color: "#c195ff" },
  { tool: "Supabase", color: "#45d8a6" },
  { tool: "GitHub", color: "#afb9ef" },
  { tool: "Vercel", color: "#86cdf9" },
  { tool: "", color: "#7ea1ff" },
] as const;

type StepText = { headline: string; detail: string };
type EachStep<T> = { readonly [K in keyof T]: StepText };
type AfterItem = { title: string; body: string; example?: string };

export type ProcessText = {
  title: string;
  /** steps と同じ数・同じ順 */
  steps: EachStep<typeof steps>;
  ui: {
    region: string;
    /** 狭い画面では skipRest を隠す */
    skip: string;
    skipRest: string;
    play: string;
    stop: string;
    playLabel: string;
    stopLabel: string;
    previous: string;
    next: string;
    videoError: string;
  };
  after: {
    heading: string;
    intro: string;
    /** 順に 動画・守ること・Feedback。アイコンもこの順 */
    items: [AfterItem, AfterItem, AfterItem];
  };
  /** 紹介動画の下に出す一言 */
  films: Record<AppSlug, string>;
};

export const processText: Record<Locale, ProcessText> = {
  ja: {
    title: "作業の流れ",
    steps: [
      {
        headline: "ルールを書き足す",
        detail:
          "開発中に気づいたことを、自分のルールとして書き足す。次の作業は、そこから始まる。",
      },
      {
        headline: "実装",
        detail:
          "調べて、計画を立てて、コードを書く。開発の中心はClaude Code。",
      },
      {
        headline: "レビュー",
        detail:
          "Claude Codeが書いたコードを、Codexの最上位モデルでレビュー。見落としを探す。",
      },
      {
        headline: "紹介動画",
        detail: "Claudeでアプリの紹介動画を作る。画像はCodexで。",
      },
      {
        headline: "データとログイン",
        detail:
          "アカウントが必要なアプリでは、データベースとユーザー認証にSupabaseを使う。",
      },
      {
        headline: "履歴と確認",
        detail:
          "コードの履歴をGitHubで管理。変更は、テストとlintを通してからPRにする。画面は、最大の文字とダークでも確かめる。",
      },
      {
        headline: "Webの公開",
        detail:
          "Web版のデプロイにはVercelを使う。プロジェクトによっては、ここでDBも用意する。",
      },
      {
        headline: "ここまでを一人で",
        detail:
          "自分のアプリは、この流れでつくっています。企画から公開、問い合わせの返事まで、同じ一人がやっています。",
      },
    ],
    ui: {
      region: "作業の流れ。上下キーで移動できます",
      skip: "公開後",
      skipRest: "の仕事",
      play: "再生",
      stop: "停止",
      playLabel: "最初から自動再生",
      stopLabel: "自動再生を停止",
      previous: "前の工程",
      next: "次の工程",
      videoError: "この動画を読み込めませんでした。",
    },
    after: {
      heading: "公開したあとの仕事",
      intro:
        "紹介動画を作り、お客様の声を聞き、プロダクトを直す。繰り返す作業を減らしながら、ひとりでこの流れを続けられる仕組みを作っています。",
      items: [
        {
          title: "紹介動画をつくる",
          body: "このアプリがあると、何が楽になるのか。そこがひと目で伝わる場面を選んで、紹介動画を作ります。",
        },
        {
          title: "セキュリティと保守",
          body: "誰がどのデータに触れられるか。機能を変えたときに、どこまで影響するか。設計の段階で整理し、繰り返すチェックは自動化します。",
          example:
            "たとえば、ふたりの日記なら、ふたり以外には読めないことを、更新のたびに確かめられるように。",
        },
        {
          title: "Feedbackから直す",
          body: "自分で問い合わせに答えていると、作っているときには見えなかった迷いに気づきます。同じ質問が続いたら、画面の言葉や操作の順番を見直します。",
          example:
            "たとえば「招待はどこから？」と聞かれたら、次の人は自分で見つけられるように、最初の画面に招待ボタンを置く。",
        },
      ],
    },
    films: {
      typemon: "ラテン文字で打つと、キリル文字に。",
      futari: "ふたりだけの交換日記。",
      zaza: "JLPT N1・N2 を 1 日 10 問。",
      "sain-baina-uu": "はじめてのモンゴル語。",
      kintore: "効く所が、色でわかる。",
    },
  },
  en: {
    title: "My workflow",
    steps: [
      {
        headline: "Add to the rules",
        detail:
          "Whatever I notice while building goes into my own rules. The next job starts from there.",
      },
      {
        headline: "Build",
        detail:
          "Research, plan, then write the code. Claude Code is at the center of my development.",
      },
      {
        headline: "Review",
        detail:
          "Codex's top model reviews the code Claude Code wrote and looks for anything it missed.",
      },
      {
        headline: "Intro videos",
        detail:
          "I make the intro videos for my apps with Claude, and the images with Codex.",
      },
      {
        headline: "Data and sign-in",
        detail:
          "For apps that need accounts, I use Supabase for the database and user authentication.",
      },
      {
        headline: "History and checks",
        detail:
          "GitHub keeps the code history. A change passes tests and lint before it becomes a PR, and I check the screens at the largest text size and in dark mode.",
      },
      {
        headline: "Web release",
        detail:
          "I deploy the web versions on Vercel. For some projects, I set up the database there too.",
      },
      {
        headline: "All of it, on my own",
        detail:
          "This is how I make my own apps. From the idea to the release and answering questions, it is the same one person.",
      },
    ],
    ui: {
      region: "My workflow. Use the up and down keys to move",
      skip: "After",
      skipRest: " release",
      play: "Play",
      stop: "Stop",
      playLabel: "Play from the start",
      stopLabel: "Stop playing",
      previous: "Previous step",
      next: "Next step",
      videoError: "This video could not be loaded.",
    },
    after: {
      heading: "After the release",
      intro:
        "I make intro videos, listen to the people who use my apps, and fix the product. I keep cutting repeated work so that one person can keep this going.",
      items: [
        {
          title: "Making intro videos",
          body: "What gets easier with this app? I pick the moment that shows it at a glance and build the video around it.",
        },
        {
          title: "Security and upkeep",
          body: "Who can touch which data? How far does a change reach? I sort this out at the design stage and automate the checks that repeat.",
          example:
            "In a diary for two, for example, every update can be checked to confirm that no one else can read it.",
        },
        {
          title: "Fixing things from feedback",
          body: "Answering questions myself shows me where people get stuck, which I could not see while building. When the same question keeps coming, I rework the words on the screen or the order of the steps.",
          example:
            "If someone asks “Where do I send an invite?”, I put an invite button on the first screen so the next person finds it on their own.",
        },
      ],
    },
    films: {
      typemon: "Type in Latin letters, get Cyrillic.",
      futari: "A shared diary for two.",
      zaza: "JLPT N1 and N2, 10 questions a day.",
      "sain-baina-uu": "Mongolian for beginners.",
      kintore: "Colors show which muscles work.",
    },
  },
  mn: {
    title: "Ажлын урсгал",
    steps: [
      {
        headline: "Дүрмээ нэмж бичих",
        detail:
          "Хөгжүүлэх явцдаа анзаарсан зүйлээ өөрийн дүрэмд нэмж бичдэг. Дараагийн ажил тэндээс эхэлнэ.",
      },
      {
        headline: "Хөгжүүлэлт",
        detail:
          "Судалж, төлөвлөж, код бичнэ. Хөгжүүлэлтийн гол хэрэгсэл нь Claude Code.",
      },
      {
        headline: "Код шалгах",
        detail:
          "Claude Code-ийн бичсэн кодыг Codex-ийн хамгийн хүчирхэг загвараар шалгуулж, орхигдсон алдааг хайдаг.",
      },
      {
        headline: "Танилцуулах видео",
        detail:
          "Хэрэглүүрийн танилцуулах видеог Claude-аар, зургийг Codex-оор бүтээдэг.",
      },
      {
        headline: "Өгөгдөл ба нэвтрэлт",
        detail:
          "Бүртгэл шаардлагатай хэрэглүүрт өгөгдлийн сан, хэрэглэгчийн нэвтрэлтэд Supabase ашигладаг.",
      },
      {
        headline: "Түүх ба шалгалт",
        detail:
          "Кодын түүхийг GitHub дээр хадгалдаг. Өөрчлөлтийг test, lint-ээр шалгасны дараа PR болгодог. Дэлгэцийг хамгийн том үсэг, бараан горимд ч шалгадаг.",
      },
      {
        headline: "Вэбэд нийтлэх",
        detail:
          "Вэб хувилбарыг Vercel дээр нийтэлдэг. Зарим төслийн өгөгдлийн санг ч тэнд бэлддэг.",
      },
      {
        headline: "Бүгдийг ганцаараа",
        detail:
          "Өөрийн хэрэглүүрүүдийг ингэж бүтээдэг. Санаанаас нийтлэх хүртэл, асуултад хариулах хүртэл бүгдийг нэг хүн хийдэг.",
      },
    ],
    ui: {
      region: "Ажлын урсгал. Дээш, доош товчоор шилжинэ",
      skip: "Дараах",
      skipRest: " ажил",
      play: "Тоглуулах",
      stop: "Зогсоох",
      playLabel: "Эхнээс нь тоглуулах",
      stopLabel: "Тоглуулахыг зогсоох",
      previous: "Өмнөх алхам",
      next: "Дараагийн алхам",
      videoError: "Видеог ачаалж чадсангүй.",
    },
    after: {
      heading: "Нийтэлсний дараах ажил",
      intro:
        "Танилцуулах видео хийж, хэрэглэгчийн санааг сонсож, бүтээгдэхүүнээ засдаг. Давтагддаг ажлыг багасгаж, ганцаараа үргэлжлүүлж чадах тогтолцоо бүрдүүлж байна.",
      items: [
        {
          title: "Танилцуулах видео хийх",
          body: "Энэ хэрэглүүр юуг хялбар болгох вэ? Үүнийг нэг харцаар ойлгуулах агшныг сонгож видео хийдэг.",
        },
        {
          title: "Аюулгүй байдал ба засвар үйлчилгээ",
          body: "Хэн ямар өгөгдөлд хандаж чадах вэ? Өөрчлөлт хаана хүртэл нөлөөлөх вэ? Үүнийг төлөвлөх шатандаа цэгцэлж, давтагддаг шалгалтыг автоматжуулдаг.",
          example:
            "Жишээ нь, хосын тэмдэглэлийг өөр хэн ч уншиж чадахгүйг шинэчлэл бүрт шалгах боломжтой болгодог.",
        },
        {
          title: "Санал хүсэлтээр засах",
          body: "Асуултад өөрөө хариулахад, бүтээж байхдаа анзаараагүй ойлгомжгүй зүйлс харагддаг. Нэг асуулт давтагдвал дэлгэцийн үг, үйлдлийн дарааллыг эргэж хардаг.",
          example:
            "Жишээ нь, «Урилгыг хаанаас илгээх вэ?» гэж асуувал дараагийн хүн өөрөө олохоор эхний дэлгэцэд урилгын товч тавьдаг.",
        },
      ],
    },
    films: {
      typemon: "Латинаар бичихэд кирилл болно.",
      futari: "Хосын хоёулхнаа хөтлөх тэмдэглэл.",
      zaza: "JLPT N1, N2. Өдөрт 10 асуулт.",
      "sain-baina-uu": "Анхан шатны монгол хэл.",
      kintore: "Ажиллаж буй булчинг өнгөөр харуулна.",
    },
  },
};
