import type { HeroVisualContent, Messages } from "./types";

export const ja = {
  // 中身
  meta: {
    title: "Zaya — 個人開発者・アプリとWebの開発",
    description:
      "モンゴル出身の個人開発者、Zayaです。日本で10年暮らし、現在はウランバートルを拠点に、iPhoneアプリやWebサービスを開発しています。個人開発のアプリ、開発実績、制作の裏側をご紹介します。",
    pages: {
      about: {
        title: "私について",
        description:
          "モンゴル出身、日本で10年暮らした個人開発者 Zaya の自己紹介です。アプリを企画から公開、その後の運用までひとりでつくる流れも紹介します。",
      },
      projects: {
        title: "開発実績 — アプリと実案件",
        description:
          "自分でつくって公開しているアプリと、企業の仕事で動いているシステムやサイト。使った技術とあわせて紹介します。",
      },
      services: {
        title: "仕事のご相談",
        description:
          "自分のアプリを開発・運営しながら、企業や個人のプロダクト開発にも携わっています。iPhone アプリ、Web アプリ、Web サイト。日本語・モンゴル語・英語対応。",
      },
      contact: {
        title: "お問い合わせ",
        description:
          "開発のご相談、業務委託、採用のお話、アプリについてのご質問など、お気軽にご連絡ください。日本語・モンゴル語・英語で対応しています。",
      },
      privacy: {
        title: "プライバシーポリシー",
        description:
          "当サイトにおける個人情報の取り扱い(お問い合わせフォーム・アクセス解析)について説明します。",
      },
      feedback: {
        title: "Feedback を送る",
        description:
          "気づいたこと・困ったこと・ほしい機能を送れる窓です。",
      },
      blog: {
        title: "ブログ — 開発の記録",
        description:
          "アプリ開発、プロダクトづくり、多言語対応についての記事。つくる過程と学びを書いています。",
      },
    },
  },
  header: {
    subtitle: "AI-Native Product Engineer",
    logoAria: "トップページへ移動",
    menuAria: "メニューを開く",
  },
  nav: [
    { label: "仕事のご相談", href: "/services" },
    { label: "開発実績", href: "/projects" },
    { label: "ブログ", href: "/blog" },
    { label: "私について", href: "/about" },
    { label: "連絡先", href: "/contact" },
  ],
  hero: {
    eyebrow: "/ 選ばれる / 楽になる /",
    title: "日々の暮らしに、\n",
    highlight: "小さな発明を。",
    description:
      "はじめまして、Zayaです。\n日本で10年暮らした、モンゴル出身の個人開発者です。\n今はウランバートルで、アプリとWebの開発をしています。",
    badges: ["Custom Design", "Fast Delivery", "Practical Features"],
    primaryCta: "アプリを見る",
    secondaryCta: "私について",
    meta: {
      status: "案件受付中",
      focus: "Websites & Apps",
      location: "Ulaanbaatar",
    },
    techLine: "無料相談受付中 ・ 最短1週間〜 ・ JP / MN対応",
    visualHint: "全部つくれます",
    showcase: {
      liveBadge: "実際に動いています",
      open: "実物を見る",
      laptopLabel: "「選ばれる」の実例",
      laptopCaption: "海外のお客様が自分の言葉で読み、その場で申し込む旅行サイト",
      phoneLabel: "「楽になる」の実例",
      phoneCaption: "仕事の記録が3秒で終わるアプリ。ストアで配信中",
      phoneTimerLabel: "本日の稼働",
      phoneRows: [
        { name: "設計", value: "3.2h" },
        { name: "開発", value: "4.5h" },
      ],
      handNote: "さわってみて！",
      phoneToast: "打刻を記録しました",
    },
    features: [
      {
        title: "Custom Design",
        description: "テンプレートではなく、事業ごとにゼロから設計・デザイン",
      },
      {
        title: "Fast Delivery",
        description: "受注から納品までスピーディーに対応",
      },
      {
        title: "Practical Features",
        description: "ログイン・管理画面・小規模データベースにも対応",
      },
    ],
    visual: {
      label: "Service Preview",
      title: "作れるものが伝わる設計",
      items: ["Landing Page", "Admin Login", "Database", "JP / MN / EN"],
      captions: [
        "集客のためのLP",
        "ログイン付き管理画面",
        "小規模データベースUI",
        "多言語対応サイト",
      ],
    },
  },
  baDemo: {
    eyebrow: "Before / After",
    title: "いまの毎日と、これからの毎日。",
    description:
      "左が、よくある毎日。右が、仕組みを入れたあとの毎日。真ん中の仕切りを動かすと、同じ悩みがどう変わるか、その場で見比べられます。",
    now: "今",
    future: "これから",
    hint: "引っぱってみて",
  },

  homeOverview: {
    servicesEyebrow: "SERVICES",
    servicesTitle: "選ばれるサイトと、手間を減らす仕組み。",
    servicesDescription:
      "1ページのWebサイトから、多言語の予約サイト、業務システムまで。必要な規模を明確な価格と期間で提案します。",
    servicesLink: "サービスと料金を見る",
    projectsEyebrow: "CLIENT WORK",
    projectsTitle: "実際の仕事で動いているもの。",
    projectsDescription:
      "App Store・Google Playで配信中のアプリ、モンゴルのOdoo公式パートナーのコーポレートサイト、多言語の旅行サイトをご覧ください。",
    projectsLink: "開発実績を見る",
    contactEyebrow: "START A PROJECT",
    contactTitle: "一緒に、何かつくりませんか。",
    contactDescription:
      "自分のアプリを開発・運営しながら、企業や個人のプロダクト開発にも携わっています。ご依頼、業務委託、採用について、お気軽にご連絡ください。",
    contactLink: "お問い合わせページへ",
    messengerLink: "Messengerで無料相談",
  },

  skills: {
    eyebrow: "Tech Stack",
    title: "普段つかっている道具",
  },
  about: {
    eyebrow: "私について",
    title: "はじめまして、Zayaです。",
    // 経歴の説明ではなく「手紙」。読んだ人の心の距離を縮めるためのセクション。
    paragraphs: [
      "日本で10年暮らして、本気で「つくる人」になりたくて、モンゴルに帰ってきました。",
      "いま手伝っているのは、お店や事業を営む人たちです。予約の電話に追われる毎日や、いいものを作っているのに伝わらないもどかしさ——そういう「困った」を、Webやアプリのかたちでほどいていくのが私の仕事です。",
      "派手なことは言えません。でも、あなたの話をちゃんと聞いて、一緒に考えて、完成のその先まで並走することは約束できます。日本語でも、モンゴル語でも、英語でも。",
    ],
    signature: "— ウランバートルの作業机から　Zaya",
    strengthsEyebrow: "強み",
    strengthsTitle: "私が提供できること",
    strengths: [
      {
        title: "多言語に対応したWeb制作",
        description:
          "日本語・モンゴル語・英語に対応し、言語や文化の違いをふまえたWebサイト制作ができます。日本向け・モンゴル向け、どちらの発信にも対応できます。",
      },
      {
        title: "伝わりやすいUI設計",
        description:
          "Next.js と React を中心に、見た目の美しさだけでなく、情報の伝わりやすさ・使いやすさを意識したWebサイトを制作します。",
      },
      {
        title: "丁寧なコミュニケーション",
        description:
          "目的や予算、必要な機能を一緒に整理しながら、無駄のない形で制作を進めます。初めてWebサイトを作る方にも、わかりやすく丁寧に対応します。",
      },
    ],
    zaza: {
      name: "Zaza",
      role: "応援係(相棒)",
      description:
        "このサイトのあちこちからひょっこり覗いている犬。仕事は、あなたの背中をそっと押すこと。私がサボっていると鳴きます。",
    },

  },
  // 自分のアプリ (data/apps.ts)。tagline は App Store のサブタイトルに合わせる
  apps: {
    title: "自分で考えて、つくったアプリ。",
    description:
      "企画、デザイン、実装、App Store への公開まで、一人でやっています。",
    statusReleased: "App Store で公開中",
    statusComing: "まもなく公開",
    detailLink: "くわしく見る",
    storeLink: "App Store で見る",
    webLink: "Web 版をひらく",
    comingNote: "まもなく App Store で公開します",
    shotsLabel: (name: string) => `${name} の画面`,
    metaTitle: (name: string, kind: string) => `${name}：${kind}`,
    factLabels: {
      platform: "対応",
      price: "価格",
      languages: "言語",
    },
    platform: "iPhone",
    priceLabels: {
      free: "無料",
      freemium: "無料、アプリ内課金あり",
    },
    languageNames: { ja: "日本語", en: "英語", mn: "モンゴル語" },
    listSeparator: "、",
    supportLink: "サポートに連絡する",
    othersTitle: "ほかのアプリ",
    videoLabel: (name: string) => `${name} の紹介動画`,
    qrCaption: "iPhone のカメラで読み取ると、App Store がひらきます。",
    qrAlt: (name: string) => `${name} の App Store のページをひらく QR コード`,
    chaptersLabel: (name: string) => `${name} でできること`,
    faqTitle: "よくある質問",
    ctaTitle: (name: string) => `${name} を iPhone に`,
    makerTitle: "つくった人より",
    items: {
      typemon: {
        name: "TypeMon",
        kind: "モンゴル語のキーボード",
        tagline: "ラテン文字で打てば、キリル文字に",
        summary:
          "ラテン文字で打ったモンゴル語を、そのままキリル文字にする iPhone のキーボードです。「sain baina uu」と打てば「Сайн байна уу」。迷う語は、候補から選ぶだけです。",
        scope:
          "企画、UI 設計、変換の仕組み、iPhone のキーボード、App Store への公開まで一人で担当。",
        focus:
          "ラテン文字入力に慣れているモンゴル語ユーザーが、より早く自然にキリル文字の文章を作れるように、シンプルで実用的なUIを意識しました。",
        behind:
          "深夜、変換テーブルと1文字ずつにらめっこ。母語のことだから、妥協できませんでした。",
        story: {
          promise: ["ラテン文字で打つ。", "キリル文字になる。"],
          chapters: [
            {
              title: "いつもの打ち方で、そのまま",
              body: "「sain baina uu」と打てば「Сайн байна уу」。打ったそばから、キリル文字に変わります。",
              screen: 1,
            },
            {
              title: "迷う語は、候補から選ぶ",
              body: "どちらの字か迷う語は、上に出る候補をタップするだけ。よく使う語ほど先に出ます。",
              screen: 3,
            },
            {
              title: "好きな色に、着せかえ",
              body: "色のテーマから、好きなキーボードを選べます。",
              screen: 2,
            },
          ],
          faq: [
            { question: "無料ですか？", answer: "無料です。広告もありません。" },
            {
              question: "打った文は、どこかに送られますか？",
              answer:
                "送られません。キーボードは通信せず、打った文は iPhone の外に出ません。打つだけなら「フルアクセス」も要りません。",
            },
            {
              question: "どの iPhone で使えますか？",
              answer: "iOS 17 以上の iPhone で使えます。",
            },
            {
              question: "使い始めるには？",
              answer:
                "アプリを開き、案内のとおり「設定」で TypeMon をオンにします。あとは地球儀のキーで TypeMon に切り替えるだけです。",
            },
          ],
        },
      },
      futari: {
        name: "Futari",
        kind: "カップルの日記と記念日",
        tagline: "付き合って何日？ふたりの交換日記",
        summary:
          "付き合って何日目かがひと目でわかり、日記、行きたい場所、記念日、写真を、ふたりだけで残せるアプリです。ふたり以外には見えません。",
        scope:
          "企画、UI 設計、SwiftUI での iPhone アプリとウィジェット、Supabase の認証とデータベースまで一人で担当。",
        focus:
          "大切な記録を扱うアプリなので、見た目のかわいさだけでなく、ふたり以外に見えないデータ分離と、スマホで毎日触りたくなる軽さを重視しました。",
        behind:
          "「記録する」より「帰ってきたくなる場所」にしたくて、細かい余白や言葉を何度も見直しました。",
      },
      zaza: {
        name: "Zaza",
        kind: "JLPT N1・N2 の総合対策",
        tagline: "毎日10問、読解・聴解・漢字・文法",
        summary:
          "JLPT N1・N2 を、毎日10問で進める学習アプリです。読解、聴解、漢字、文法を、答えるたびに解説つきで。まちがえた問題は、ちょうどいいころにもう一度出ます。",
        scope:
          "学習体験の設計、出題と復習の仕組み、音声、Flutter での実装まで一人で担当。",
        focus:
          "勉強アプリは続くことが一番大事なので、今日の10問、苦手の復習、解説までを短い導線で使えるようにしました。",
        behind:
          "問題数が増えるほどUXが重くなりがちなので、毎日開いても疲れない密度に調整しました。",
      },
      "sain-baina-uu": {
        name: "サインバイノー",
        kind: "モンゴル語入門",
        tagline: "キリル文字から単語・会話まで",
        summary:
          "はじめてのモンゴル語を、日本語で学べるアプリです。子ラクダのボトゴと草原を旅しながら、キリル文字から単語、会話まで一歩ずつ進みます。",
        scope:
          "企画、教材づくり、UI 設計、Flutter での実装まで一人で担当。",
        focus:
          "キリル文字が初めての人でも続けられるように、読みをカナで添え、学ぶほどボトゴの草原がにぎやかになる仕掛けを入れました。",
      },
      kintore: {
        name: "超やさしい筋トレ",
        kind: "筋トレの記録",
        tagline: "筋トレ記録とフォームのお手本",
        summary:
          "はじめての人でも迷わない、筋トレの記録アプリです。種目を選ぶと前回の重さと回数が入っているので、あとは記録を押すだけ。フォームは、マヌルネコのしろまるが動いて見せます。",
        scope:
          "企画、UI 設計、しろまるの動くお手本、SwiftUI での実装まで一人で担当。",
        focus:
          "はじめての人が迷わないことを一番に考えました。開くといつもの種目が並び、前回の記録を見ながら 1 セットずつ残せます。",
      },
    },
  },
  projects: {
    eyebrow: "",
    titleA: "",
    titleB: "開発実績",
    description:
      "設計・デザイン・実装まで一人で担当。使いやすさと見た目の両方にこだわってつくっています。",
    featuredEyebrow: "",
    featuredTitle: "主要プロジェクト",
    otherEyebrow: "その他のプロジェクト",
    otherTitle: "その他の実績",
    featuredBadge: "ピックアップ",
    kindLabels: {
      client: "実案件",
      product: "自社プロダクト",
      sample: "制作例",
    },
    laneLabels: {
      website: "Webサイト",
      app: "アプリ・システム",
    },
    liveLabel: "公開中",
    openLive: "実物を見る",
    detailHint: "詳しく見る",
    liveDemo: "デモを見る",
    viewCode: "コードを見る",
    caseStudy: "Case-Studyを読む",
    scopeLabel: "担当範囲",
    focusLabel: "こだわり",
    behindLabel: "制作の裏側",
    wipTitle: "制作中のプロジェクト",
    wipStatus: "開発中",
    status: {
      Completed: "完了",
      "In Progress": "開発中",
    },
    items: {
      "odootech-time": {
        title: "OdooTech Time",
        description:
          "GPSジオフェンス、端末バインディング、監査ログで不正打刻を防ぐ、企業向け勤怠管理モバイルアプリ。",
        tags: ["実運用中のモバイルアプリ", "GPSジオフェンス打刻", "iOS / Android配信"],
        client: "OdooTech",
        summary:
          "Flutter製モバイルアプリとOdoo 17カスタムバックエンドで構成した勤怠管理プロダクト。出退勤、勤務エリア判定、休暇申請、給与明細、業務報告、チーム機能、通知までを扱い、iOS / Androidの両方で配信しています。",
        scope:
          "Flutterアプリ、Riverpod状態管理、Odoo JSON-RPC連携、Odoo 17カスタムモジュール、ジオフェンス、端末バインディング、監査ログ、ストア配信対応まで担当。",
        focus:
          "「正しい場所に、正しい端末で、正しい意図で打刻する」ことを保証する設計。GPS、端末ID、勤務スケジュール、サーバー側の意図検証を重ね、不正打刻と打刻事故を防ぎました。",
        behind:
          "ストア審査で.mnドメインのDNS解決が不安定になった問題は、自作DNS-over-HTTPSクライアントとTLS/SNI制御で乗り越えました。",
      },
      "overland-beyond": {
        title: "Overland Beyond",
        description:
          "モンゴルの旅を、写真と多言語の導線でその場の申込までつなげる旅行サイト。",
        tags: ["多言語で申し込める", "旅の魅力が伝わる", "既存サイトをNext.js化"],
        client: "Overland Beyond",
        summary:
          "Odooで運用されていたサイトの構成を読み解き、Next.jsへ移植。ツアー紹介、申込導線、静的ページ、遠征詳細ページを、読みやすさと保守性を意識して再構成しました。",
        scope:
          "既存Odooサイトの解析、コンテンツ変換、Next.js実装、ページ構成、デプロイ対応まで担当。",
        focus:
          "海外の旅行者が迷わず内容を理解し、そのまま申込へ進める情報設計。写真の迫力を残しながら、ページ表示と更新のしやすさを整えました。",
        behind:
          "Odooのテンプレート構造をほどきながら、元のサイトの熱量をNext.jsでも崩さないように移植しました。",
      },
      "odootech-website": {
        title: "OdooTech 公式サイト",
        description:
          "10年の導入実績とeBarimt・銀行連携の強みを、一目で伝えるコーポレートサイト。",
        tags: ["企業の信頼が伝わる顔", "静的書き出しで一瞬表示", "導入から連携まで一望"],
        client: "OdooTech LLC",
        summary:
          "モンゴルでOdoo ERPを10年以上展開するOdooTech LLCの公式サイトを、Next.jsでゼロから構築。200+の導入実績、eBarimt・5銀行・決済とのインテグレーションといった強みを、経営者が迷わず読み進められる1本のストーリーに整理しました。",
        scope:
          "情報設計、独自デザインシステムの構築、Next.js実装、完全静的書き出し、デプロイまで担当。",
        focus:
          "ERPという難しい商材を、検索してきた経営者が数秒で「ここは任せられる」と感じられる構成に。数字(200+導入・10年)と実際の連携先を前面に出し、信頼を積み上げる情報設計にしました。",
        behind:
          "エンタープライズらしさを出すため設計思想から独自のデザインシステムを組み、フォントのサブセット化と完全静的書き出しで、どの回線でも一瞬で開く速さに仕上げました。",
      },
      futari: {
        title: "Futari",
        description:
          "日記、写真、願いごと、記念日を、ふたりだけの空間で育てていくプライベートWebアプリ。",
        tags: ["ふたり専用の空間", "写真と思い出を整理", "招待リンクで参加"],
        summary:
          "カップル向けのマルチテナントWebアプリ。登録、パートナー招待、日記、やりたいことリスト、思い出カレンダー、ギャラリー、PWA対応まで、実際に長く使える体験として設計しました。Supabase未設定時にはローカルデモモードで動くようにしています。",
        scope:
          "企画、UI設計、フロントエンド、Supabase Auth / DB / Storage、RLS、PWA、デモモードまで担当。",
        focus:
          "大切な記録を扱うアプリなので、見た目のかわいさだけでなく、ふたり以外に見えないデータ分離と、スマホで毎日触りたくなる軽さを重視しました。",
        behind:
          "「記録する」より「帰ってきたくなる場所」にしたくて、細かい余白や言葉を何度も見直しました。",
      },
      "zaza-lab": {
        title: "Zaza Lab",
        description:
          "JLPT N1・N2の漢字、語彙、読解、リスニングを、苦手だけ復習しながら進める学習アプリ。",
        tags: ["苦手だけ復習", "PWAで学習を継続", "音声つき問題"],
        summary:
          "日本語学習者向けのPWA。N1/N2の漢字・四字熟語・オノマトペ・文法・読解・リスニングを、クイズ、辞書、進捗、復習、実績解除まで一つのアプリにまとめました。学習データと音声をローカルで扱い、途中再開やバックアップにも対応しています。",
        scope:
          "学習体験の設計、クイズロジック、辞書、進捗保存、PWA、音声データ連携、UI実装まで担当。",
        focus:
          "勉強アプリは続くことが一番大事なので、今日の一問、苦手復習、達成感の出る演出を短い導線で使えるようにしました。",
        behind:
          "問題数が増えるほどUXが重くなりがちなので、毎日開いても疲れない密度に調整しました。",
      },

      "soul-skin-brand-lookbook": {
        title: "Soul Skin Brand Lookbook",
        description:
          "商品を並べる前に、世界観へ引き込む。見た人がSNSと問い合わせに自然と流れるブランドサイト。",
        tags: ["世界観で魅せる", "SNS・問い合わせへ導線"],
        summary:
          "商品販売ではなく、Instagramや問い合わせにつなげる導線を意識して、ビジュアル・ブランドイメージ・連絡先への流れを整理しました。",
        scope:
          "デザイン・フロントエンド実装・コンテンツ構成・デプロイまで一人で担当。",
        focus:
          "ブランドの空気感をビジュアルで伝えることと、SNS・問い合わせへの自然な導線設計。",
        behind:
          "写真の余白を1枚ずつ調整して、「ブランドの空気」が崩れない画角を探し続けました。",
        caseStudy: "soul-skin-project",
      },
      "type-mon": {
        title: "TypeMon",
        description:
          "ラテン文字で打てば、そのままキリル文字の文章に。モンゴル語の入力を速くする無料ツール。",
        tags: ["打つだけで変換", "無料で使える"],
        summary:
          "Next.js と TypeScript で制作。ラテン文字からキリル文字への変換、履歴保存、URLからのテキスト読み込み、ダークモード、Gemini API を使った文章補正機能、Upstash Redis による利用回数制限を実装しました。",
        scope:
          "企画・UI設計・フロントエンド実装・API連携・レート制限・デプロイまで一人で担当。",
        focus:
          "ラテン文字入力に慣れているモンゴル語ユーザーが、より早く自然にキリル文字の文章を作れるように、シンプルで実用的なUIを意識しました。",
        behind:
          "深夜、変換テーブルと1文字ずつにらめっこ。母語のことだから、妥協できませんでした。",
        caseStudy: "type-mon-case-study",
      },
      "sui-salon": {
        title: "Sui Salon LP",
        description:
          "雰囲気が伝わって、そのまま予約に進める1ページ。スマホでの見やすさを最優先に設計。",
        tags: ["雰囲気→予約が1ページ", "スマホ最適"],
        summary:
          "個人経営のサロンを想定し、Next.js と Tailwind CSS でゼロから設計したシングルページサイトです。料金30,000〜40,000円帯の案件で実際にお渡しする想定の構成・分量で作成しています。Framer Motion で読み込み時のアニメーションを軽く付け、店舗の雰囲気・メニュー・アクセス・予約導線までを1ページに整理しました。",
        scope:
          "構成・デザイン・フロントエンド実装・レスポンシブ対応まで一人で担当。",
        focus:
          "「見て、雰囲気が伝わって、すぐ予約に行ける」という流れを意識。スマホで見たときの読みやすさとCTAの押しやすさを最優先に設計しました。",
        behind:
          "予約ボタンを押す瞬間の指の位置まで想像して、親指の届く場所に置き直しました。",
      },
    },

    wip: {
      items: {
        lookbook: {
          title: "Lookbookサイト",
          description:
            "アパレルブランドの世界観をビジュアルで伝えるLookbookサイト。",
        },
        portfolio: {
          title: "ポートフォリオ改善",
          description:
            "このサイト自体をデザイン・UX・パフォーマンス面からブラッシュアップ中。",
        },
        "local-business": {
          title: "店舗向けWebサイト",
          description:
            "個人店・地域のお店向けのシンプルで使いやすいWebサイト。",
        },
      },
    },
  },

  blog: {
    filterLabel: "タグで絞り込み",
    browseTitle: "記事一覧",
    backToAllPosts: "すべての記事へ戻る",
    breadcrumbHome: "ホーム",
    breadcrumbBlog: "ブログ",
    breadcrumbAria: "パンくず",
    toc: "目次",
    tocItemAria: "見出しへ移動",
    related: "関連記事",
    recommended: "おすすめ記事",
    pinnedBadge: "おすすめ",
    readMore: "続きを読む",
    allTags: "すべて",
    noPostsTitle: "記事が見つかりません。",
    noPostsDescription: "別のタグを試してください。",
    copyCode: "コピー",
    copiedCode: "コピー済み",
    copyCodeAria: "コードをコピー",
    untitled: "無題の記事",
    uncategorized: "未分類",
    noSummary: "要約は後で追加します。",
    noDate: "日付未設定",
    minRead: (minutes: number) => `${minutes}分で読めます`,
    notFoundTitle: "記事が見つかりません | Zaya-dev",
    categoryLabels: {
      cloud: "クラウド",
      frontend: "フロントエンド",
      engineering: "エンジニアリング",
      diary: "",
    },
  },

  // サービスページのテキスト — 「選ばれる × 楽になる」2本柱・ビフォー→アフター形式・技術語ゼロ
  services: {
    work: {
      title: "一緒に、何かつくりませんか。",
      description:
        "自分のアプリを開発・運営しながら、企業や個人のプロダクト開発にも携わっています。企画から公開、その後の運用まで、ひとりで通して担当します。",
      itemsTitle: "お手伝いできること",
      items: [
        {
          title: "iPhone アプリの開発",
          text: "Swift / SwiftUI と Flutter。App Store の審査、課金、公開後の更新まで。",
        },
        {
          title: "Web アプリ・業務の仕組み",
          text: "Next.js と Supabase。勤怠、予約、管理画面など、毎日使う道具をつくります。",
        },
        {
          title: "Web サイト",
          text: "会社やサービスの顔になるサイト。多言語にも対応します。",
        },
        {
          title: "日本語・モンゴル語・英語",
          text: "3 つの言語で、やり取りも画面の文も対応できます。",
        },
        {
          title: "業務委託・採用のご相談",
          text: "チームに入っての開発も歓迎です。まずは気軽にご連絡ください。",
        },
      ],
      cta: "相談する",
      casesLink: "開発実績を見る",
    },
    title: "何ができるか、より。\n何が楽になるか。",
    intro: [
      "私が売っているのは、WebサイトやアプリというIT用語ではありません。「選ばれるお店の顔」と、「手間が消える仕組み」です。",
      "むずかしい話はしません。あなたのお店で何が変わるかだけ、見てください。",
    ],
    ctaLabel: "無料相談",
    labels: {
      before: "今",
      after: "これから",
      forms: "こんな形でつくります",
      proofs: "実物を見る",
      price: "目安",
    },
    pillars: [
      {
        name: "選ばれる",
        tagline: "お店の顔をつくる",
        lead: "検索したお客様は、3秒で「ちゃんとしてるお店か」を判断しています。",
        beforeAfter: [
          {
            before: "お店の顔が、SNSのプロフィールだけ",
            after: "検索した人が「ここ、ちゃんとしてる」と感じる顔がある",
          },
          {
            before: "雰囲気が伝わらず、価格で比べられる",
            after: "世界観が伝わって、雰囲気で選ばれる",
          },
          {
            before: "外国人のお客様に、魅力を伝えられない",
            after: "お客様が、自分の言葉で読める",
          },
          {
            before: "営業時間・場所・メニューを毎回聞かれる",
            after: "聞かれる前に、答えてある",
          },
        ],
        forms: ["お店の紹介サイト", "1ページの案内", "ブランドの世界観サイト", "外国語版"],
        proofs: [
          {
            name: "Overland Beyond",
            description: "海外のお客様が自分の言葉で読んで、その場で申し込む旅行サイト",
            href: "https://overlandbeyond.com",
          },
          {
            name: "Soul Skin",
            description: "世界観で見せるブランドサイト",
            href: "https://soul-skin-website.vercel.app/",
          },
          {
            name: "Sui Salon",
            description: "1ページで雰囲気から予約までつながるサロン案内",
            href: "https://sui-salon.vercel.app/",
          },
        ],
        price: "¥30,000〜88,000",
        timeline: "1〜4週間",
      },
      {
        name: "楽になる",
        tagline: "毎日の手間を、仕組みに任せる",
        lead: "1日30分の「面倒」は、1年で約180時間。それ、仕組みに任せられます。",
        beforeAfter: [
          {
            before: "電話が鳴るたび、作業が止まる",
            after: "予約は、寝ている間にたまっていく",
          },
          {
            before: "顧客情報がノートとLINEとExcelに散らばる",
            after: "1か所に、勝手にたまっていく",
          },
          {
            before: "月末の集計に半日つぶれる",
            after: "開いたら、もう終わっている",
          },
          {
            before: "同じ質問に、何度も答えている",
            after: "お客様が、自分で確認できる",
          },
        ],
        forms: ["予約・申込の受付", "顧客リスト", "記録・集計", "お店のスマホアプリ"],
        proofs: [
          {
            name: "タイムアプリ",
            description: "仕事の記録が3秒で終わる。App Store / Google Playで配信中",
          },
          {
            name: "Overland Beyondの申込フォーム",
            description: "4つの質問に答えるだけで、申込が完了する",
            href: "https://overlandbeyond.com/apply",
          },
        ],
        price: "¥130,000〜(内容によります)",
        timeline: "3週間〜",
      },
    ],
    packages: {
      eyebrow: "サービスパッケージ",
      title: "規模も、金額も、期間も、最初からはっきり。",
      description:
        "下記は目安の金額です。ページ数・言語数・必要な機能によって変わるので、最終的なお見積もりは無料相談のあとにお出しします。",
      recommendedLabel: "おすすめ",
      items: [
        {
          name: "Launch Website",
          description:
            "サービス内容・場所・料金・連絡先を、1ページでわかりやすく伝えるお店向けのサイト。",
          price: "¥30,000〜88,000",
          timeline: "1〜2週間",
          features: [
            "1ページ / 1言語",
            "オリジナルデザイン + スマホ最適化",
            "お問い合わせフォーム、またはSNS導線",
            "独自ドメイン設定のサポート",
            "基本のSEOとアクセス解析",
          ],
        },
        {
          name: "Business Website",
          description:
            "サービスが複数ある、多言語で見せたい、申込まで受けたい——伸びている事業の本体サイト。",
          price: "¥130,000〜300,000",
          timeline: "3〜5週間",
          recommended: true,
          features: [
            "5〜8ページ",
            "2〜3言語対応",
            "予約・申込の受付導線",
            "かんたんな更新機能(CMS)",
            "SEO・アクセス解析・公開作業まで",
          ],
        },
        {
          name: "Business System / App",
          description:
            "予約・顧客・スタッフ・集計など、毎日の業務をまとめて回すオーダーメイドの仕組み。",
          price: "¥400,000〜",
          timeline: "6週間〜",
          features: [
            "業務の流れの整理と設計",
            "ログイン・権限・管理画面",
            "データベースと外部サービス連携",
            "Webアプリ、またはスマホアプリ",
            "テスト・公開・使い方サポート",
          ],
        },
      ],
    },
    care: {
      title: "続けて、安心",
      description:
        "公開して終わりにしません。ちょっとした修正、内容の更新、「これどうやるの?」——月額で伴走します。",
      price: "月額 ¥5,000〜",
    },
    process: {
      title: "ご利用の流れ",
      steps: [
        {
          title: "相談(無料)",
          description: "悩みを聞かせてください。「何ができるか知りたい」だけでOKです。",
        },
        {
          title: "ご提案と見積もり",
          description: "何をつくると、何が楽になるかを整理してお渡しします。",
        },
        {
          title: "制作",
          description: "週に1回、動いているものを見ながら一緒に進めます。",
        },
        {
          title: "公開・伴走",
          description: "公開作業までこちらで。その後も月額で相談できます。",
        },
      ],
    },
    faq: {
      title: "よくある質問",
      items: [
        {
          question: "何を用意すればいいですか?",
          answer: "写真と、伝えたいこと。文章は一緒に整理できます。",
        },
        {
          question: "パソコンが苦手でも大丈夫?",
          answer:
            "大丈夫です。更新が必要な部分は「あなたが使える形」でお渡しします。",
        },
        {
          question: "支払いはいつ?",
          answer: "開始時に一部、納品前に残り。内容に応じて相談できます。",
        },
        {
          question: "途中で要望が変わったら?",
          answer:
            "週1回の確認で軌道修正しながら進めます。大きな変更は見積もりし直してから。",
        },
        {
          question: "遠方・海外からでも頼めますか?",
          answer: "はい。日本語・英語・モンゴル語で、オンラインで完結します。",
        },
      ],
    },
    bottomCtaTitle: "まずは相談だけでも大丈夫です",
    bottomCtaText:
      "「うちの場合、何が楽になる?」と聞いてください。目的や予算に合わせて、必要なものから一緒に整理します。",
  },

  contact: {
    eyebrow: "連絡先",
    titleA: "お気軽に、",
    titleB: "ご連絡ください。",
    description:
      "「お店の顔」づくりと、「手間が消える仕組み」づくり。相談は無料、返信は24時間以内です。",

    primaryLabel: "無料相談",
    primaryTitle: "フォームで連絡する",
    primaryDescription:
      "開発のご相談、業務委託、採用のお話、アプリについてのご質問など、お気軽にご連絡ください。日本語・モンゴル語・英語で対応しています。",

    emailLabel: "メールアドレス",
    copy: "アドレスをコピー",
    copied: "コピーしました",
    send: "メールを送信",
    viewProjects: "制作実績を見る",

    socialTitle: "SNS",
    connectVia: "",

    availabilityLabel: "新規案件受付中",
    availability:
      "iPhone アプリ、Web アプリ、Web サイト。自分のアプリを開発・運営しながら、企画から公開、その後の運用までひとりで担当します。",

    form: {
      nameLabel: "お名前",
      namePlaceholder: "お名前を入力してください",
      emailLabel: "メールアドレス",
      emailPlaceholder: "you@example.com",
      topicLabel: "ご用件",
      topics: {
        dev: "アプリ・Web開発のご相談",
        work: "業務委託・採用",
        app: "アプリのサポート",
        other: "その他",
      },
      appHint: "不具合やほしい機能は、こちらからも送れます。",
      appHintLink: "Feedback を送る",
      messageLabel: "お問い合わせ内容",
      messagePlaceholder: "例：iPhone アプリの開発について相談したいです。",
      sending: "Zazaが届けに走ってます…",
      submit: "送ってみる",
      success: "メッセージを送信しました。",
      error: "送信に失敗しました。時間をおいてもう一度お試しください。",
      note: "一言だけでも大丈夫です。",
      close: "閉じる",
    },
  },

  footer: {
    title: "Zaya — AI-Native Product Engineer",
    subtitle: "",
    copyright: "© 2026 Designed & Built by Zaya",
    emailLabel: "メール",
    privacy: "プライバシーポリシー",
    feedback: "Feedback",
  },
  langToggle: {
    en: "EN",
    ja: "JP",
    mn: "MN",
  },
  zaza: {
    pillBubble: "聞くだけタダだよ！",
    formSuccess: "ちゃんと届いたよ！ありがとう！",
  },
  visual: {
    label: "Service Preview",
    title: "作れるものが伝わる設計",
    browserUrl: "ezaya.dev / preview",
    items: ["Website", "Dashboard", "Content DB", "JP / MN / EN"],
    captions: [
      "行動につながるビジネスサイト",
      "シンプルな管理画面UI",
      "整理されたコンテンツDB",
      "日本語・モンゴル語・英語対応",
    ],
    scenes: {
      landing: {
        brand: "Zaya Studio",
        nav: ["サービス", "実績", "相談"],
        ctaSmall: "相談する",
        eyebrow: "WEB PRODUCTION",
        titleBefore: "伝わるサイトで、",
        titleHighlight: "相談",
        titleAfter: "につなげる",
        description:
          "構成・デザイン・実装まで、\n目的に合わせてシンプルに設計します。",
        primaryCta: "制作を相談",
        secondaryCta: "実績を見る",
        stat: "+42%",
        live: "PREVIEW",
        features: ["CTA設計", "スマホ対応", "基本SEO"],
        socialProofNumber: "3 LANG",
        socialProofText: "日本語 / モンゴル語 / 英語",
      },
      admin: {
        logo: "Client Panel",
        menu: ["概要", "問い合わせ", "ページ", "設定"],
        userName: "client",
        loginStatus: "● Secure access",
        kpis: [
          {
            label: "問い合わせ",
            value: "24",
            change: "+8",
            up: true,
          },
          {
            label: "表示回数",
            value: "1.8K",
            change: "+18%",
            up: true,
          },
          {
            label: "下書き",
            value: "3",
            change: "確認中",
            up: false,
          },
        ],
        months: ["月", "火", "水", "木", "金", "土", "日"],
      },
      database: {
        queryTable: "projects",
        columns: ["id", "name", "email", "status"],
        rows: [
          {
            id: "001",
            name: "Cafe Aomi",
            email: "landing-page",
            status: "active",
          },
          {
            id: "002",
            name: "Studio Nara",
            email: "portfolio",
            status: "active",
          },
          {
            id: "003",
            name: "Брэнд сайт",
            email: "multilingual",
            status: "draft",
          },
          {
            id: "004",
            name: "Local Clinic",
            email: "business-site",
            status: "active",
          },
        ],
      },
      multilingual: {
        langs: [
          { code: "JA", line: "多言語対応Webサイト" },
          { code: "EN", line: "Multi-lang Website" },
          { code: "MN", line: "Монгол хэлээр ойлгомжтой вебсайт" },
        ],
        footer: "i18n · clear structure · local support",
      },
    },
  } satisfies HeroVisualContent,
} satisfies Messages;
