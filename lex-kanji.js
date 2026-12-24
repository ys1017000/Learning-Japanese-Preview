/* 📇 教材 の 索引（v134-p1、P2-01）：漢字（字 ごと。id は k:u＋16進）
   くわしい きまり は docs/P2-DETAIL.md §1。id は かえない・使い回さない（lex-ids.js が 台帳）。
   lv ＝ JLPT の 推奨 知識 レベル（null ＝ 保留・未確認。lvConf：high/mid/low/unchecked）。
   talkImp・talkWhen ＝ 日常 会話 での 重要度（core/high/mid/low）と 学習 時期（first/early/mid/later）。JLPT の レベル とは 別。talkSrc 'draft' は Claude の 下書き（レビュー 待ち）
   いま の ページ は この ファイル を 読まない（テスト と、これから 作る 関連 練習 だけ が 使う） */
(function () {
  const X = window.CJ_LEX = window.CJ_LEX || {};
  X.kanji = [
    { "id": "k:u98f2", "ch": "飲", "gloss": "drink", "lv": "n4", "lvSrc": "ref", "lvConf": "mid", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "飲", "ts": "fabdcda7" } ], "rel": { "w": [ "w000001", "w000023", "c000003", "c000004" ] }, "sig": "01fc8876" },
    { "id": "k:u7269", "ch": "物", "gloss": "thing", "lv": "n4", "lvSrc": "ref", "lvConf": "mid", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "物", "ts": "d05695e4" } ], "rel": { "w": [ "w000001" ] }, "sig": "6996c4f5" },
    { "id": "k:u6c34", "ch": "水", "gloss": "water", "lv": "n5", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "水", "ts": "ec8a60a8" } ], "rel": { "w": [ "w000002" ] }, "sig": "6fdeebd5" },
    { "id": "k:u8336", "ch": "茶", "gloss": "tea", "lv": "n4", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "茶", "ts": "3c8fba37" } ], "rel": { "w": [ "w000003", "w000005", "w000010", "c000004" ] }, "sig": "9bdd316e" },
    { "id": "k:u7d05", "ch": "紅", "gloss": "crimson", "lv": null, "lvSrc": null, "lvConf": "unchecked", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "紅", "ts": "dec66ef1" } ], "rel": { "w": [ "w000005" ] }, "sig": "a540889c" },
    { "id": "k:u725b", "ch": "牛", "gloss": "", "lv": "n4", "lvSrc": "ref", "lvConf": "mid", "talkImp": null, "talkWhen": null, "refs": [], "rel": { "w": [ "w000006" ] }, "sig": "b5f5fb05" },
    { "id": "k:u4e73", "ch": "乳", "gloss": "", "lv": null, "lvSrc": null, "lvConf": "unchecked", "talkImp": null, "talkWhen": null, "refs": [], "rel": { "w": [ "w000006" ] }, "sig": "97d7686d" },
    { "id": "k:u9152", "ch": "酒", "gloss": "alcohol", "lv": "n3", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "酒", "ts": "28f69f9b" } ], "rel": { "w": [ "w000009" ] }, "sig": "bb30e3a2" },
    { "id": "k:u62b9", "ch": "抹", "gloss": "rub, powder", "lv": null, "lvSrc": null, "lvConf": "unchecked", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "抹", "ts": "a6dff5f8" } ], "rel": { "w": [ "w000010" ] }, "sig": "c7ff7cc1" },
    { "id": "k:u4f1a", "ch": "会", "gloss": "meet", "lv": "n4", "lvSrc": "ref", "lvConf": "mid", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "会", "ts": "2e78b7b4" } ], "rel": { "w": [ "w000015" ] }, "sig": "69db92f3" },
    { "id": "k:u8a08", "ch": "計", "gloss": "measure, total", "lv": "n4", "lvSrc": "ref", "lvConf": "mid", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "計", "ts": "184a99bf" } ], "rel": { "w": [ "w000015" ] }, "sig": "86d38ba8" },
    { "id": "k:u76bf", "ch": "皿", "gloss": "", "lv": null, "lvSrc": null, "lvConf": "unchecked", "talkImp": null, "talkWhen": null, "refs": [], "rel": { "w": [ "w000017" ] }, "sig": "ac669641" },
    { "id": "k:u7bb8", "ch": "箸", "gloss": "", "lv": null, "lvSrc": null, "lvConf": "unchecked", "talkImp": null, "talkWhen": null, "refs": [], "rel": { "w": [ "w000019" ] }, "sig": "ca959956" },
    { "id": "k:u98df", "ch": "食", "gloss": "eat, food", "lv": "n5", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "食", "ts": "11fc18bc" } ], "rel": { "w": [ "w000024" ] }, "sig": "728d7681" },
    { "id": "k:u898b", "ch": "見", "gloss": "see, look", "lv": "n5", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "見", "ts": "167da2ca" } ], "rel": { "w": [ "c000005" ] }, "sig": "9d20d657" },
    { "id": "k:u9858", "ch": "願", "gloss": "wish, request", "lv": "n3", "lvSrc": "ref", "lvConf": "high", "talkImp": null, "talkWhen": null, "refs": [ { "f": "kanji", "k": "願", "ts": "f54f3c1b" } ], "rel": { "w": [ "c000006" ] }, "sig": "570975fe" }
  ];
})();
