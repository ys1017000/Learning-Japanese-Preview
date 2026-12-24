/* 📇 教材 の 索引（v134-p1、P2-01）：文法（機能 ごと）
   くわしい きまり は docs/P2-DETAIL.md §1。id は かえない・使い回さない（lex-ids.js が 台帳）。
   lv ＝ JLPT の 推奨 知識 レベル（null ＝ 保留・未確認。lvConf：high/mid/low/unchecked）。
   talkImp・talkWhen ＝ 日常 会話 での 重要度（core/high/mid/low）と 学習 時期（first/early/mid/later）。JLPT の レベル とは 別。talkSrc 'draft' は Claude の 下書き（レビュー 待ち）
   いま の ページ は この ファイル を 読まない（テスト と、これから 作る 関連 練習 だけ が 使う） */
(function () {
  const X = window.CJ_LEX = window.CJ_LEX || {};
  X.grammar = [
    { "id": "g:o", "gloss": "object marker を", "fn": "object", "lv": "n5", "lvSrc": "app", "lvConf": "unchecked", "talkImp": "core", "talkWhen": "first", "talkSrc": "draft", "refs": [ { "f": "courseg", "u": "g3", "l": "l1", "ts": "82497944" } ], "rel": { "w": [], "c": [] }, "sig": "1bb3076e" },
    { "id": "g:kudasai", "gloss": "～ください (please give me / please do)", "fn": "request", "lv": "n5", "lvSrc": "app", "lvConf": "unchecked", "talkImp": "core", "talkWhen": "first", "talkSrc": "draft", "refs": [ { "f": "pattern", "id": "kudasai", "ts": "b233c4df" } ], "rel": { "w": [], "c": [] }, "sig": "3d558a16" }
  ];
})();
