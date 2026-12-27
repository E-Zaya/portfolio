// 動画を差し替えるときは、まずこの配列を編集します。
// public/videos/typemon.mp4 は /videos/typemon.mp4 と記入。
export type Film = {
  title: string;
  src: string;
  poster?: string;
  captions?: string;
  description?: string;
};
// 5 アプリの縦の紹介動画 (SNS・広告用に作ったもの)。声は無く、説明は画面の文字。
export const films: Film[] = [
  {
    title: "TypeMon",
    src: "/videos/typemon.mp4",
    poster: "/videos/typemon.webp",
    description: "ラテン文字で打つと、キリル文字に。",
  },
  {
    title: "Futari",
    src: "/videos/futari.mp4",
    poster: "/videos/futari.webp",
    description: "ふたりだけの交換日記。",
  },
  {
    title: "Zaza",
    src: "/videos/zaza.mp4",
    poster: "/videos/zaza.webp",
    description: "JLPT N1・N2 を 1 日 10 問。",
  },
  {
    title: "サインバイノー",
    src: "/videos/sain-baina-uu.mp4",
    poster: "/videos/sain-baina-uu.webp",
    description: "はじめてのモンゴル語。",
  },
  {
    title: "超やさしい筋トレ",
    src: "/videos/kintore.mp4",
    poster: "/videos/kintore.webp",
    description: "効く所が、色でわかる。",
  },
];

export const steps = [
  {
    tool: "AGENTS.md",
    headline: "ルールを書き足す",
    detail:
      "開発中に気づいたことを、自分のルールとして書き足す。次の作業は、そこから始まる。",
    color: "#84aaff",
  },
  {
    tool: "Claude Code",
    headline: "実装",
    detail: "調べて、計画を立てて、コードを書く。開発の中心はClaude Code。",
    color: "#f5996c",
  },
  {
    tool: "Codex",
    headline: "レビュー",
    detail:
      "Claude Codeが書いたコードを、Codexの最上位モデルでレビュー。見落としを探す。",
    color: "#52acff",
  },
  {
    tool: "Claude · Codex",
    headline: "紹介動画",
    detail:
      "Claudeでアプリの紹介動画を作る。画像はCodexで。",
    color: "#c195ff",
  },
  {
    tool: "Supabase",
    headline: "データとログイン",
    detail:
      "アカウントが必要なアプリでは、データベースとユーザー認証にSupabaseを使う。",
    color: "#45d8a6",
  },
  {
    tool: "GitHub",
    headline: "履歴と確認",
    detail:
      "コードの履歴をGitHubで管理。変更は、テストとlintを通してからPRにする。画面は、最大の文字とダークでも確かめる。",
    color: "#afb9ef",
  },
  {
    tool: "Vercel",
    headline: "Webの公開",
    detail:
      "Web版のデプロイにはVercelを使う。プロジェクトによっては、ここでDBも用意する。",
    color: "#86cdf9",
  },
  {
    tool: "",
    headline: "ここまでを一人で",
    detail:
      "自分のアプリは、この流れでつくっています。企画から公開、問い合わせの返事まで、同じ一人がやっています。",
    color: "#7ea1ff",
  },
];
export const after = {
  heading: ["公開したあとの仕事"],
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
};
