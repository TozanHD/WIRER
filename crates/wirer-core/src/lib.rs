//! WIRER の UI 非依存コアロジック。
//!
//! Tauri v2（デスクトップ/モバイル）、将来の GPUI クライアント、
//! および Wasm ビルドから共通利用できるように設計されている。

/// プロトタイプ用の簡易ノイズ（誹謗中傷）キーワード。
/// 本来はここに高度な解析アルゴリズムを実装していく。
const NOISE_KEYWORDS: &[&str] = &["死ね", "消えろ"];

/// 送信前メッセージの信号状態。
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SignalStatus {
    /// 未入力または空白のみ。
    Idle,
    /// ノイズ過多（整合性 50 未満）。
    NoiseDetected,
    /// 良好。
    Stable,
}

/// メッセージ解析結果。
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct SignalAnalysis {
    pub integrity: u8,
    pub status: SignalStatus,
}

/// メッセージを精査し、信号整合性（0〜100）と状態を返す。
pub fn analyze_message(message: &str) -> SignalAnalysis {
    // Unicode の空白（全角スペース含む）も含めて未入力判定を行う
    if message.trim().is_empty() {
        return SignalAnalysis {
            integrity: 0,
            status: SignalStatus::Idle,
        };
    }

    if NOISE_KEYWORDS.iter().any(|word| message.contains(word)) {
        return SignalAnalysis {
            integrity: 20,
            status: SignalStatus::NoiseDetected,
        };
    }

    SignalAnalysis {
        integrity: 100,
        status: SignalStatus::Stable,
    }
}

/// 送信前のメッセージを精査し、0〜100 の「信号整合性」を返す。
pub fn check_signal_integrity(message: &str) -> u8 {
    analyze_message(message).integrity
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn empty_and_whitespace_are_idle() {
        assert_eq!(check_signal_integrity(""), 0);
        assert_eq!(check_signal_integrity("   \t\n  "), 0);
        assert_eq!(check_signal_integrity("　　"), 0); // 全角スペース
        assert_eq!(analyze_message("").status, SignalStatus::Idle);
    }

    #[test]
    fn detects_noise_keywords() {
        let res = analyze_message("お前なんて死ね");
        assert_eq!(res.integrity, 20);
        assert_eq!(res.status, SignalStatus::NoiseDetected);

        let res2 = analyze_message("消えろ！");
        assert_eq!(res2.integrity, 20);
        assert_eq!(res2.status, SignalStatus::NoiseDetected);
    }

    #[test]
    fn normal_message_is_stable() {
        let res = analyze_message("おはよう、今日もよろしく！");
        assert_eq!(res.integrity, 100);
        assert_eq!(res.status, SignalStatus::Stable);
    }
}
