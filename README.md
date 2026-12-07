# Zaya Portfolio

Portfolio and web production service site built with Next.js.  
Japanese-first, trilingual, and designed for small businesses, creators, and independent professionals.


日本語をメインにした、Web制作サービス兼ポートフォリオサイトです。  
個人事業主・小規模事業者・クリエイター向けに、制作実績、サービス内容、ブログ、問い合わせ導線をまとめています。


🌐 [ezaya.dev](https://ezaya.dev)

## Overview

This site is my personal portfolio and service website.  
It introduces my web development work, services, projects, blog posts, and contact information.


The site is built with a Japanese-first structure and supports three languages:

- Japanese (`/ja`)
- Mongolian (`/mn`)
- English (`/en`)

## Tech Stack

- **Next.js 16** — App Router, static generation + ISR (blog)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Notion API** — Blog CMS
- **Resend** — contact form and the shared feedback endpoint (`/api/contact`, `/api/feedback`)
- **Vitest** + Testing Library
- **Vercel Analytics**

## Features

- Trilingual routing with custom i18n implementation
- Japanese-first routing with automatic redirect from `/` to `/ja`
- Blog system powered by Notion CMS
- Service pages for web production offerings
- Project and portfolio showcase
- Dark / light theme toggle
- Smooth UI animations with Framer Motion
- Fully responsive layout
- Static generation for better performance

## Getting Started

Node.js 20.9 or later.

```bash
npm ci
cp .env.example .env.local   # fill in the keys
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (needs the Notion env vars, because blog pages are prerendered) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `npm run test:run` | Run the Vitest suite once |

Environment variables (see `.env.example`):

- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` — contact form and feedback emails
- `NOTION_TOKEN`, `NOTION_BLOG_DB_ID` — blog CMS

## Blog

記事は Notion の「Blog database」に書き、`Published` を ON にすると約5分で出る (revalidate 300)。再 deploy は不要。

- Notion の property: `Title` / `Slug` / `Published` / `Lang` (ja・mn・en) / `Date` / `Summary` / `Tags` / `ReadingTime`
- `Pinned` を ON にした記事は、一覧の先頭 (「おすすめ」付き) と、各記事の下の「おすすめ記事」(最大3本) に出る
- カバー画像は Notion の Cover ではなく `public/images/blog/{slug}.png` を使う。記事を公開する前に、この画像を repo に入れて deploy しておく

カバー画像の作り方 (ChatGPT に渡す型) は [docs/blog-cover.md](docs/blog-cover.md)。

## Project Structure

```txt
app/
  [locale]/        pages per language (ja / mn / en)
  api/
    contact/       contact form → email
    feedback/      feedback from all of my apps → email
components/        UI, grouped by page (home, about, blog, …) and ui/ for shared parts
data/              projects, skills, social links
lib/
  messages/        UI copy per language (typed by types.ts)
  i18n.ts
  notion.ts        blog CMS
proxy.ts           redirects / to /ja
```
