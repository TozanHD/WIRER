'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  checkSignalIntegrity,
  type CoreBackend,
} from '../../lib/wirerCore';

export default function TryPage() {
  const [inputText, setInputText] = useState('');
  const [integrity, setIntegrity] = useState<number | null>(null);
  const [backend, setBackend] = useState<CoreBackend | null>(null);
  const [coreError, setCoreError] = useState(false);

  const hasInput = inputText.trim().length > 0;

  useEffect(() => {
    let cancelled = false;

    if (!hasInput) {
      return;
    }

    const analyze = async () => {
      try {
        const result = await checkSignalIntegrity(inputText);
        if (!cancelled) {
          setIntegrity(result.integrity);
          setBackend(result.backend);
          setCoreError(false);
        }
      } catch (e) {
        console.error('Failed to invoke WIRER core:', e);
        if (!cancelled) {
          setCoreError(true);
        }
      }
    };

    analyze();

    return () => {
      cancelled = true;
    };
  }, [inputText, hasInput]);

  const displayedIntegrity = hasInput ? integrity : null;
  const isNoiseDetected =
    hasInput && displayedIntegrity !== null && displayedIntegrity < 50;

  const statusBadge = (() => {
    if (coreError) {
      return {
        label: 'CORE ERROR',
        className: 'border-red-500 text-red-500',
      };
    }
    if (!hasInput) {
      return {
        label: 'IDLE',
        className: 'border-zinc-700 text-zinc-400',
      };
    }
    if (isNoiseDetected) {
      return {
        label: 'NOISE DETECTED',
        className: 'border-red-500 text-red-500 animate-pulse',
      };
    }
    return {
      label: 'STABLE',
      className: 'border-emerald-500 text-emerald-500',
    };
  })();

  const backendLabel =
    backend === 'rust-tauri' ? 'RUST CORE (TAURI)' : 'RUST CORE READY';

  return (
    <div className="flex flex-col min-h-screen bg-black text-white font-mono">
      <nav className="w-full max-w-4xl mx-auto px-6 py-6 flex items-center justify-between text-[10px] tracking-widest text-zinc-500">
        <Link href="/" className="hover:text-white transition-colors">
          ← WIRER
        </Link>
        <span>INTERACTIVE DEMO</span>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg space-y-12">
          {/* Header */}
          <header className="text-center space-y-2">
            <h1 className="text-5xl font-bold tracking-[0.3em] text-white">WIRER</h1>
            <p className="text-[10px] text-zinc-500 tracking-widest uppercase">
              Engineering &amp; Minimalist Communication
            </p>
          </header>

          {/* Wire-Face / Signal Monitor */}
          <div className="border border-zinc-800 p-8 bg-zinc-900/30 backdrop-blur-md relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs text-zinc-500 tracking-tighter">SIGNAL STATUS</span>
              <div className={`px-2 py-0.5 text-[10px] border ${statusBadge.className}`}>
                {statusBadge.label}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="text-6xl font-bold tracking-tighter">
                {displayedIntegrity !== null ? `${displayedIntegrity}%` : '--%'}
              </div>
              <div className="w-full h-px bg-zinc-800 relative">
                <div
                  className={`absolute top-0 left-0 h-full transition-all duration-500 ${isNoiseDetected ? 'bg-red-600' : 'bg-white'}`}
                  style={{ width: `${displayedIntegrity ?? 0}%` }}
                />
              </div>
            </div>

            {/* 装飾の赤ドット（Nothingスタイル） */}
            <div className="absolute bottom-4 right-4 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
          </div>

          {/* Input Area */}
          <div className="space-y-4">
            <textarea
              className="w-full h-40 bg-transparent border-b border-zinc-800 p-4 focus:outline-none focus:border-white transition-colors resize-none text-lg leading-relaxed placeholder:text-zinc-700"
              placeholder="Type your message here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="flex justify-between text-[10px] text-zinc-600 tracking-widest">
              <span>{backendLabel}</span>
              <span>{inputText.length} CHARS</span>
            </div>
          </div>

          {/* Wire-Face Advice */}
          <footer className="text-center h-4">
            {coreError && (
              <p className="text-red-500 text-xs">
                Failed to communicate with WIRER core.
              </p>
            )}
            {!coreError && isNoiseDetected && (
              <p className="text-red-500 text-xs animate-bounce">
                Caution: Wire-Face detected emotional noise.
              </p>
            )}
          </footer>
        </div>
      </main>
    </div>
  );
}
