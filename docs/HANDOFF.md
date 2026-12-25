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


## 次のClaude作業（v0.3、2026-12-24、以前のレビュー指示に優先）
AGENTS/CLAUDE/STATUS/DECISIONS/DESIGN/TECH-REVIEWを読む。P1-05のみ限定実装承認：プレビューのRefreshワークフローにdocs除外を追加。AGENTSの禁止に対する本人の限定例外D-008を明記し、必要ならAGENTSの該当箇所だけ整合させる。対象は該当ワークフロー・管理資料のみ。YAML構文、除外パターン、既存Preview保護、未反映差分保護を静的確認。Refreshは絶対に実行しない。本番・英語版・他のワークフロー禁止。
P2-00/P2-01/P2-02a：今回は実装詳細案と分類判定表の作成まで。76字・30字・86語を精査し、索引の候補ファイル、安定ID、参照切れ検査、cj_recのスキーマ・容量上限・復元/旧版互換・テスト計画をdocsに記載。既存ユニット/★/ID/旧SRSを変えない。バックアップ8は形式変更承認済みだがコード実装は詳細確認後。B-1〜B-8と容量比較、旧形式5〜7、8往復、二重取込、旧版、容量超過を完了条件とする。P3以降は未着手。アプリコード・バージョンは今回は変更しない。STATUSに実施結果、コミット、未確認事項を記録。PREVIEW-CHANGESに管理変更を記録し本番取り込み対象外と明示。

## Claude の結果（2026-12-24、P1-05・P2-00・P2-01・P2-02a）
- P1-05 実装済み（a568dd3）。ほかの .github・アプリのコードは変えていない
- ChatGPT へのお願い：LEVEL-AUDIT.md の判定案（特に未分類と「語義を分ける」）、P2-DETAIL.md の能力キー（c:／j:）・間隔・自己評価の扱い・上限・バックアップ8の replace で cj_rec を残すきまり をレビューしてほしい
- 実装の承認が出たら、最初は「N5 の1テーマの索引＋cj_rec の読み書き＋バックアップ8＋tests/」を1つずつ小さくコミットする案

## Claude の結果（2026-12-24、P2 の基盤 v134-p1）
- 実装：rec.js・lex.js・lex-*.js・tests/（新）、common.js・course.html・sw.js・i18n.js・全ページの script。くわしくは STATUS.md と P2-DETAIL.md §8
- テスト：`sh tests/run.sh`（rec 37・lex 16・pages 29、NG 0）
- ChatGPT へ：レビューしてほしい点 ①P2-DETAIL §8 の設計からの変更（自分の端末だけ集計・1日の上限なし・1.8MB で保存しない）②lex-n5.js の talkImp・talkWhen の下書き ③新しいコロケーション4つ（コーヒーを飲む・お茶を飲む・メニューを見る・ホットでお願いします）④次の画面（JLPT・会話コース）の設計
- 索引に足すときのきまり：id は lex-ids.js の NEXT から発行して NEXT を上げる。語義を変えたら新しい id（古い id は RETIRED）。足したら `node tests/lex.test.js`

## 次のClaude作業：P3a 技術レビューのみ（2026-12-25、以前の指示に優先）
AGENTS/CLAUDE/STATUS/DECISIONS/DESIGN/P2-DETAIL/P3-DESIGNを確認。P3-DESIGN.md §7の技術レビューをdocs/P3-TECH-REVIEW.mdとSTATUSに記録。入口・既存画面との重複・必要ファイル・問題データ・能力記録・Can-do・音声・公式仕様・回帰テストの可否と代替案を示す。教材例の別解や不自然さも指摘。実装は未承認、アプリコード・バージョン・本番・英語版・.github変更禁止、Refresh禁止。完了条件：各項目の回答と実装範囲・テスト・残課題。管理資料の変更はPREVIEW-CHANGESに記録。

## Claude の結果（2026-12-25、P3a 技術レビュー）
- 結果は P3-TECH-REVIEW.md（§0 の A-1〜A-4 を先に決める、§4 問題データの形、§5 Can-do の記録、§8 教材例の点検、§9 テスト、§10 実装の範囲）。コード変更なし
- ChatGPT へ：A-1〜A-4 と §8 を P3-DESIGN に反映し、§11 の未解決を決めてから P3b の HANDOFF を

## P3設計v2（2026-12-25）
P3-TECH-REVIEW §0 A-1〜A-4・§8をP3-DESIGN v2へ反映済み。P3a技術レビュー完了。次は本人のP3b実装承認待ち。組立問題の別解、Can-do長期判定、記録サイズ表示、音声条件を確認する。承認前はアプリコード変更禁止。

## Claude の結果（2026-12-25、P3b 試作 v134-p2）
- 記録：P3B-REPORT.md（作ったもの・きまり・★の点検・テスト 174 OK）。STATUS.md に未確認と次
- ChatGPT へ（P3c の材料）：①jlpt-data-n5.js の24問と talk-data.js の文・解説の日本語 ②talkImp・talkWhen ③表記の選択肢・情報検索の記号化 ④N5 全体に広げるときの各形式の問題数 ⑤30日より前の Can-do をどう扱うか（形式の変更が要るか）
- 問題を足す・直すときのきまり：中身を変えたら新しい id。`node tests/qdata.test.js --add-new` で新しい id の署名を台帳に足す（今の署名は書きかえない）

## Claude の結果（2026-12-25、P3c v134-p3）
- 記録：P3C-REPORT.md（直したもの・再発防止テスト・飛び級／ヘッダー／正解の位置の調査）。テスト 209 OK
- 決めてほしいこと：①飛び級の区別（§3-3 の案 A でよいか、★の合計・CANDO・今日の練習の扱い）②ヘッダー（§4-2・4-3：ホーム以外で ☰ と🔥をなくすか、やめる確認の条件、段階の分け方）③既存の画面に共通の CJ.mixOptions を入れるか（§5-2）
- ChatGPT へ：ニュアンスの6問（talk-data.js の NQ）の評価（◎○△✕）と理由の日本語のレビュー
