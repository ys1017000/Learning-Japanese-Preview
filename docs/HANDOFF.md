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

## 次のClaude作業：技術レビューのみ（P1-01〜04）
対象：docs/DESIGN.md v0.2、REQUIREMENTS.md、PHASE0-SURVEY.md、STATUS.md、DECISIONS.md。必要に応じ既存コードと公式資料を読む。結果はdocs/TECH-REVIEW.md（新規）とSTATUSに記録。Q-1〜7ごとに可否・リスク・代替案、保存容量・互換性・既存ID・音声・PWA・回帰試験計画を記載。追加調査の出典と未確認事項を明記。完了条件：各Qへの回答とP1-01〜03の結果または未確認理由、実装候補ファイルと試験計画。禁止：アプリコード、本番、英語版、.github、Refresh、データ形式変更。実装・大規模変更は本人承認後に別HANDOFFで指示する。
