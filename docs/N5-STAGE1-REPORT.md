# N5 段階1（v135-p1）報告：🍽️ 食べもの・外食 ＋ ☕ カフェ の 小修正

作成：2026-12-28 / Claude。プレビューだけ（本番・英語版・.github・Refresh はさわっていない）。
承認：HANDOFF「最新のClaude作業：段階1実装承認（2026-12-28）」、N5-NEXT §5–6、MATERIAL-REVIEW-U9 §5、P3-DESIGN §9。

## 1. やったこと（短く）
- 🍽️ 食べもの（📚 u8 ＋ 🗣️ s4）の テーマ を足した：会話6場面、関連表現10問（選ぶ3・並べる3・言う4）、ニュアンス5問、JLPT形式22問（独自作問）
- ☕ カフェ の 小修正 A-1〜A-9 と追加指摘3件（下の §4）。中身を変えた問題・場面は新しい id、古い id は台帳 RETIRED_Q
- 5秒の⏱：説明の文を「言うことが分かったら5秒くらいで。もっとかかっても間違いではありません（時間は記録しません）」に。記録・評価は前と同じく使わない
- 新しいページは作っていない。保存の形（cj_rec・バックアップ形式8）、ユニット・レッスンの id、★・解放・飛び級・旧SRS は変えていない

## 2. テーマ の えらび方（小さな設計と URL）
- 同じページ（talk.html・jlpt.html）で、データの「テーマ」を切りかえる。テーマはデータ側の一覧 `CJ_TALK.THEMES`・`CJ_JLPT.THEMES`（さいしょ＝☕ カフェ）。食べものは新しいファイル `talk-data-food.js`・`jlpt-data-n5-food.js` が一覧に足す
- URL：テーマは `?t=food`、画面は前と同じ `#…`。**前の URL はぜんぶカフェのまま**
  | URL | 出るもの |
  |---|---|
  | talk.html・talk.html#cafe・#rel・#review | ☕ カフェ（前と同じ） |
  | talk.html?t=food（#cafe・#rel・#review） | 🍽️ 食べもの |
  | talk.html#scene=cd:food-… | ?t がなくても食べものの場面（場面の id でテーマを探す。URL は ?t=food#scene=… に直る） |
  | jlpt.html・jlpt.html#sec=moji など | ☕ カフェ（前と同じ） |
  | jlpt.html?t=food（#sec=…） | 🍽️ 食べもの |
  | ?t=知らない名前 | ☕ カフェ（URL もカフェに直す。エラーなし） |
- 画面：一覧のいちばん上に「☕ カフェ／🍽️ たべもの」の小さいボタン。押しても履歴は増えない（戻るで前のページへ）。場面のタブの名前は「(テーマの絵) 場面」
- 前の形（`CJ_TALK.SCENES`・`CJ_JLPT.Q` など）はカフェのまま残した（ほかのページ・テストが読むため）
- 正答率（JLPT の各分野）：テーマごとに数える。カフェは「ほかのテーマの教材を除く」で数えるので、**前の版の問題（いま使っていない id）の記録もいままでどおり数える**（`QK.stats(skills, tgts, notTgts)`、引数なしは前と同じ）
- 入口：📚 u8 のレッスン結果 → 「もっとつかう」3つ（talk.html?t=food#rel・talk.html?t=food#cafe・jlpt.html?t=food）。🗣️ s4 の結果 → talk.html?t=food#cafe。u9・s3 の入口は前と同じ。ホームの入口はそのまま（カフェで開き、上のボタンで食べものへ）
- 会話・JLPT は任意練習なので、コースでまだ開いていないユニットでも開ける（★・解放にはかかわらない。前と同じ）

## 3. 棚卸し（u8 の 40語・s4 の 15文）
### 3-1 索引（lex-n5.js）に足したもの
- u8 の40語：w000034〜w000073（台帳から発行）。参照は コース（u8.lN）と、words にちょうど1つある語は words も
- 場面で使うことば：w000074〜w000079（おすすめ・苦手・二人・一人・いただきます・ごちそうさま。コースのほかのユニットにある語はその参照、ないものは isNew）、c000017〜c000024（表現）
- ☕ カフェ A-1 のねらい：w000080 しずか（u16.l3 を参照）
- 前からある共通の語（メニュー w000011・お会計 w000015・食べる w000024・払う w000032・これをください c000001・いくらですか c000002・お会計をお願いします c000008）は、scene に food を足しただけ（scene は署名に入らないので id・sig は同じ）
- **レベル**：アプリの words の値を写しただけ（lvSrc app、lvConf unchecked）。値がない・2つある（やさい：野菜 n3／やさい n5）ものは保留（null）。焼肉 の n3 は アプリが字のレベルから計算した値で、JLPT のレベルとしては根拠が弱い（要レビュー）。**保留を勝手に確定していない**
- talkImp・talkWhen は Claude の下書き（talkSrc draft）
- 語義：アイス は カフェの w000014「iced (drink)」と u8 の「ice cream」で意味がちがうので別の id（w000068）

| id | 語 | かな | 品詞 | 語義 | lv（根拠） | talkImp/When | 参照 |
|---|---|---|---|---|---|---|---|
| w000011 | メニュー | メニュー | noun | menu | 保留 | core/first | u9.l2 |
| c000001 | これをください | これをください | phrase | this one, please | 保留 | core/first | u9.l2 |
| c000002 | いくらですか | いくらですか | phrase | how much is it? | 保留 | core/first | u9.l2 |
| w000015 | お会計 | おかいけい | noun | the bill | 保留 | high/early | u9.l2＋words |
| w000024 | 食べる | たべる | verb | to eat | n5（app） | core/first | u9.l3 |
| w000032 | 払う | はらう | verb | to pay | 保留 | high/early | 新（isNew） |
| c000008 | お会計をお願いします | おかいけいをおねがいします | expression | the bill, please | 保留 | high/early | 新（isNew） |
| w000034 | ごはん | ごはん | noun | rice / meal | n5（app） | core/early | u8.l1 |
| w000035 | パン | パン | noun | bread | n5（app） | mid/mid | u8.l1 |
| w000036 | 肉 | にく | noun | meat | n5（app） | high/early | u8.l1＋words |
| w000037 | 魚 | さかな | noun | fish | n5（app） | high/early | u8.l1＋words |
| w000038 | 卵 | たまご | noun | egg | n5（app） | high/early | u8.l1 |
| w000039 | 朝ごはん | あさごはん | noun | breakfast | n4（app） | mid/mid | u8.l1＋words |
| w000040 | 昼ごはん | ひるごはん | noun | lunch | n4（app） | mid/mid | u8.l1＋words |
| w000041 | 晩ごはん | ばんごはん | noun | dinner | 保留 | mid/mid | u8.l1 |
| w000042 | 果物 | くだもの | noun | fruit | n5（app） | mid/mid | u8.l2 |
| w000043 | りんご | りんご | noun | apple | 保留 | mid/mid | u8.l2 |
| w000044 | みかん | みかん | noun | mandarin orange | 保留 | mid/mid | u8.l2 |
| w000045 | いちご | いちご | noun | strawberry | 保留 | mid/mid | u8.l2 |
| w000046 | バナナ | バナナ | noun | banana | 保留 | mid/mid | u8.l2 |
| w000047 | ぶどう | ぶどう | noun | grapes | 保留 | mid/mid | u8.l2 |
| w000048 | 桃 | もも | noun | peach | 保留 | mid/mid | u8.l2 |
| w000049 | すいか | すいか | noun | watermelon | 保留 | mid/mid | u8.l2 |
| w000050 | 野菜 | やさい | noun | vegetables | 保留 | high/early | u8.l3＋words |
| w000051 | にんじん | にんじん | noun | carrot | 保留 | mid/mid | u8.l3 |
| w000052 | 玉ねぎ | たまねぎ | noun | onion | 保留 | mid/mid | u8.l3 |
| w000053 | じゃがいも | じゃがいも | noun | potato | 保留 | mid/mid | u8.l3 |
| w000054 | トマト | トマト | noun | tomato | 保留 | mid/mid | u8.l3 |
| w000055 | キャベツ | キャベツ | noun | cabbage | 保留 | mid/mid | u8.l3 |
| w000056 | きのこ | きのこ | noun | mushroom | 保留 | mid/mid | u8.l3 |
| w000057 | 大根 | だいこん | noun | daikon radish | 保留 | mid/mid | u8.l3 |
| w000058 | すし | すし | noun | sushi | 保留 | high/early | u8.l4 |
| w000059 | ラーメン | ラーメン | noun | ramen | 保留 | high/early | u8.l4 |
| w000060 | おにぎり | おにぎり | noun | rice ball | 保留 | mid/mid | u8.l4 |
| w000061 | てんぷら | てんぷら | noun | tempura | 保留 | mid/mid | u8.l4 |
| w000062 | みそ汁 | みそしる | noun | miso soup | 保留 | mid/mid | u8.l4 |
| w000063 | 焼肉 | やきにく | noun | Japanese BBQ | n3（app） | mid/mid | u8.l4＋words |
| w000064 | 豆腐 | とうふ | noun | tofu | 保留 | mid/mid | u8.l4 |
| w000065 | 弁当 | べんとう | noun | boxed lunch | 保留 | mid/mid | u8.l4 |
| w000066 | ケーキ | ケーキ | noun | cake | 保留 | mid/mid | u8.l5 |
| w000067 | チョコレート | チョコレート | noun | chocolate | 保留 | mid/mid | u8.l5 |
| w000068 | アイス | アイス | noun | ice cream | 保留 | mid/mid | u8.l5 |
| w000069 | お菓子 | おかし | noun | sweets / snacks | n5（app） | mid/mid | u8.l5 |
| w000070 | 甘い | あまい | adj-i | sweet | n5（app） | high/early | u8.l5 |
| w000071 | 辛い | からい | adj-i | spicy | n5（app） | high/early | u8.l5 |
| w000072 | しょっぱい | しょっぱい | adj-i | salty | 保留 | mid/mid | u8.l5 |
| w000073 | おいしい | おいしい | adj-i | tasty | n5（app） | core/early | u8.l5 |
| w000074 | おすすめ | おすすめ | noun | recommendation | 保留 | high/early | 新（isNew） |
| w000075 | 苦手 | にがて | adj-na | not good with, don't really like | 保留 | high/early | 新（isNew） |
| w000076 | 二人 | ふたり | counter | two people | 保留 | core/first | u26.l2 |
| w000077 | 一人 | ひとり | counter | one person, alone | 保留 | core/first | u26.l2 |
| w000078 | いただきます | いただきます | expression | said before eating | 保留 | core/first | u3.l4 |
| w000079 | ごちそうさま | ごちそうさま | expression | said after eating | 保留 | core/first | u3.l4 |
| c000017 | 二人です | ふたりです | phrase | (we are) two people | 保留 | core/first | 新（isNew） |
| c000018 | おすすめは何ですか | おすすめはなんですか | phrase | what do you recommend? | 保留 | high/early | 新（isNew） |
| c000019 | ラーメンを一つください | ラーメンをひとつください | phrase | one ramen, please | 保留 | core/first | 新（isNew） |
| c000020 | 辛いものは苦手です | からいものはにがてです | phrase | I'm not good with spicy food | 保留 | high/early | 新（isNew） |
| c000021 | 卵は食べられません | たまごはたべられません | phrase | I can't eat eggs | 保留 | high/early | 新（isNew） |
| c000022 | 〜が食べたい | 〜がたべたい | collocation | want to eat ~ | 保留 | core/early | 新（isNew） |
| c000023 | 〜はどう？ | 〜はどう？ | collocation | how about ~? (casual suggestion) | 保留 | high/early | 新（isNew） |
| c000024 | おいしかったです | おいしかったです | phrase | it was delicious | 保留 | high/early | 新（isNew） |


### 3-2 s4 の 15文 と 場面 の 対応（s4 の文は変えていない）
| s4 | 文 | 使った場面・問題 |
|---|---|---|
| l1 | 二人です | 👥 cd:food-seat（答え）、関連 r:food-futari |
| l1 | メニューをください | 📋 cd:food-menu（こんどは） |
| l1 | おすすめは何ですか | 📋 cd:food-menu、関連 r:food-osusume、JLPT star-2 |
| l1 | これをふたつください | 🍜 cd:food-order（こんどは：これを一つ） |
| l1 | お会計をおねがいします | 😋 cd:food-after（こんどは）、聴解 lc-say |
| l2 | お腹がすきました | 👫 cd:food-friend（友だちのせりふ）、関連 r:food-taberu |
| l2 | 何が食べたいですか | 👫 cd:food-friend、ニュアンス n:food-tabetai |
| l2 | 焼肉はどうですか | 👫 cd:food-friend（こんどは）、ニュアンス n:food-dou |
| l2 | 辛いものは苦手です | 🌶️ cd:food-cant、関連 r:food-nigate、JLPT star-1、ニュアンス n:food-nigate |
| l2 | イタリアンが食べたいです | （型だけ：〜が食べたい。JLPT gram-1・関連 r:food-tabetai） |
| l3 | いただきます | 関連 r:food-itadakimasu、ニュアンス n:food-itadaki |
| l3 | ごちそうさまでした | 関連 r:food-gochisou |
| l3 | お腹いっぱいです | （今回は使っていない） |
| l3 | すごくおいしかったです | 😋 cd:food-after（話す）、ニュアンス n:food-oishikatta、JLPT gram-2 |
| l3 | 今日は私が払います | （今回は使っていない） |

### 3-3 食べもの の 問題 の 一覧
- 場面（cd:food-…）：👥 なんにん（seat）／📋 メニュー・おすすめ（menu）／🍜 ちゅうもん（order）／🌶️ にがて・たべられない（cant）／👫 ともだち と きめる（friend）／😋 たべた あと・おかいけい（after）。どれも 知る→答えを選ぶ→話す→こんどは の4問、話す問題には相手・ていねいさ・伝えることの指示（手本は指示に入れない）
- 関連 10問：r:food-taberu・r:food-nigate・r:food-oishikatta（選ぶ）／r:food-futari・r:food-hitotsu（別解：一つ ラーメンを ください も正解）・r:food-tabetai（並べる）／r:food-osusume・r:food-tamago・r:food-itadakimasu・r:food-gochisou（言う）
- ニュアンス 5問：n:food-tabetai（食べたい／食べます）・n:food-nigate（苦手／嫌い／まずい）・n:food-oishikatta（おいしかった／おいしい）・n:food-itadaki（いただきます／ごちそうさま）・n:food-dou（友だちへの提案／店員の言い方）
- JLPT 22問（q:n5f-…）：文字語彙 8（読み 魚・肉、表記 魚・肉、文脈 おいしい・からい、言い換え ばんごはん・くだもの）／文法 6（が食べたい・おいしかった・★2・文章2）／読解 4（短文・手紙・メニュー表2）／聴解 4（課題・ポイント・発話・即時応答）
- 気をつけたこと：アレルギーと「苦手」を分けて説明。アプリは食べものの安全を確かめられないと書いた（r:food-tamago・cd:food-cant の指示）。「失礼」と決めつけない。数をそろえるための不自然な問題は作っていない
- 注意（要レビュー）：表記の字の候補（鳥・黒・角／内・円・同）は N5 ではない字もある（形の似た字として使った）。読み・表記が 魚・肉 の2語ずつになっている（u8 に N5 の字の語が少ないため）

## 4. ☕ カフェ の 小修正（前 → 後）
| 項目 | 前 | 後 | id |
|---|---|---|---|
| A-1 言い換え | 店内で飲みます＝店の中で飲みます | この カフェは しずかです＝うるさくないです | q:n5c-para-1 → **q:n5c-para-1b**（ねらい w000080） |
| A-2 即時応答 | 店内でお召し上がりですか | ここで飲みますか → はい、ここで飲みます | q:n5c-lc-resp-1 → **q:n5c-lc-resp-1b**（お召し上がりは会話の場面で聞く） |
| A-3 ★の説明 | この並びだけが自然です | ふつうの語順はこれです | q:n5c-star-1（説明は署名に入らない＝id 同じ） |
| A-4 表記 | お茶／お花／お金／お酒（意味のちがう語） | のみます：飲みます／飯みます／飲べます／食みます | q:n5c-hyoki-1 → **q:n5c-hyoki-1b**（ねらい 飲む） |
| A-4 表記 | 水／氷／木／火 | 水／氷／小／木（形の似た字） | q:n5c-hyoki-2 → **q:n5c-hyoki-2b** |
| A-5 牛乳 | カフェではミルクということが多い | 牛乳はミルクとも言います。注文する場面ではミルクの語が使われることもあります | q:n5c-para-2（説明だけ＝id 同じ） |
| A-6 友だち | 手本「アイスコーヒーにする。そっちは？」だけ | ＋「…ゆいは？」「…何にする？」 | 場面 cd:cafe-friend-2 → **cd:cafe-friend-3** |
| 追加1 友だち こんどは | 紅茶にする。そっちは？（ホットの指定なし） | ホットの紅茶にする／あたたかい紅茶にする | 同上（指示どおりの手本に直しただけ＝同じ力、why wording） |
| A-7 持ち帰り | 指示「店内ですか」 | ＋（ていねいに言うと「店内でお召し上がりですか」） | r:mochikaeri（指示は署名に入らない） |
| A-8 水 | 指示「a glass of water」 | 指示は量を言わない＋セルフサービスの店もある。手本「お水を一杯ください／お水ください」はそのまま | r:mizu-ippai（指示だけ） |
| A-9 聞き返し | 評価そのまま | 説明を足した：店員には「すみません、もう一度お願いします」が安心、「もう一回いい？」も通じるがくだけた言い方 | n:again-2（why は署名に入らない） |
| 追加2 | まいあさ コーヒーを（ ）（見ます も入りうる） | のどが かわいたので、カフェで コーヒーを（ ） | r:coffee-nomu → **r:coffee-nomu-2** |
| 追加3 | 「砂糖なしで、とも言えます」 | ミルクだけ＝ミルクはいる・砂糖はいらない。砂糖なしで は砂糖のことだけでミルクがいるかは伝わらない | 場面 cd:cafe-pref → **cd:cafe-pref-2**（同じ力、why note） |
| TASK 12 | v134-p8 の文 | P3-DESIGN §9 の表に合わせた（例：店内 say「店員から店内で飲むか聞かれました。店の中で飲むと丁寧に伝えましょう」） | 指示は署名に入らない |
| ついで | 「店員を よんで」が漢字モードで「読んで」 | {呼|よ}んで と書いた（r:kaikei の指示。前からの間違い） | 指示だけ |
- 同じ力（D-014）：cd:cafe-friend-3 → cd:cafe-friend-2 → cd:cafe-friend の**3世代**、cd:cafe-pref-2 → cd:cafe-pref。Can-do は前の id の回答もまとめて読む。**前の記録は書きかえていない**
- 選んで答える問題（JLPT・関連）は正解の条件が変わるので「同じ力」にはつながない（新しい問題として始まる。前の記録は消えずに残る）
- 前の id はすべて台帳 RETIRED_Q（by・v・why つき）に残した。使い回し禁止はテストで確認

## 5. 変えたファイル
- 新：talk-data-food.js、jlpt-data-n5-food.js、tests/p10.test.py
- 変更：talk-data.js（カフェ小修正・TASK・THEMES）、jlpt-data-n5.js（カフェ小修正・THEMES・P を外に出す）、talk.html・jlpt.html（テーマの切りかえ・URL）、qkit.js（ふりがなの読みを全テーマから、stats の絞りこみ）、course.html（u8 の入口）、speak.html（s4 の入口）、lex-n5.js・lex-ids.js（索引・台帳）、i18n.js（3キー＋⏱の文）、news-data.js（1件）、common.js・sw.js（v135-p1、precache に新しい2ファイル）、tests/（qdata.test.js をテーマ全部の点検に、lex.test.js に u8、run.sh に p10）

## 6. テスト
- 結果は §8（全部のテストの数）。新しい tests/p10.test.py：URL（前の URL・新しい URL・知らないテーマ・ない場面）、テーマの切りかえと履歴、6場面を最後まで（4問の記録・ヒントの旗・Can-do）、条件の表10とおり×6場面＝カフェと同じ判定、テーマごとの正答率（前の版の記録も数える）、戻る・←・🏠（やめない／やめる）、u8・s4 の結果画面のリンク、まだ始めていない人、3言語×4色×320px、漢字モードの読みまちがい、オフライン、バックアップ形式8・置きかえ・容量いっぱい、二重押し・⏱で失敗にしない・マイクがない端末・台本
- qdata.test.js：テーマ全部の問題を、id・台帳の署名・ねらい・能力・選択肢の重複・★の位置・別解・答えの漏れ・指示に手本が入らない・同じ力 で点検（前のカフェだけの数の判定はテーマごとに）。食べものの数（JLPT 形式ごと、関連 3/3/4、ニュアンス5）と カフェ小修正 A-1〜A-9・追加3件の確認
- lex.test.js：u8 の40語がすべて索引にある

## 7. 確かめられないこと
- 本物の声・マイク・iPhone／Android の実機（テストはにせの読み上げ・にせの音声認識）。マイクを断ったときの実機の動き
- 機械の声で「何名様」「お一つ」などがどう聞こえるか
- 教材の自然さ・レベルの最終判断（ChatGPT と本人のレビュー待ち）、WORD-PICTURES §6・§8 の絵のレビュー（今回はしていない）

## 8. 全部 の テスト の 結果（2026-12-28、`sh tests/run.sh`）
| テスト | 結果 |
|---|---|
| rec.test.js | 37 OK / 0 NG |
| lex.test.js | 17 OK / 0 NG |
| qdata.test.js | 78 OK / 0 NG |
| pics.test.js | 7 OK / 0 NG |
| pages.test.py | 29 OK / 0 NG |
| p3.test.py | 124 OK / 0 NG |
| p5.test.py | 50 OK / 0 NG |
| p6.test.py | 14 OK / 0 NG |
| p7.test.py | 30 OK / 0 NG |
| p8.test.py | 57 OK / 0 NG |
| p9.test.py | 11 OK / 0 NG |
| p10.test.py（新） | 75 OK / 0 NG |
| **合計** | **529 OK / 0 NG** |
- 1回目の全体実行で p3・p5・p7・p8 が止まった：テストが前の場面の id（cd:cafe-pref・cd:cafe-friend-2）の画面のボタンを押していたため（アプリの不具合ではない）。テストの id を新しい id（cd:cafe-pref-2・cd:cafe-friend-3）に直し、p7 に3世代の確認を足して、4つを実行しなおした（上の数）。前の id の Can-do を読むテスト（p7 CD-3・CD-4）はそのまま通る

## 9. 実機チェック（OK／NG を書いてください）
iPhone で古い表示なら、アプリを閉じて開き直してください。プレビューの右上の版が **v135-p1** になっているか先に確認。

| # | 入口 | タップの順 | 答えの例 | OK の条件 | NG の例 |
|---|---|---|---|---|---|
| ① | ホーム → 🗣️はなす などの「☕ カフェ会話」のタイル | 開く → 上の「☕ カフェ」「🍽️ たべもの」を交互に押す → ☕ に戻す | — | ☕ でカフェの6場面、🍽️ で食べものの6場面（👥📋🍜🌶️👫😋）。押しても戻るボタンの回数は増えない。前の「カフェ会話」の入口はそのまま開ける | 片方しか出ない／場面がまざる／戻るが何回も必要 |
| ② | 📚 コース → 🍙 たべもの（u8）のレッスンを1つ最後まで | 結果画面の「もっとつかう」→ 🔗 関連表現 → もどる → 🍽️ 会話でつかう → もどる → 📝 JLPT | — | 3つとも食べもの（上の 🍽️ が選ばれている）。★・地図・つぎのレッスンはいつもどおり。u9 の結果は ☕ のまま | カフェが開く／★が変わる |
| ③ | 🗣️ スピーキング → 🍜 ごはん（s4）のレッスンを最後まで | 結果画面の「つぎ（自由）：レストランの店員に答える」 | — | 食べものの場面の一覧が開く。s3 の結果には ☕ のリンク（前と同じ） | リンクがない／カフェが開く |
| ④ | 会話 → 🍽️ → 🌶️ にがて・たべられない | ▶ → 🔊で聞く → 意味を選ぶ → 答えを選ぶ →（話す）💡ヒントを押す → 声に出す → 自己評価 →（こんどは）声に出す → 自己評価 | 話す：「辛いものは苦手です」こんどは：「すみません、卵は食べられません」 | 4問で結果。⏱ は5秒をこえると色が変わるだけで、勝手に次へ進まない・失敗にならない。指示に答えの文が書いてない。ヒントを押すとき手本が出る。途中で端末の戻る →「やめない」で練習のまま | 5秒で失敗になる／指示に答えがそのまま書いてある |
| ⑤ | JLPT → 🍽️ | 🈶 文字・語彙 → 🧩 ぶんぽう（★）→ 📖 読解（メニューの表）→ 🎧 聴解 をそれぞれ数問 | ★：わたしは 辛い もの ★が 苦手 です → 「が」 | 問題が食べもの（魚・肉・ばんごはん・ラーメン など）。表がはみ出さない。☕ にもどすとカフェの数（📊）は変わっていない | カフェの問題が出る／数がまざる |
| ⑥ | 会話 → 🍽️ → 🔗 関連表現 →「並べる」 | 片を押して並べる → 置いた片を押して1つもどす → 置いた片をドラッグで入れかえ → ✔ | 一つ ラーメンを ください も ✔ になる | 押した片だけもどる。ドラッグで入れかわる。別の自然な並びも正解 | ぜんぶ消える／別解が ✖ |
| ⑦ | 🌐 で English・ひらがな・漢字 | ① と ④ を各言語で | — | 説明が切れない・はみ出さない。漢字で「店員を読んで」のような変な漢字がない（「呼んで」） | 変な漢字・{ } が見える |
| ⑧ | 会話 → 🍽️ → 👫 ともだち と きめる | 2問答える → 🏠 →「やめない」→ 練習のまま → 端末の戻る →「やめる」→ 場面 → 一覧の ◔ などの印 | — | 答えた2問だけ記録（印が ○ から変わる）。もう一度最後までやると ● になる | ホームまで飛ぶ／記録が二重 |
| ⑨ | 会話 → 🍽️ のどれか（マイクのある端末で）／機内モード | 🎙️ → 「マイクを許可しない」→ 自己評価で進む／一度開いたあと機内モードで talk・JLPT の 🍽️ を開く | — | マイクを断っても止まらない。オフラインでも 🍽️ の一覧と問題が出る（声は端末の声） | 止まる／真っ白 |
