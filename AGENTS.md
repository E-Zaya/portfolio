# Zaya Portfolio（ezaya.dev）

- 何のサイトか: Web 制作のサービス紹介とポートフォリオ。個人事業主・小規模事業者・クリエイター向け。訪問者にしてほしいのは問い合わせ
- 言語: ja が正。mn（Cyrillic）と en は ja から訳す（`/ja` `/mn` `/en`）
- コマンド: dev `npm run dev` / build `npm run build`（Notion の env が要る）/ test `npm run test:run` / lint `npm run lint` / 型 `npx tsc --noEmit`。Node 20.9 以上
- 色とトークン: `app/styles/tokens.css`（`app/globals.css` が読み込む）
- ブログ: Notion の「Blog CMS」から ISR。公開（`Published` を ON）はユーザー。タイトルに期間を入れない。手順は README「Blog」
- アプリの共通の窓口: プライバシーポリシー（`/ja/privacy`）と Feedback の受け口（`/api/feedback`）は、複数のアプリが使う。変えるときはアプリ側の文と合わせる
- 完了の確かめ方: build が通る ＋ `E-Zaya/Agents` の `design-web.md` 9章の証拠（スクショは 1440 / 768 / 375px）
- デプロイ: Vercel。main への merge で自動。本番は https://ezaya.dev
- ルール: `E-Zaya/Agents` の `rules/global.md`。UI は `rules/design.md` と `design-web.md`、公開のときは `rules/launch.md`

## 地雷
- `npm run build` は Notion の env が無いと落ちる（ブログを先に描くため）。cloud で確かめるときは lint・型・test まで
