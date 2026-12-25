# WIRER Prototype

Next.js（静的エクスポート）+ Tauri v2 + 純 Rust コア（`../crates/wirer-core`）の構成です。

## Getting Started (Web Preview)

```bash
npm install
npm run dev
```

通常ブラウザで開いた場合は、軽量フォールバックで動作します。

## Running as a Desktop App (Tauri v2)

Rust ツールチェーンと Tauri v2 の OS 依存ライブラリ（Linux は WebKitGTK 等）および Tauri CLI を準備してから実行します。

```bash
npm install -D @tauri-apps/cli
npx tauri dev
# リリースビルド
npx tauri build
```

> 配布前にアプリアイコンを用意する場合は `npx tauri icon <path-to-png>` を実行してください。

## Scripts

- `npm run dev` — Next.js 開発サーバー起動
- `npm run test:core` — `crates/wirer-core` の Rust ユニットテスト実行
- `npm run build` — 静的エクスポート（`out/`）生成
- `npm run lint` — ESLint 実行
