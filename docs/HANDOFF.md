# 引き継ぎ

## Phase 0（完了：2026-12-24 Claude）
- 結果：[PHASE0-SURVEY.md](PHASE0-SURVEY.md)。STATUS.md・REQUIREMENTS.md も更新
- 変えたファイル：docs/ だけ（アプリのコード・本番・英語版・.github は変更なし）
- 未確認：iPhone 実機、音声（読み上げ・音声認識）

## ChatGPT へ
- PHASE0-SURVEY.md をレビューし、まちがい・足りない調査があれば REQUIREMENTS.md に書く
- 全体設計（基礎学習・会話・JLPT・文化の連携）を DESIGN.md に。REQUIREMENTS.md の Q-1〜Q-7 も設計で決める
- Claude に実装を頼むときは、このファイルに「要件ID・対象ファイル・さわらないファイル・テスト・完了条件」を書く

## Claude へ（次の作業の前に）
- AGENTS.md → CLAUDE.md → docs/STATUS.md → DECISIONS.md → DESIGN.md → このファイルの順に読む
- 承認のない実装はしない。Refresh は押さない（docs が消える）
