/* 📝 JLPT 形式 の 練習（v134-p2、P3b の 試作）：N5・📚 u9（飲み物・カフェ）だけ
   ・独自 作問 の 練習。公式 の 問題 では ない。問題 の 数・聴解 の 条件 は 公式 で 未確認（docs/P3-TECH-REVIEW.md §7）
   ・1問 ＝ ねらい の 教材 1つ（tgt）＋ 能力 1つ（sk）。読解・聴解・文章 の 文法 は 問題 そのもの の id を tgt に
   ・文 は {漢字|よみ}。[[…]] は ねらい の 語（下線、ふりがな なし）。自動 の 漢字 変換 は 使わない（qkit.js）
   ・問題 id は 変えない・使い回さない。中身 を 変えたら 新しい id（台帳 は lex-ids.js の Q。tests/qdata.test.js で 確かめる）
   ・文 の 組み立て（star）：order ＝ 正しい 並び、alts ＝ ほか に 自然 な 並び。★ に 入る もの が どの 並び でも 同じ で ある こと を テスト で 確かめる */
(function () {
  const FMT = {
    yomi: ['Kanji reading', '{漢字|かんじ}{読|よ}み'], hyoki: ['Writing (which kanji?)', '{表記|ひょうき}'], ctx: ['Word in context', '{文脈規定|ぶんみゃくきてい}'], para: ['Same meaning', '{言|い}い{換|か}え{類義|るいぎ}'],
    gram: ['Grammar form', '{文法形式|ぶんぽうけいしき}の{判断|はんだん}'], star: ['Sentence building (★)', '{文|ぶん}の{組|く}み{立|た}て'], text: ['Grammar in a text', '{文章|ぶんしょう}の{文法|ぶんぽう}'],
    rc: ['Reading', '{内容理解|ないようりかい}'], info: ['Finding information', '{情報検索|じょうほうけんさく}'],
    'lc-task': ['Listening: task', '{課題理解|かだいりかい}'], 'lc-point': ['Listening: key point', 'ポイント{理解|りかい}'], 'lc-say': ['Listening: what to say', '{発話表現|はつわひょうげん}'], 'lc-resp': ['Listening: quick reply', '{即時応答|そくじおうとう}']
  };
  const SEC = [
    { id: 'moji', icon: '🈶', t: ['Characters & words', '{文字|もじ}・{語彙|ごい}'], fmts: ['yomi', 'hyoki', 'ctx', 'para'] },
    { id: 'bunpo', icon: '🧩', t: ['Grammar', 'ぶんぽう'], fmts: ['gram', 'star', 'text'] },
    { id: 'dokkai', icon: '📖', t: ['Reading', '{読解|どっかい}'], fmts: ['rc', 'info'] },
    { id: 'chokai', icon: '🎧', t: ['Listening', '{聴解|ちょうかい}'], fmts: ['lc-task', 'lc-point', 'lc-say', 'lc-resp'] }
  ];
  const SK = { yomi: 'j:read', hyoki: 'j:write', ctx: 'j:ctx', para: 'j:para', gram: 'j:gram', star: 'j:order', text: 'j:text', rc: 'j:rc', info: 'j:info', 'lc-task': 'j:lc', 'lc-point': 'j:lc', 'lc-say': 'j:lc', 'lc-resp': 'j:lc' };
  const P = {   // 問題 の 指示
    yomi: ['How do you read the underlined word?', 'せん の ことば は どう よみますか。'],
    hyoki: ['How do you write the underlined word?', 'せん の ことば は どう かきますか。'],
    ctx: ['Choose the best word for (　).', '（　）に いちばん いい もの を えらんで ください。'],
    para: ['Choose the sentence with almost the same meaning.', 'だいたい おなじ いみ の ぶん を えらんで ください。'],
    gram: ['Choose the best word for (　).', '（　）に いちばん いい もの を えらんで ください。'],
    star: ['Which piece goes in ★?', '★ に はいる もの は どれ ですか。'],
    text: ['Choose the best word for (　) in the text.', 'ぶんしょう の（　）に いちばん いい もの を えらんで ください。'],
    rc: ['Read and answer.', 'よんで こたえて ください。'], info: ['Look at the information and answer.', 'じょうほう を みて こたえて ください。'],
    'lc-task': ['Listen, then answer.', 'きいて から こたえて ください。'], 'lc-point': ['Listen, then answer.', 'きいて から こたえて ください。'],
    'lc-say': ['Read the situation, listen to 1–3, and choose what to say.', 'ばめん を よんで、1〜3 を きいて、いう こと を えらんで ください。'],
    'lc-resp': ['Listen and choose the best reply (1–3).', 'きいて、いちばん いい へんじ を えらんで ください（1〜3）。']
  };
  const TABLE = [['カフェ みどり', ''], ['{月|げつ}〜{金|きん}', '10:00〜18:00'], ['{土|ど}', '11:00〜17:00'], ['{日|にち}', 'やすみ'], ['コーヒー', '300{円|えん}'], ['{抹茶|まっちゃ}ラテ', '450{円|えん}'], ['ケーキ', '400{円|えん}']];
  const Q = [
    // ---- 文字・語彙 ----
    { id: 'q:n5c-yomi-1', fmt: 'yomi', tgt: 'w000002', stem: 'のどが かわきました。[[水]]を {飲|の}みます。', opts: ['みず', 'みつ', 'すい', 'みす'], ans: 0,
      why: ['Here 水 is read みず.', 'ここ では {水|みず}は「«みず»」と よみます。'], wrong: { 2: ['すい is another reading of 水, used in words like 水曜日 (Wednesday).', '「«すい»」は {水曜日|すいようび} など の よみかた です。'] }, en: 'I am thirsty. I drink water.' },
    { id: 'q:n5c-yomi-2', fmt: 'yomi', tgt: 'w000003', stem: 'カフェで [[お茶]]を たのみました。', opts: ['おちゃ', 'おちや', 'おきゃ', 'おしゃ'], ans: 0,
      why: ['お茶 is おちゃ, with a small ゃ.', 'お{茶|ちゃ}は「«おちゃ»」。ちいさい「«ゃ»」です。'], wrong: { 1: ['ちや (big や) is a different sound from ちゃ.', '「«ちや»」（おおきい «や»）は「«ちゃ»」と ちがう おと です。'] }, en: 'I ordered tea at the café.' },
    { id: 'q:n5c-yomi-3', fmt: 'yomi', tgt: 'w000001', stem: '[[飲み物]]は {何|なに}に しますか。', opts: ['のみもの', 'のみもつ', 'いんもの', 'のみぶつ'], ans: 0,
      why: ['飲み物 is のみもの (飲む＋物).', '{飲|の}み{物|もの}は「«のみもの»」（{飲|の}む ＋ {物|もの}）。'], en: 'What will you have to drink?' },
    // v135-p2（S1-R3）：「飯みます・飲べます・食みます」は ない 語 → 送りがな「〜みます」の 実在 の 基本語 を 比べる 形 に。前 の id は q:n5c-hyoki-1b（その 前 は q:n5c-hyoki-1）
    { id: 'q:n5c-hyoki-1c', fmt: 'hyoki', tgt: 'w000023', stem: 'カフェで おちゃを [[のみます]]。', opts: ['飲みます', '読みます', '休みます', '住みます'], ans: 0,
      why: ['のみます is 飲みます (drink). The others are real words with the same ending: 読みます (read), 休みます (rest), 住みます (live).', '「«のみます»」は {飲|の}みます。ほか は おなじ「〜みます」の ことば：{読|よ}みます・{休|やす}みます・{住|す}みます。'], en: 'I drink tea at a café.' },
    // v135-p1（A-4）：形 の にた 字 を ふやした（{水|みず}・{氷|こおり}・{小|ちい}さい の 字・{木|き}）。前 の id は q:n5c-hyoki-2
    { id: 'q:n5c-hyoki-2b', fmt: 'hyoki', tgt: 'w000002', stem: 'つめたい [[みず]]を ください。', opts: ['水', '氷', '小', '木'], ans: 0,
      why: ['みず is 水. 氷 and 小 look a little like it.', '「«みず»」は {水|みず}です。{氷|こおり}・「{小|ちい}さい」の 字 は かたち が すこし にて います。'], wrong: { 1: ['氷 (こおり) means ice. It looks like 水 but has an extra dot.', '{氷|こおり}は「«こおり»」。{水|みず}に にて います が、てん が あります。'] }, en: 'Cold water, please.' },
    { id: 'q:n5c-ctx-1', fmt: 'ctx', tgt: 'w000023', stem: 'のどが かわきました。コーヒーを（　）。', opts: ['{飲|の}みます', '{読|よ}みます', '{見|み}ます', '{聞|き}きます'], ans: 0,
      why: ['You are thirsty, so you drink coffee.', 'のど が かわいた ので、コーヒー を {飲|の}みます。'], en: 'I am thirsty. I (drink) coffee.' },
    { id: 'q:n5c-ctx-2', fmt: 'ctx', tgt: 'w000014', stem: 'つめたい コーヒーが {飲|の}みたいです。（　）コーヒーを ください。', opts: ['アイス', 'ホット', 'メニュー', 'コップ'], ans: 0,
      why: ['Cold coffee is アイスコーヒー.', 'つめたい コーヒー は アイスコーヒー です。'], wrong: { 1: ['ホット is a hot drink.', 'ホット は あつい のみもの です。'] }, en: 'I want cold coffee. (Iced) coffee, please.' },
    // v135-p1（A-1）：「{店内|てんない}」の 言い換え は 会話 の 練習 へ。ここ は はじめ の 語「しずか」＝「うるさくない」に。前 の id は q:n5c-para-1
    { id: 'q:n5c-para-1b', fmt: 'para', tgt: 'w000080', stem: 'この カフェは [[しずか]]です。', opts: ['この カフェは うるさくないです。', 'この カフェは おおきくないです。', 'この カフェは たかくないです。', 'この カフェは あたらしくないです。'], ans: 0,
      why: ['しずか (quiet) means almost the same as うるさくない (not noisy).', '「しずか」は「うるさく ない」と だいたい おなじ いみ です。'], en: 'This café is quiet.' },
    { id: 'q:n5c-para-2', fmt: 'para', tgt: 'w000006', tgtRuby: true, stem: 'これは [[{牛乳|ぎゅうにゅう}]]です。', opts: ['これは ミルクです。', 'これは お{茶|ちゃ}です。', 'これは お{酒|さけ}です。', 'これは {水|みず}です。'], ans: 0,
      why: ['牛乳 is also called ミルク. When ordering drinks, the word ミルク is sometimes used.', '{牛乳|ぎゅうにゅう}は ミルク とも いいます。のみもの を ちゅうもん する ばめん では ミルク の ことば が つかわれる こと も あります。'], en: 'This is milk.' },
    // ---- 文法 ----
    { id: 'q:n5c-gram-1', fmt: 'gram', tgt: 'g:o', stem: 'すみません、コーヒー（　）ください。', opts: ['を', 'に', 'で', 'が'], ans: 0,
      why: ['Use を ＋ ください to ask for a thing. で goes with お願いします when you say your choice (ホットで お願いします).', 'もの を たのむ とき は「を ＋ ください」。えらんだ もの を いう とき は「で ＋ お{願|ねが}いします」（ホット で お{願|ねが}いします）。'],
      wrong: { 2: ['で ＋ ください is not used. Say コーヒーで お願いします (when choosing).', '「で ください」とは いいません。えらぶ とき は「コーヒー で お{願|ねが}いします」。'] }, en: 'Excuse me, coffee please.', card: { p: 'コーヒー を ください', en: 'Coffee, please.' } },
    { id: 'q:n5c-gram-2', fmt: 'gram', tgt: 'c000016', stem: 'わたしは コーヒー（　）します。', opts: ['に', 'を', 'で', 'が'], ans: 0,
      why: ['〜に します = "I\'ll have ~ / I choose ~".', '「〜に します」は えらぶ とき に いいます。'], en: 'I\'ll have coffee.', card: { p: 'わたし は コーヒー に します', c: 'わたし は コーヒー に する', en: 'I\'ll have coffee.' } },
    { id: 'q:n5c-star-1', fmt: 'star', type: 'star', tgt: 'w000011', pre: 'すみません、', pieces: ['メニュー', 'を', '{見|み}せて', 'ください'], order: [0, 1, 2, 3], alts: [], star: 2, post: '。',
      why: ['メニューを 見せて ください = "Please show me the menu." This is the usual word order.', '「メニュー を {見|み}せて ください」。ふつう の 語順 は これ です。'], en: 'Excuse me, please show me the menu.' },
    { id: 'q:n5c-star-2', fmt: 'star', type: 'star', tgt: 'c000002', pre: 'この', pieces: ['ケーキ', 'は', 'いくら', 'です'], order: [0, 1, 2, 3], alts: [], star: 2, post: 'か。',
      why: ['この ケーキは いくらですか = "How much is this cake?"', '「この ケーキ は いくら です か」。'], en: 'How much is this cake?' },
    { id: 'q:n5c-text-1', fmt: 'text', tgt: 'q:n5c-text-1', passage: 'きょうは {友達|ともだち}と カフェに {行|い}きました。わたしは お{茶|ちゃ}を {飲|の}みました。{友達|ともだち}（　）お{茶|ちゃ}を {飲|の}みました。', opts: ['も', 'を', 'で', 'に'], ans: 0,
      why: ['も = "also": my friend also drank tea.', '「も」＝ おなじ。{友達|ともだち}も お{茶|ちゃ}を {飲|の}みました。'], en: 'Today I went to a café with a friend. I drank tea. My friend (also) drank tea.' },
    { id: 'q:n5c-text-2', fmt: 'text', tgt: 'q:n5c-text-2', passage: 'カフェの ケーキは とても おいしかったです。（　）、また {行|い}きたいです。', opts: ['だから', 'でも', 'それから', 'じゃあ'], ans: 0,
      why: ['だから = "so": it was good, so I want to go again.', '「だから」＝ りゆう → けっか。おいしかった ので、また {行|い}きたい です。'], wrong: { 1: ['でも shows the opposite idea ("but").', '「でも」は はんたい の こと を いう とき です。'] }, en: 'The café\'s cake was very good. (So) I want to go again.' },
    // ---- 読解 ----
    { id: 'q:n5c-rc-1', fmt: 'rc', len: 'short', tgt: 'q:n5c-rc-1', passage: 'コーヒーは 300{円|えん}です。お{茶|ちゃ}は 200{円|えん}です。わたしは お{茶|ちゃ}を {買|か}いました。', stem: 'わたしは いくら はらいましたか。', opts: ['200{円|えん}', '300{円|えん}', '500{円|えん}', '100{円|えん}'], ans: 0,
      why: ['I bought tea, and tea is 200 yen.', 'お{茶|ちゃ}を {買|か}いました。お{茶|ちゃ}は 200{円|えん}です。'], en: 'Coffee is 300 yen. Tea is 200 yen. I bought tea. — How much did I pay?' },
    // v134-p7：q:n5c-rc-2 の 理由 が 合わなかった（1時 に しごと が おわる なら 2時 に 会える）→ 2時 まで しごと に。新しい id
    { id: 'q:n5c-rc-2b', fmt: 'rc', len: 'middle', tgt: 'q:n5c-rc-2b', passage: 'アンナさんへ\nあした、{駅|えき}の {前|まえ}の カフェで {会|あ}いませんか。わたしは ごご 2{時|じ}まで しごとが あります。2{時|じ}{半|はん}は どうですか。いっしょに {抹茶|まっちゃ}ラテを {飲|の}みましょう。\nゆい',
      stem: 'ゆいさんは {何時|なんじ}に {会|あ}いたいですか。', opts: ['2{時|じ}{半|はん}', '2{時|じ}', '1{時|じ}', '1{時|じ}{半|はん}'], ans: 0,
      why: ['Yui works until 2:00, so she suggests 2:30.', 'ゆいさん は 2{時|じ}まで しごと です。だから 2{時|じ}{半|はん}が いい です。'], en: 'A message from Yui: she works until 2:00. How about 2:30?' },
    { id: 'q:n5c-info-1', fmt: 'info', tgt: 'q:n5c-info-1', table: TABLE, stem: 'アンナさんは {土曜日|どようび}か {日曜日|にちようび}に {行|い}きたいです。いつ {行|い}けますか。',
      opts: ['{土曜日|どようび}の ごぜん 10{時|じ}', '{土曜日|どようび}の ごご 4{時|じ}', '{日曜日|にちようび}の ごぜん 11{時|じ}', '{日曜日|にちようび}の ごご 3{時|じ}'], ans: 1,
      why: ['Saturday is 11:00–17:00, so 4 p.m. is OK. Sunday is closed.', '{土曜日|どようび}は 11{時|じ}から 17{時|じ}。ごご 4{時|じ}は だいじょうぶ。{日曜日|にちようび}は やすみ です。'], en: 'When can Anna go (Saturday or Sunday)?' },
    { id: 'q:n5c-info-2', fmt: 'info', tgt: 'q:n5c-info-2', table: TABLE, stem: 'コーヒーと ケーキを ひとつずつ たのみます。いくらですか。', opts: ['700{円|えん}', '750{円|えん}', '850{円|えん}', '400{円|えん}'], ans: 0,
      why: ['Coffee 300 ＋ cake 400 ＝ 700 yen.', 'コーヒー 300{円|えん} ＋ ケーキ 400{円|えん} ＝ 700{円|えん}。'], en: 'One coffee and one cake. How much?' },
    // ---- 聴解（音声 は 機械 の 声。録音 が あれば 録音）----
    { id: 'q:n5c-lc-task', fmt: 'lc-task', tgt: 'q:n5c-lc-task',
      audio: { lines: [{ who: 'staff', s: 'いらっしゃいませ。ご{注文|ちゅうもん}は？' }, { who: 'woman', s: 'ホットコーヒーを ひとつ ください。' }, { who: 'staff', s: 'はい。' }, { who: 'woman', s: 'あ、すみません。やっぱり アイスに します。それと、ケーキも ください。' }], ask: '{女|おんな}の {人|ひと}は {何|なに}を {注文|ちゅうもん}しましたか。' },
      stem: '{女|おんな}の {人|ひと}は {何|なに}を {注文|ちゅうもん}しましたか。', opts: ['アイスコーヒーと ケーキ', 'ホットコーヒーと ケーキ', 'アイスコーヒーだけ', 'ホットコーヒーだけ'], ans: 0,
      why: ['She changed hot to iced (やっぱり アイスに します) and added cake (ケーキも).', '「やっぱり アイス に します」で ホット から アイス に かえました。「ケーキ も」と いいました。'], en: 'What did the woman order?' },
    { id: 'q:n5c-lc-point', fmt: 'lc-point', tgt: 'q:n5c-lc-point',
      audio: { lines: [{ who: 'staff', s: 'コーヒーは 300{円|えん}です。ミルクを {入|い}れると、350{円|えん}に なります。' }, { who: 'man', s: 'じゃあ、ミルクを {入|い}れて ください。' }], ask: '{男|おとこ}の {人|ひと}は いくら はらいますか。' },
      stem: '{男|おとこ}の {人|ひと}は いくら はらいますか。', opts: ['350{円|えん}', '300{円|えん}', '50{円|えん}', '650{円|えん}'], ans: 0,
      why: ['With milk it becomes 350 yen, and he asks for milk.', 'ミルク を {入|い}れる と 350{円|えん}。{男|おとこ}の {人|ひと}は ミルク を たのみました。'], en: 'How much will the man pay?' },
    { id: 'q:n5c-lc-say', fmt: 'lc-say', textOnly: true, tgt: 'q:n5c-lc-say',
      audio: { lines: [], optAudio: true },
      stem: '（カフェで）{店|みせ}の {中|なか}で コーヒーを {飲|の}みたいです。{店員|てんいん}に {何|なん}と {言|い}いますか。', opts: ['{店内|てんない}で お{願|ねが}いします。', '{持|も}ち{帰|かえ}りで お{願|ねが}いします。', 'いらっしゃいませ。'], ans: 0,
      why: ['店内 = inside the shop. 持ち帰り is "to go". いらっしゃいませ is what staff say.', '{店内|てんない}＝{店|みせ}の {中|なか}。{持|も}ち{帰|かえ}り は {持|も}って {帰|かえ}る こと。「いらっしゃいませ」は {店員|てんいん}の ことば です。'], en: 'You want to drink coffee in the shop. What do you say?' },
    // v135-p1（A-2）：採点 する 音声 は はじめ の やさしい 問い に。「お{召|め}し{上|あ}がり」は 会話 の 練習（☕ 場面）で 聞く。前 の id は q:n5c-lc-resp-1
    { id: 'q:n5c-lc-resp-1b', fmt: 'lc-resp', tgt: 'q:n5c-lc-resp-1b',
      audio: { lines: [{ who: 'staff', s: 'ここで {飲|の}みますか。' }], optAudio: true },
      opts: ['はい、ここで {飲|の}みます。', 'はい、どうぞ。', 'いいえ、どういたしまして。'], ans: 0,
      why: ['The staff asks if you will drink it here. はい、ここで 飲みます = "Yes, I\'ll drink it here."', '「ここ で {飲|の}みます か」＝ {店|みせ}の {中|なか}で {飲|の}む か。「はい、ここ で {飲|の}みます」と こたえます。'], en: 'Staff: "Will you drink it here?"' },
    { id: 'q:n5c-lc-resp-2', fmt: 'lc-resp', tgt: 'q:n5c-lc-resp-2',
      audio: { lines: [{ who: 'friend', s: '{何|なに} {飲|の}む？' }], optAudio: true },
      opts: ['アイスコーヒーに する。', 'コーヒーは おいしいよ。', 'うん、{飲|の}もう。'], ans: 0,
      why: ['The friend asks which drink you\'ll have. 〜に する = "I\'ll have ~" (casual).', '「{何|なに} {飲|の}む？」＝ なに を {飲|の}む か。「〜に する」で こたえます。'], en: 'Friend: "What are you having?"' }
  ];
  Q.forEach(q => { q.sk = SK[q.fmt]; q.prompt = P[q.fmt]; if (q.type === 'star') q.ans = q.order[q.star]; if (!q.type) q.type = 'choice'; q.lv = 'n5'; q.scene = 'cafe'; q.unit = 'u9'; });
  window.CJ_JLPT = { FMT, SEC, SK, P, Q, LEVELS: [{ id: 'n5', ready: true, units: ['u9'] }, { id: 'n4', ready: false }, { id: 'n3', ready: false }] };
  /* v135-p1：テーマ。☕ カフェ（u9）が さいしょ。ほか の テーマ は jlpt-data-n5-*.js が THEMES に 足す（jlpt.html?t=food など。知らない テーマ は カフェ）。CJ_JLPT.Q は 前 と 同じ（カフェ） */
  window.CJ_JLPT.THEMES = [{ id: 'cafe', icon: '☕', unit: 'u9', tn: ['Café', 'カフェ'], t: ['N5 · Café & drinks (trial)', 'N5・カフェ と {飲|の}み{物|もの}（ためし）'],
    note: ['Uses the words of Course unit "Drinks & café". Some basic N5 words outside the theme also appear.', 'コース の「{飲|の}み{物|もの} と カフェ」の ことば を つかいます。テーマ の そと の N5 の きほん の ことば も でます。'], Q }];
  window.CJ_JLPT.theme = id => window.CJ_JLPT.THEMES.find(x => x.id === id) || window.CJ_JLPT.THEMES[0];
})();
