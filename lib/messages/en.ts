import type { HeroVisualContent, Messages } from "./types";

export const en = {
  meta: {
    title: "Zaya — Indie developer, apps and web",
    description:
      "I'm Zaya, an indie developer from Mongolia. After ten years in Japan, I now build iPhone apps and web services in Ulaanbaatar. Here are my own apps, client work, and how they get made.",
    pages: {
      about: {
        title: "About",
        description:
          "About Zaya, an indie developer from Mongolia who lived in Japan for ten years. My background, the languages I work in, and how I build.",
      },
      projects: {
        title: "Case Studies — Apps & Client Work",
        description:
          "Apps I build and publish myself, and systems and sites running in real client work, with the tech stack behind each.",
      },
      services: {
        title: "Work with me",
        description:
          "While building and running my own apps, I also work on products for companies and individuals. iPhone apps, web apps, websites. Japanese, Mongolian, English.",
      },
      contact: {
        title: "Contact",
        description:
          "Development projects, contract work, hiring, or questions about my apps — feel free to get in touch. I reply in Japanese, Mongolian, or English.",
      },
      privacy: {
        title: "Privacy Policy",
        description:
          "How personal information is handled on this site (contact form and analytics).",
      },
      feedback: {
        title: "Send feedback",
        description:
          "Tell us what you noticed, what got in the way, or what you want.",
      },
      blog: {
        title: "Blog — Notes on building apps",
        description:
          "Notes on building apps, product decisions, and working in three languages.",
      },
    },
  },
  header: {
    subtitle: "AI-Native Product Engineer",
    logoAria: "Back to home",
    menuAria: "Open menu",
  },
  nav: [
    { label: "Work with me", href: "/services" },
    { label: "Case studies", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    eyebrow: "/ Get chosen / Work lighter /",
    title: "Small inventions\n",
    highlight: "for everyday life.",
    description:
      "Hi, I'm Zaya.\nAn indie developer from Mongolia who lived in Japan for ten years.\nNow I develop apps and web services in Ulaanbaatar.",
    badges: ["Custom Design", "Fast Delivery", "Practical Features"],
    primaryCta: "See the apps",
    secondaryCta: "About me",
    meta: {
      status: "Available for Projects",
      focus: "Websites & Apps",
      location: "Ulaanbaatar",
    },
    techLine: "Free consultation · Timeline from 2 weeks · JP/MN support",
    visualHint: "I build all of this",
    showcase: {
      liveBadge: "Live right now",
      open: "Open the real site",
      laptopLabel: "Getting chosen — a real example",
      laptopCaption:
        "A travel site where overseas guests read in their own language and apply on the spot",
      phoneLabel: "Working lighter — a real example",
      phoneCaption: "Logging a workday takes 3 seconds. On the app stores",
      phoneTimerLabel: "Today",
      phoneRows: [
        { name: "Design", value: "3.2h" },
        { name: "Build", value: "4.5h" },
      ],
      handNote: "go on, try it!",
      phoneToast: "Clocked in",
    },
    features: [
      {
        title: "Custom Design",
        description:
          "Designed from scratch for each business, not based on generic templates.",
      },
      {
        title: "Fast Delivery",
        description:
          "A focused process from request to delivery, built for speed and clarity.",
      },
      {
        title: "Practical Features",
        description:
          "Supports login, admin screens, and small database-backed features.",
      },
    ],
    visual: {
      label: "Service Preview",
      title: "Custom website system",
      items: ["Landing Page", "Admin Login", "Database", "JP / MN / EN"],
      captions: [
        "Marketing landing page",
        "Admin dashboard with login",
        "Small database UI",
        "Bilingual / trilingual sites",
      ],
    },
  },
  baDemo: {
    eyebrow: "Before / After",
    title: "Your days now — and from now on.",
    description:
      "On the left, a typical workday. On the right, the same day with systems in place. Drag the divider and watch each worry turn into its outcome.",
    now: "Today",
    future: "From now on",
    hint: "drag me",
  },

  homeOverview: {
    servicesEyebrow: "SERVICES",
    servicesTitle: "Websites that earn trust. Systems that reduce busywork.",
    servicesDescription:
      "From a focused one-page website to multilingual booking flows and internal systems, each project starts with a clear scope, price, and timeline.",
    servicesLink: "View services and pricing",
    projectsEyebrow: "CLIENT WORK",
    projectsTitle: "Built for real businesses and real users.",
    projectsDescription:
      "Start with a mobile app shipped to both stores, the corporate site of Mongolia's official Odoo partner, and a multilingual travel site.",
    projectsLink: "View all projects",
    contactEyebrow: "START A PROJECT",
    contactTitle: "Tell me the one thing slowing your business down.",
    contactDescription:
      "You do not need a finished brief. Send a short note and I will reply personally within 24 hours.",
    contactLink: "Open the contact page",
    messengerLink: "Message me on Messenger",
  },

  skills: {
    eyebrow: "Tech Stack",
    title: "Tools I build with",
  },
  about: {
    eyebrow: "About",
    title: "Hi, I'm Zaya.",
    paragraphs: [
      "I lived in Japan for ten years, then came home to Mongolia because I wanted to become someone who truly builds things.",
      "The people I help run shops and businesses. Days eaten up by booking calls, good work that somehow doesn't come across — untangling that kind of \"stuck\", with websites and apps, is my job.",
      "I won't promise fireworks. What I can promise: I'll listen properly, think it through with you, and stay beside you past launch. In Japanese, Mongolian, or English.",
    ],
    signature: "— from my desk in Ulaanbaatar, Zaya",
    strengthsEyebrow: "Strengths",
    strengthsTitle: "What I can offer",
    strengths: [
      {
        title: "Multilingual web production",
        description:
          "I can create websites in Japanese, Mongolian, and English while considering language, tone, and cultural differences. I can support both Japan-facing and Mongolia-facing projects.",
      },
      {
        title: "Clear and practical UI design",
        description:
          "Using Next.js and React, I build websites that are not only visually clean, but also easy to understand, easy to navigate, and practical for real users.",
      },
      {
        title: "Careful communication",
        description:
          "I help organize your goals, budget, and required features before building. Even if this is your first website, I will explain the process clearly and keep the project moving step by step.",
      },
    ],
    zaza: {
      name: "Zaza",
      role: "Chief cheerleader (sidekick)",
      description:
        "The pup peeking out from corners of this site. His job is to gently cheer you on. He barks when I slack off.",
    },
  },
  // The apps I make myself (data/apps.ts). Taglines follow the App Store subtitles.
  apps: {
    title: "Apps I designed and built myself.",
    description:
      "From the idea and the design to the build and the App Store release, I do it all on my own.",
    statusReleased: "On the App Store",
    statusComing: "Coming soon",
    detailLink: "Learn more",
    storeLink: "View on the App Store",
    webLink: "Open the web version",
    comingNote: "Coming soon to the App Store",
    shotsLabel: (name: string) => `${name} screenshots`,
    metaTitle: (name: string, kind: string) => `${name}: ${kind}`,
    factLabels: {
      platform: "Platform",
      price: "Price",
      languages: "Language",
    },
    platform: "iPhone",
    priceLabels: {
      free: "Free",
      freemium: "Free, with in-app purchases",
    },
    languageNames: { ja: "Japanese", en: "English", mn: "Mongolian" },
    listSeparator: ", ",
    supportLink: "Contact support",
    othersTitle: "Other apps",
    videoLabel: (name: string) => `${name} intro video`,
    qrCaption: "Scan with your iPhone camera to open the App Store.",
    qrAlt: (name: string) => `QR code for ${name} on the App Store`,
    chaptersLabel: (name: string) => `What ${name} does`,
    faqTitle: "Questions",
    ctaTitle: (name: string) => `Get ${name} on your iPhone`,
    makerTitle: "From the maker",
    items: {
      typemon: {
        name: "TypeMon",
        kind: "Mongolian keyboard",
        tagline: "Type in Latin, get Cyrillic",
        summary:
          "An iPhone keyboard for Mongolian: type in Latin letters, get Cyrillic. \"sain baina uu\" becomes \"Сайн байна уу\". When a word could go two ways, you just pick from the suggestions.",
        scope:
          "Concept, UI design, the conversion engine, the iPhone keyboard and the App Store release, all handled on my own.",
        focus:
          "Making Mongolian Cyrillic typing faster for people who are used to writing in Latin letters, while keeping the interface minimal and practical.",
        behind:
          "Late nights staring down the conversion table, one character at a time. It's my mother tongue, so no compromises.",
        story: {
          promise: ["Type in Latin.", "Get Cyrillic."],
          chapters: [
            {
              title: "Type the way you always do",
              body: "Type \"sain baina uu\" and get \"Сайн байна уу\". Letters turn Cyrillic as you type.",
              screen: 1,
            },
            {
              title: "Not sure? Pick a suggestion",
              body: "When a word could be spelled two ways, just tap the one you mean in the suggestions above. Words you use often come first.",
              screen: 3,
            },
            {
              title: "Make it your color",
              body: "Choose the keyboard color you like from the themes.",
              screen: 2,
            },
          ],
          faq: [
            { question: "Is it free?", answer: "Yes, and there are no ads." },
            {
              question: "Is what I type sent anywhere?",
              answer:
                "No. The keyboard doesn't connect to the internet, and what you type never leaves your iPhone. You don't need Full Access just to type.",
            },
            {
              question: "Which iPhones does it work on?",
              answer: "Any iPhone on iOS 17 or later.",
            },
            {
              question: "How do I start?",
              answer:
                "Open the app and follow the steps to turn on TypeMon in Settings. Then switch to it with the globe key.",
            },
          ],
        },
      },
      futari: {
        name: "Futari",
        kind: "Couples journal",
        tagline: "Days together & anniversaries",
        summary:
          "Count your days together, keep a journal only the two of you can read, and save your anniversaries, photos and the places you want to go. No one else can see any of it.",
        scope:
          "Concept, UI design, the SwiftUI iPhone app and its widget, and Supabase auth and database, all handled on my own.",
        focus:
          "Because the app handles personal memories, I focused on both warmth and trust: clear data separation and mobile flows that feel easy enough to use every day.",
        behind:
          "I wanted it to feel less like 'logging data' and more like coming back home, so I kept tuning spacing, words, and small moments.",
      },
      zaza: {
        name: "Zaza",
        kind: "JLPT N1 and N2 prep",
        tagline: "Kanji, grammar, reading, audio",
        summary:
          "Ten questions a day for JLPT N1 and N2. Reading, listening, kanji and grammar, with an explanation after every answer. What you miss comes back for review at the right time.",
        scope:
          "Learning flow, question selection and review logic, audio, and the Flutter build, all handled on my own.",
        focus:
          "Learning apps only matter if people come back to them, so I kept the path short: today's ten questions, weak-point review and the explanation.",
        behind:
          "As the question set grew, the challenge became keeping the app dense but never tiring to open.",
      },
      "sain-baina-uu": {
        name: "Sain baina uu",
        kind: "Mongolian for beginners",
        tagline: "From Cyrillic letters to real sentences",
        summary:
          "A first course in Mongolian for Japanese speakers. Travel the steppe with Botgo the baby camel, from Cyrillic letters to words and real sentences. The app is in Japanese.",
        scope:
          "Concept, lesson content, UI design, and the Flutter build, all handled on my own.",
        focus:
          "So that people new to Cyrillic keep going, every word comes with a kana reading, and Botgo's steppe gets livelier the more you learn.",
      },
      kintore: {
        name: "超やさしい筋トレ",
        kind: "Workout log",
        tagline: "A workout log with form guides",
        summary:
          "A workout log that beginners won't get lost in. Pick an exercise and last time's weight and reps are already filled in, so all you do is tap to log. Shiromaru the Pallas's cat demonstrates the form. The app is in Japanese.",
        scope:
          "Concept, UI design, Shiromaru's animated form guides, and the SwiftUI build, all handled on my own.",
        focus:
          "The first priority was that a beginner never gets lost. Your usual exercises are there when you open the app, and you log each set with last time in view.",
      },
    },
  },
  projects: {
    eyebrow: "",
    titleA: "",
    titleB: "Case Studies",
    description:
      "Projects where I handled planning, design, implementation, and deployment myself, with attention to both usability and visual quality.",
    featuredEyebrow: "",
    featuredTitle: "Main Projects",
    otherEyebrow: "Other Projects",
    otherTitle: "Other Work",
    featuredBadge: "Featured",
    kindLabels: {
      client: "Client work",
      product: "Own product",
      sample: "Concept work",
    },
    laneLabels: {
      website: "WEBSITES",
      app: "APPS",
    },
    liveLabel: "Live",
    openLive: "Open the real site",
    detailHint: "See details",
    liveDemo: "View Demo",
    viewCode: "View Code",
    caseStudy: "Read Case Study",
    scopeLabel: "Scope",
    focusLabel: "Focus",
    behindLabel: "Behind the scenes",
    wipTitle: "Projects in Progress",
    wipStatus: "In Progress",
    status: {
      Completed: "Completed",
      "In Progress": "In Progress",
    },
    items: {
      "odootech-time": {
        title: "OdooTech Time",
        description:
          "An enterprise time-attendance mobile app with GPS geofencing, device binding, and audit logs to prevent false punches.",
        tags: ["Live mobile product", "GPS geofence punches", "iOS / Android release"],
        client: "OdooTech",
        summary:
          "A production full-stack product built with a Flutter mobile client and a custom Odoo 17 backend. It covers check-in/out, work-area validation, leave requests, salary slips, work reports, team features, reminders, and admin notifications, and is distributed on both iOS and Android.",
        scope:
          "Handled Flutter app architecture, Riverpod state management, Odoo JSON-RPC integration, custom Odoo 17 backend module, geofencing, device binding, audit logs, and store-release support.",
        focus:
          "The core design goal was making each attendance punch happen from the right place, the right device, and the intended action. GPS, device IDs, work schedules, server-side intent validation, and audit logs work together to prevent buddy punching and accidental toggles.",
        behind:
          "A store review DNS issue on a .mn domain became a deep networking problem; I solved it with a custom DNS-over-HTTPS HTTP client and correct TLS/SNI handling.",
      },
      "overland-beyond": {
        title: "Overland Beyond",
        description:
          "A travel site that turns Mongolia's landscapes and multilingual trip pages into a clear application flow.",
        tags: ["Multilingual application flow", "Travel story made clear", "Odoo to Next.js rebuild"],
        client: "Overland Beyond",
        summary:
          "I rebuilt an Odoo-based travel site in Next.js, preserving the expedition content while improving page structure, static pages, detail pages, and the application path. The goal was to keep the cinematic feeling of the original site while making it easier to maintain and navigate.",
        scope:
          "Parsed the existing Odoo site, converted content, rebuilt pages in Next.js, structured routes, and prepared the deployment.",
        focus:
          "Helping overseas travelers understand the trips without confusion and move straight into applying, while keeping the photography large and the pages practical to update.",
        behind:
          "The hard part was untangling the Odoo templates without losing the energy of the original travel site.",
      },
      "odootech-website": {
        title: "OdooTech Corporate Site",
        description:
          "A corporate site that makes ten years of ERP delivery — and deep eBarimt and bank integrations — visible at a glance.",
        tags: ["A face that builds trust", "Instant static-export loads", "Services to integrations, in one story"],
        client: "OdooTech LLC",
        summary:
          "I built the official website for OdooTech LLC, Mongolia's Odoo partner with 10+ years of ERP delivery, from scratch in Next.js. 200+ implementations, eBarimt, five-bank and payment integrations — all organized into one story a business owner can follow without getting lost.",
        scope:
          "Information architecture, a custom design system, Next.js implementation, full static export, and deployment.",
        focus:
          "Making a hard-to-sell product like ERP feel trustworthy within seconds: numbers (200+ projects, 10 years) and real integration partners up front, building credibility section by section.",
        behind:
          "To get the enterprise feel right I built a design system from first principles, then subset the fonts and shipped a fully static export so it opens instantly on any connection.",
      },
      futari: {
        title: "Futari",
        description:
          "A private web app for couples to keep diaries, photos, wishes, and anniversaries in a space that belongs only to them.",
        tags: ["Private couple space", "Photos and memories organized", "Invite partner by link"],
        summary:
          "A multi-tenant app for couples. It includes sign-up, partner invites, daily diaries, wish lists, memory calendar, gallery, slideshow-style lookbacks, PWA support, and a local demo mode when Supabase is not configured.",
        scope:
          "Handled product planning, UI design, frontend, Supabase Auth / DB / Storage, RLS policies, PWA behavior, and demo-mode data storage.",
        focus:
          "Because the app handles personal memories, I focused on both warmth and trust: clear data separation, private storage paths, and mobile flows that feel easy enough to use every day.",
        behind:
          "I wanted it to feel less like 'logging data' and more like coming back home, so I kept tuning spacing, words, and small moments.",
      },
      "zaza-lab": {
        title: "Zaza Lab",
        description:
          "A JLPT N1/N2 study app that helps learners practice kanji, vocabulary, reading, listening, and weak points.",
        tags: ["Review weak points", "PWA learning flow", "Audio questions"],
        summary:
          "A PWA for Japanese learners with N1/N2 kanji, four-character idioms, onomatopoeia, grammar, reading, listening, dictionary, progress, review, achievements, session restore, and backup. The app handles local learning data and audio assets with a fast mobile-first flow.",
        scope:
          "Designed the study flow, quiz engine, dictionary, progress storage, PWA setup, audio integration, and full UI.",
        focus:
          "Learning apps only matter if people return to them, so I kept the path short: today's word, review due items, weak-point practice, and small celebrations.",
        behind:
          "As the question set grew, the challenge became keeping the app dense but never tiring to open.",
      },
      "soul-skin-brand-lookbook": {
        title: "Soul Skin Brand Lookbook",
        description:
          "Pulls visitors into the brand's world before selling anything, then leads them naturally to socials and contact.",
        tags: ["Sells with atmosphere", "Leads to socials"],
        summary:
          "Built not as an e-commerce site, but as a visual brand presentation with a clear path toward Instagram and contact links.",
        scope:
          "Handled design, frontend implementation, content structure, and deployment independently.",
        focus:
          "Communicating the brand’s atmosphere through visuals and creating a natural flow toward social media and contact.",
        behind:
          "I adjusted the whitespace around every single photo, hunting for the framing that wouldn't break the brand's air.",
        caseStudy: "soul-skin-project",
      },
      "type-mon": {
        title: "TypeMon",
        description:
          "Type in Latin letters, get proper Cyrillic Mongolian — a free tool that makes typing faster.",
        tags: ["Converts as you type", "Free to use"],
        summary:
          "Built with Next.js and TypeScript. It supports Latin-to-Cyrillic conversion, local history, URL text loading, dark mode, and an AI polish feature with request limits.",
        scope:
          "Handled product planning, UI design, frontend implementation, API integration, rate limiting, and deployment independently.",
        focus:
          "Making Mongolian Cyrillic typing faster for people who are used to writing in Latin letters, while keeping the interface minimal and practical.",
        behind:
          "Late nights staring down the conversion table, one character at a time. It's my mother tongue — no compromises.",
        caseStudy: "type-mon-case-study",
      },
      "sui-salon": {
        title: "Sui Salon LP",
        description:
          "One page that carries visitors from mood to booking, designed mobile-first.",
        tags: ["Mood to booking in one page", "Mobile-first"],
        summary:
          "Designed from scratch with Next.js and Tailwind CSS, sized and scoped to match the kind of project I deliver in the 30,000–40,000 JPY range. Framer Motion adds light entry animations, and the page brings the salon's mood, menu, access, and booking flow together into one focused layout.",
        scope:
          "Handled structure, design, frontend implementation, and responsive layout independently.",
        focus:
          "Built around a clear flow — show the vibe, communicate the offer, lead to a booking. Mobile readability and tap-friendly CTAs were the top priorities.",
        behind:
          "I imagined the exact spot a thumb would rest at the moment of booking, and moved the button there.",
      },
    },
    wip: {
      items: {
        lookbook: {
          title: "Lookbook Website",
          description:
            "A visual-first lookbook website for presenting an apparel brand’s world and atmosphere.",
        },
        portfolio: {
          title: "Portfolio Improvements",
          description: "Improving this website’s design, UX, and performance.",
        },
        "local-business": {
          title: "Local Shop Website",
          description:
            "A simple and practical website for independent shops and local businesses.",
        },
      },
    },
  },
  blog: {
    filterLabel: "Filter by tag",
    browseTitle: "All Posts",
    backToAllPosts: "Back to all posts",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    breadcrumbAria: "Breadcrumb",
    toc: "Table of Contents",
    tocItemAria: "Jump to heading",
    related: "Related Posts",
    recommended: "Recommended",
    pinnedBadge: "Recommended",
    readMore: "Read more",
    allTags: "All",
    noPostsTitle: "No posts found.",
    noPostsDescription: "Try another tag.",
    copyCode: "Copy",
    copiedCode: "Copied",
    copyCodeAria: "Copy code",
    untitled: "Untitled post",
    uncategorized: "Uncategorized",
    noSummary: "Summary will be added later.",
    noDate: "Date not set",
    minRead: (minutes: number) => `${minutes} min read`,
    notFoundTitle: "Article not found | Zaya-dev",
    categoryLabels: {
      cloud: "Cloud",
      frontend: "Frontend",
      engineering: "Engineering",
      diary: "",
    },
  },

  // Services page content
  services: {
    work: {
      title: "Let's build something together.",
      description:
        "While building and running my own apps, I also work on products for companies and individuals. I handle everything from planning to release and the upkeep after it.",
      itemsTitle: "What I can help with",
      items: [
        {
          title: "iPhone apps",
          text: "Swift / SwiftUI and Flutter. App Store review, in-app purchases, and updates after release.",
        },
        {
          title: "Web apps and internal tools",
          text: "Next.js and Supabase. Attendance, bookings, admin screens: tools people use every day.",
        },
        {
          title: "Websites",
          text: "A site that represents your company or service, in more than one language if needed.",
        },
        {
          title: "Japanese, Mongolian, English",
          text: "I can work and write the interface in all three.",
        },
        {
          title: "Contract work and hiring",
          text: "Joining a team is welcome too. Feel free to reach out.",
        },
      ],
      cta: "Get in touch",
      casesLink: "See case studies",
    },
    title: "Not what I can build.\nWhat gets easier.",
    intro: [
      "What I sell isn't tech jargon like \"websites\" or \"apps\". It's a face for your business that gets you chosen, and systems that make the daily grind disappear.",
      "No difficult talk. Just look at what would change for your business.",
    ],
    ctaLabel: "Free consultation",
    labels: {
      before: "Now",
      after: "After",
      forms: "What this can look like",
      proofs: "See the real thing",
      price: "From",
    },
    pillars: [
      {
        name: "Get chosen",
        tagline: "A face for your business",
        lead: "When customers find you online, they decide in about 3 seconds whether you look trustworthy.",
        beforeAfter: [
          {
            before: "Your only storefront is a social media profile",
            after:
              "People who search for you find a face that says: this place is legit",
          },
          {
            before:
              "Your atmosphere doesn't come through, so people compare on price",
            after: "Your vibe comes through, and people choose you for it",
          },
          {
            before: "You can't get your story across to foreign customers",
            after: "Customers read about you in their own language",
          },
          {
            before:
              "You answer the same questions about hours and location every day",
            after: "The answers are already there before anyone asks",
          },
        ],
        forms: [
          "A business website",
          "A one-page introduction",
          "A brand showcase site",
          "Foreign-language versions",
        ],
        proofs: [
          {
            name: "Overland Beyond",
            description:
              "A travel site where overseas guests read in their own language and apply on the spot",
            href: "https://overlandbeyond.com",
          },
          {
            name: "Soul Skin",
            description: "A brand site that sells with atmosphere",
            href: "https://soul-skin-website.vercel.app/",
          },
          {
            name: "Sui Salon",
            description:
              "A one-page salon site that carries you from mood to booking",
            href: "https://sui-salon.vercel.app/",
          },
        ],
        price: "¥30,000–88,000",
        timeline: "1–4 weeks",
      },
      {
        name: "Work lighter",
        tagline: "Let systems handle the busywork",
        lead: "Thirty minutes of daily hassle is about 180 hours a year. Systems can take that off your hands.",
        beforeAfter: [
          {
            before: "Every phone call interrupts your work",
            after: "Bookings pile up on their own, even while you sleep",
          },
          {
            before:
              "Customer info is scattered across notebooks, chat apps, and spreadsheets",
            after: "Everything collects in one place, automatically",
          },
          {
            before: "Month-end tallying eats half a day",
            after: "You open it, and it's already done",
          },
          {
            before: "You answer the same questions again and again",
            after: "Customers find the answers themselves",
          },
        ],
        forms: [
          "Booking and application forms",
          "Customer lists",
          "Records and tallies",
          "Your own mobile app",
        ],
        proofs: [
          {
            name: "Time-tracking app",
            description:
              "Logging a workday takes 3 seconds. On the App Store and Google Play",
          },
          {
            name: "Overland Beyond application form",
            description: "Answer four questions and the application is done",
            href: "https://overlandbeyond.com/apply",
          },
        ],
        price: "¥130,000– (depends on scope)",
        timeline: "From 3 weeks",
      },
    ],
    packages: {
      eyebrow: "SERVICE PACKAGES",
      title: "Scope, price, and timeline — clear from day one.",
      description:
        "These are starting figures. The final quote depends on content volume, number of languages, and the features you need, and I confirm it after the free consultation.",
      recommendedLabel: "Recommended",
      items: [
        {
          name: "Launch Website",
          description:
            "A single-page site for a business: what you do, where you are, what it costs, and how to reach you.",
          price: "¥30,000–88,000",
          timeline: "1–2 weeks",
          features: [
            "1 page, 1 language",
            "Custom design with a mobile layout",
            "Contact form or social link",
            "Help connecting your domain",
            "Basic SEO and analytics",
          ],
        },
        {
          name: "Business Website",
          description:
            "The main site for a growing business — several services, more than one language, and a path to booking.",
          price: "¥130,000–300,000",
          timeline: "3–5 weeks",
          recommended: true,
          features: [
            "5–8 pages",
            "2–3 language versions",
            "Booking or enquiry flow",
            "Simple CMS for content updates",
            "SEO, analytics, and launch support",
          ],
        },
        {
          name: "Business System / App",
          description:
            "A custom system that runs the daily work in one place: bookings, customers, staff, and reporting.",
          price: "From ¥400,000",
          timeline: "From 6 weeks",
          features: [
            "Requirements and workflow mapping",
            "Login, roles, and an admin screen",
            "Database and API integration",
            "Web app or mobile app",
            "Testing, launch, and handover",
          ],
        },
      ],
    },
    care: {
      title: "Ongoing peace of mind",
      description:
        "Launch isn't the end. Small fixes, content updates, \"how do I do this?\" — I stay with you, month to month.",
      price: "From ¥5,000/month",
    },
    process: {
      title: "How it works",
      steps: [
        {
          title: "Talk (free)",
          description:
            "Tell me what's bothering you. \"I just want to know what's possible\" is fine.",
        },
        {
          title: "Proposal and quote",
          description:
            "I map out what to build, and what it will make easier for you.",
        },
        {
          title: "Build",
          description:
            "Once a week, we look at the working version together and adjust.",
        },
        {
          title: "Launch and support",
          description:
            "I handle the launch. After that, monthly support is there if you want it.",
        },
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          question: "What do I need to prepare?",
          answer:
            "Photos, and what you want to say. We can sort out the wording together.",
        },
        {
          question: "I'm not good with computers. Is that OK?",
          answer:
            "Yes. Anything you need to update is handed over in a form you can actually use.",
        },
        {
          question: "When do I pay?",
          answer:
            "Part at the start, the rest before delivery. Flexible depending on the project.",
        },
        {
          question: "What if my needs change midway?",
          answer:
            "We adjust course at the weekly check-ins. Bigger changes get a fresh quote first.",
        },
        {
          question: "Can I hire you from far away or overseas?",
          answer:
            "Yes. Everything can be done online, in Japanese, English, or Mongolian.",
        },
      ],
    },
    bottomCtaTitle: "Starting with just a chat is fine",
    bottomCtaText:
      "Ask me: \"What would get easier for my business?\" We'll sort out what you need, around your goals and budget.",
  },

  contact: {
    eyebrow: "Contact",
    titleA: "Feel free to",
    titleB: "get in touch.",
    description:
      "A face for your business, and systems that make the busywork disappear. Consultation is free — I reply within 24 hours.",

    primaryLabel: "Free Consultation",
    primaryTitle: "Send a message",
    primaryDescription:
      "Development projects, contract work, hiring, or questions about my apps — feel free to get in touch. I reply in Japanese, Mongolian, or English.",

    emailLabel: "Email Address",
    copy: "Copy Address",
    copied: "Copied",
    send: "Send Email",
    viewProjects: "View Projects",

    socialTitle: "SNS",
    connectVia: "",

    availabilityLabel: "Available for New Projects",
    availability:
      "iPhone apps, web apps, and websites. I build and run my own apps, and handle a project on my own from planning to release and beyond.",

    form: {
      nameLabel: "Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      topicLabel: "Topic",
      topics: {
        dev: "App or web development",
        work: "Contract work or hiring",
        app: "App support",
        other: "Other",
      },
      appHint: "Bugs and feature requests can also be sent here.",
      appHintLink: "Send feedback",
      messageLabel: "Message",
      messagePlaceholder: "Example: I'd like to talk about building an iPhone app.",
      sending: "Zaza is running it over…",
      submit: "Send it over",
      success: "Your message has been sent.",
      error: "Failed to send your message. Please try again later.",
      note: "A single line is fine.",
      close: "Close",
    },
  },

  footer: {
    title: "Zaya — AI-Native Product Engineer",
    subtitle: "A face that gets chosen. Systems that lighten the work.",
    copyright: "© 2026 Designed & Built by Zaya",
    emailLabel: "Email",
    privacy: "Privacy Policy",
    feedback: "Feedback",
  },
  langToggle: {
    en: "EN",
    ja: "JP",
    mn: "MN",
  },
  zaza: {
    pillBubble: "Asking costs nothing!",
    formSuccess: "Delivered! Thank you!",
  },
  visual: {
    label: "Service Preview",
    title: "A structure that shows what can be built",
    browserUrl: "ezaya.dev / preview",
    items: ["Website", "Dashboard", "Content DB", "JP / MN / EN"],
    captions: [
      "Business websites that lead to action",
      "Simple admin dashboard UI",
      "Organized content database",
      "Japanese, Mongolian, and English support",
    ],
    scenes: {
      landing: {
        brand: "Zaya Studio",
        nav: ["Services", "Work", "Contact"],
        ctaSmall: "Contact",
        eyebrow: "WEB PRODUCTION",
        titleBefore: "Turn a clear website into ",
        titleHighlight: "inquiries",
        titleAfter: "",
        description:
          "Planning, design, and implementation\nbuilt around your project goals.",
        primaryCta: "Start Project",
        secondaryCta: "View Work",
        stat: "+42%",
        live: "PREVIEW",
        features: ["CTA Design", "Responsive UI", "Basic SEO"],
        socialProofNumber: "3 LANG",
        socialProofText: "Japanese / Mongolian / English",
      },
      admin: {
        logo: "Client Panel",
        menu: ["Overview", "Inquiries", "Pages", "Settings"],
        userName: "client",
        loginStatus: "● Secure access",
        kpis: [
          {
            label: "Inquiries",
            value: "24",
            change: "+8",
            up: true,
          },
          {
            label: "Page Views",
            value: "1.8K",
            change: "+18%",
            up: true,
          },
          {
            label: "Drafts",
            value: "3",
            change: "Review",
            up: false,
          },
        ],
        months: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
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
          { code: "JA", line: "Web production with Japanese support" },
          { code: "EN", line: "English-ready website structure" },
          { code: "MN", line: "Монгол хэлээр ойлгомжтой вебсайт" },
        ],
        footer: "i18n · clear structure · local support",
      },
    },
  } satisfies HeroVisualContent,
} satisfies Messages;
