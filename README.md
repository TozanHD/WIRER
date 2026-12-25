# WIRER

Engineering & Minimalist Communication.

## Architecture

UI 非依存の Rust コア（`wirer-core`）を中心に、フロントエンド（Tauri v2 / 将来の GPUI / Web）を差し替え可能な構成にしています。

```text
crates/wirer-core          # 純 Rust コアロジック（ゼロ依存）
wirer-prototype/           # Next.js 静的エクスポート UI
wirer-prototype/src-tauri/ # Tauri v2 デスクトップ/モバイル用ラッパー（wirer-core を直呼び）
```

## Testing the Rust Core

```bash
cargo test
```

See [`wirer-prototype/README.md`](wirer-prototype/README.md) for frontend and Tauri v2 instructions.