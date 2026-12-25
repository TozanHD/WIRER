import Link from 'next/link';

const PILLARS = [
  {
    index: '01',
    title: 'PURE RUST CORE',
    summary: 'ゼロ依存・UI非依存の Rust コア',
    detail:
      '信号整合性チェックや将来の暗号化・通信ロジックを crates/wirer-core に集約。デスクトップ・モバイル・Web から共通利用できます。',
  },
  {
    index: '02',
    title: 'ZERO ELECTRON',
    summary: '数MBクラス・爆速起動の設計',
    detail:
      'Chromium を丸ごと抱える Electron を使わず、Tauri v2 で軽量に動作。将来的な GPUI ネイティブクライアントへの差し替えも容易です。',
  },
  {
    index: '03',
    title: 'LOCAL-FIRST SIGNAL',
    summary: '送る前に、端末内で整える',
    detail:
      'メッセージ内の感情ノイズを送信前にローカルで検知し、余計な衝突を減らします。現段階ではプロトタイプとして簡易キーワード判定を実装しています。',
  },
] as const;

const ROADMAP = [
  {
    status: 'LIVE',
    active: true,
    title: 'Rust コア & Web デモ',
    detail: 'wirer-core の単体テスト、GitHub Actions CI、Cloudflare Pages 向け静的ビルドに対応。',
  },
  {
    status: 'NEXT',
    active: false,
    title: 'Tauri v2 デスクトップ版 & 解析強化',
    detail: 'Windows / macOS / Linux の配布ビルド自動化、表記揺れ・文脈を考慮したノイズ検知の実装。',
  },
  {
    status: 'PLANNED',
    active: false,
    title: 'E2E 暗号化通信 & GPUI クライアント',
    detail: 'P2P / E2E 暗号化メッセージングの実装、および WebView レスなネイティブ UI への対応検討。',
  },
] as const;

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      {/* Top Navigation */}
      <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between border-b border-zinc-900">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
          <span className="text-sm font-bold tracking-[0.3em]">WIRER</span>
        </div>
        <nav className="flex items-center gap-6 text-[11px] tracking-widest text-zinc-400">
          <a href="#architecture" className="hidden sm:inline hover:text-white transition-colors">
            ARCHITECTURE
          </a>
          <a href="#roadmap" className="hidden sm:inline hover:text-white transition-colors">
            ROADMAP
          </a>
          <a
            href="https://github.com/TozanHD/WIRER"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GITHUB
          </a>
          <Link
            href="/try"
            className="border border-zinc-700 px-3 py-1.5 text-white hover:border-white hover:bg-white hover:text-black transition-colors"
          >
            TRY DEMO
          </Link>
        </nav>
      </header>

      <main className="w-full max-w-5xl mx-auto px-6">
        {/* Hero Section */}
        <section className="py-24 sm:py-32 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 border border-zinc-800 px-3 py-1 text-[10px] tracking-widest text-zinc-400">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
              PRE-RELEASE // RUST CORE v0.1
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-7xl font-bold tracking-[0.25em] leading-none">
                WIRER
              </h1>
              <p className="text-xs tracking-[0.2em] text-zinc-500 uppercase">
                Engineering &amp; Minimalist Communication
              </p>
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl font-sans">
              送る前の言葉を、端末内でそっと整える。
              <br />
              Rust コアで動く、超軽量・ミニマルなコミュニケーション基盤。
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/try"
                className="bg-white text-black px-6 py-3 text-xs font-bold tracking-widest hover:bg-zinc-200 transition-colors"
              >
                デモを試す →
              </Link>
              <a
                href="https://github.com/TozanHD/WIRER"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-zinc-800 px-6 py-3 text-xs tracking-widest text-zinc-300 hover:border-white hover:text-white transition-colors"
              >
                GITHUB REPO
              </a>
            </div>
          </div>

          {/* Minimal Signal Status Card */}
          <div className="border border-zinc-800 bg-zinc-900/30 p-8 relative overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <span className="text-[11px] text-zinc-500 tracking-widest">SIGNAL MONITOR</span>
              <span className="border border-emerald-500 text-emerald-500 px-2 py-0.5 text-[10px] tracking-widest">
                STABLE
              </span>
            </div>
            <div className="space-y-4">
              <div className="text-5xl font-bold tracking-tighter">100%</div>
              <div className="w-full h-px bg-zinc-800 relative">
                <div className="absolute top-0 left-0 h-full w-full bg-white" />
              </div>
              <p className="text-[11px] text-zinc-500 pt-2 leading-relaxed">
                &gt; core: wirer-core (no external deps)
                <br />
                &gt; runtime: Tauri v2 / Static Web
                <br />
                &gt; next: GPUI native client ready
              </p>
            </div>
            <div className="absolute bottom-4 right-4 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
          </div>
        </section>

        {/* Pillars Section */}
        <section id="architecture" className="py-16 border-t border-zinc-900 space-y-10">
          <div className="flex items-end justify-between">
            <h2 className="text-xs tracking-[0.3em] text-zinc-500">CORE PRINCIPLES</h2>
            <span className="text-[10px] tracking-widest text-zinc-600">01 — 03</span>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="border border-zinc-800 bg-zinc-950/60 p-6 space-y-4"
              >
                <div className="flex items-center justify-between text-[10px] tracking-widest text-zinc-500">
                  <span>{pillar.index}</span>
                  <span>{pillar.title}</span>
                </div>
                <h3 className="text-base font-bold text-white font-sans">{pillar.summary}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture Flow */}
        <section className="py-16 border-t border-zinc-900 space-y-8">
          <h2 className="text-xs tracking-[0.3em] text-zinc-500">ARCHITECTURE</h2>
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 sm:p-8 text-xs text-zinc-300 overflow-x-auto">
            <pre className="leading-relaxed">
{`crates/wirer-core (Pure Rust / UI-agnostic)
  ├── Tauri v2 Desktop & Mobile  → ネイティブ呼び出し（軽量・低メモリ）
  ├── Web Demo (/try)            → Cloudflare Pages 静的ホスティング
  └── Future GPUI Client         → コアを書き直さず UI 層のみ差し替え`}
            </pre>
          </div>
        </section>

        {/* Roadmap Section */}
        <section id="roadmap" className="py-16 border-t border-zinc-900 space-y-10">
          <h2 className="text-xs tracking-[0.3em] text-zinc-500">ROADMAP</h2>
          <div className="divide-y divide-zinc-900 border-y border-zinc-900">
            {ROADMAP.map((item) => (
              <div
                key={item.title}
                className="py-6 grid gap-3 sm:grid-cols-[120px_1fr] items-start"
              >
                <span
                  className={`inline-block w-fit border px-2 py-0.5 text-[10px] tracking-widest ${
                    item.active
                      ? 'border-emerald-500 text-emerald-500'
                      : 'border-zinc-700 text-zinc-500'
                  }`}
                >
                  {item.status}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-white font-sans">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto px-6 py-10 mt-12 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-widest text-zinc-600">
        <span>WIRER // OPEN PROTOTYPE</span>
        <div className="flex items-center gap-6">
          <Link href="/try" className="hover:text-white transition-colors">
            /TRY
          </Link>
          <a
            href="https://github.com/TozanHD/WIRER"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GITHUB
          </a>
        </div>
      </footer>
    </div>
  );
}