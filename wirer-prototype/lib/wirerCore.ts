export type CoreBackend = 'rust-tauri' | 'browser-fallback';

interface TauriInternals {
  invoke: <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
}

declare global {
  interface Window {
    __TAURI_INTERNALS__?: TauriInternals;
  }
}

const NOISE_KEYWORDS = ['死ね', '消えろ'] as const;

export function detectCoreBackend(): CoreBackend {
  if (typeof window !== 'undefined' && window.__TAURI_INTERNALS__?.invoke) {
    return 'rust-tauri';
  }
  return 'browser-fallback';
}

function browserFallbackIntegrity(message: string): number {
  if (message.trim().length === 0) {
    return 0;
  }
  if (NOISE_KEYWORDS.some((word) => message.includes(word))) {
    return 20;
  }
  return 100;
}

/**
 * Tauri v2 上ではネイティブ Rust クレート `wirer-core` を呼び出し、
 * 通常ブラウザ単体でのプレビュー時は軽量なフォールバック実装を返す。
 */
export async function checkSignalIntegrity(message: string): Promise<{
  integrity: number;
  backend: CoreBackend;
}> {
  const internals =
    typeof window !== 'undefined' ? window.__TAURI_INTERNALS__ : undefined;

  if (internals?.invoke) {
    const integrity = await internals.invoke<number>('check_signal_integrity', {
      message,
    });
    return { integrity, backend: 'rust-tauri' };
  }

  return {
    integrity: browserFallbackIntegrity(message),
    backend: 'browser-fallback',
  };
}
