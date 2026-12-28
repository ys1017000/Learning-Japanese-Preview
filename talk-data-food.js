/* 🍽️ 場面 会話 と 関連 表現（v135-p1、N5-NEXT 段階1）：食べもの・外食（📚 u8 ＋ 🗣️ s4）
   ・カフェ（talk-data.js）と 同じ 形。CJ_TALK.THEMES に 足す（talk.html?t=food）。カフェ の データ は 変えない
   ・場面 の 記録 は cj_rec の 項目 id「cd:food-…」：c:know／c:recall／c:speak／c:use（カフェ と 同じ きまり）
   ・スピーキング の s4（🍜 ごはん／Eating out）の 文 は 変えない・作り直さない。ここ は「店員・ともだち の ことば を 聞いて 答える」「条件 を かえて 言う」
   ・アレルギー など 食べられない もの：この アプリ は 食べもの の 安全 を 確かめられない。「苦手（すき では ない）」と「食べられない」を 分けて 教える
   ・5秒 の バー は 目安 だけ（記録 しない・評価 を 変えない） */
(function () {
  const T = window.CJ_TALK; if (!T || !T.THEMES) return;
  const S4 = 'speak.html#go=s4|';
  const SCENES = [
    { id: 'cd:food-seat', icon: '👥', t: ['How many people?', 'なんにん？'], s4: 'l1',
      sit: ['At the entrance of a restaurant. The staff asks how many people.', 'みせ の いりぐち で、{店員|てんいん} が なんにん か ききます。'],
      dlg: [{ who: 'staff', s: 'いらっしゃいませ。{何名様|なんめいさま}ですか。' }, { who: 'me', s: '{二人|ふたり}です。' }, { who: 'staff', s: 'こちらへ どうぞ。' }],
      know: { line: 'いらっしゃいませ。{何名様|なんめいさま}ですか。', opts: [['How many people?', 'なんにん ですか？'], ['Have you decided your order?', 'ちゅうもん は きまりましたか？'], ['Is it for here?', 'みせ の なか で たべますか？'], ['How will you pay?', 'どう はらいますか？']], ans: 0,
        why: ['何名様 is a very polite way to say 何人 (how many people). You only need to understand it.', '「{何名様|なんめいさま}」は「{何人|なんにん}」の とても ていねい な いいかた です。わかれば いい です。'] },
      resp: { cue: '{何名様|なんめいさま}ですか。', opts: ['{二人|ふたり}です。', '{二|ふた}つです。', '{二時|にじ}です。', 'ごちそうさまでした。'], ans: 0, ok: [0],
        why: ['To count people, use 一人, 二人, 三人.', 'ひと を かぞえる とき は「{一人|ひとり}・{二人|ふたり}・{三人|さんにん}」。'], wrong: { 1: ['二つ is for counting things, not people.', '「{二|ふた}つ」は もの を かぞえる とき の ことば です。'] } },
      say: { prompt: ['Tell them: three people.', '3にん と いって ください。'], cue: { who: 'staff', s: '{何名様|なんめいさま}ですか。' }, model: ['{三人|さんにん}です。', '{三人|さんにん}で お{願|ねが}いします。'] },
      use: { prompt: ['New situation: you are alone.', 'こんど は：ひとり。'], cue: { who: 'staff', s: '{何名様|なんめいさま}ですか。' }, model: ['{一人|ひとり}です。', '{一人|ひとり}で お{願|ねが}いします。'] } },
    { id: 'cd:food-menu', icon: '📋', t: ['Menu & recommendations', 'メニュー・おすすめ'], s4: 'l1',
      sit: ['You sit down. You want to know what is good in this restaurant.', 'せき に すわりました。この みせ の おすすめ を しりたい です。'],
      dlg: [{ who: 'me', s: 'すみません、おすすめは {何|なん}ですか。' }, { who: 'staff', s: 'ラーメンが {人気|にんき}です。' }, { who: 'me', s: 'じゃあ、それを ください。' }],
      know: { line: 'ラーメンが {人気|にんき}です。', opts: [['Ramen is popular.', 'ラーメン が にんき です。'], ['Ramen is sold out.', 'ラーメン は もう ありません。'], ['Ramen is spicy.', 'ラーメン は からい です。'], ['Ramen is cheap.', 'ラーメン は やすい です。']], ans: 0,
        why: ['人気 = popular. Staff often answer with this when you ask for a recommendation.', '「{人気|にんき}」＝ たくさん の ひと が すき。おすすめ を きく と よく きく ことば です。'] },
      resp: { prompt: ['You want to know what the staff recommends. What do you say?', '{店員|てんいん} の おすすめ を しりたい です。なんと いいますか。'], opts: ['すみません、おすすめは {何|なん}ですか。', 'すみません、{何名様|なんめいさま}ですか。', 'いただきます。', 'ごちそうさまでした。'], ans: 0, ok: [0],
        why: ['おすすめは何ですか = What do you recommend? 何名様ですか is what the staff say.', '「おすすめ は {何|なん} です か」で おすすめ を ききます。「{何名様|なんめいさま} です か」は {店員|てんいん} の ことば です。'] },
      say: { prompt: ['Ask what they recommend.', 'おすすめ を きいて ください。'], model: ['すみません、おすすめは {何|なん}ですか。', 'おすすめは {何|なん}ですか。'] },
      use: { prompt: ['New situation: ask to see the menu.', 'こんど は：メニュー を みたい。'], model: ['すみません、メニューを {見|み}せて ください。', 'メニューを お{願|ねが}いします。', 'すみません、メニュー ください。'] } },
    { id: 'cd:food-order', icon: '🍜', t: ['Ordering', 'ちゅうもん'], s4: 'l1',
      sit: ['You have decided. You call the staff and order.', 'きまりました。{店員|てんいん} を {呼|よ}んで ちゅうもん します。'],
      dlg: [{ who: 'me', s: 'すみません。' }, { who: 'staff', s: 'はい、ご{注文|ちゅうもん}は お{決|き}まりですか。' }, { who: 'me', s: 'ラーメンを {一|ひと}つ ください。' }, { who: 'staff', s: 'ラーメンを お{一|ひと}つですね。' }],
      know: { line: 'ラーメンを お{一|ひと}つですね。', opts: [['One ramen, right?', 'ラーメン を ひとつ ですね？'], ['Two ramen, right?', 'ラーメン を ふたつ ですね？'], ['Ramen is popular.', 'ラーメン が にんき です。'], ['Anything to drink?', 'のみもの は？']], ans: 0,
        why: ['The staff repeats your order to check it. お一つ is a polite 一つ.', '{店員|てんいん} が ちゅうもん を たしかめます。「お{一|ひと}つ」は「{一|ひと}つ」の ていねい な いいかた。'] },
      resp: { cue: 'ご{注文|ちゅうもん}は お{決|き}まりですか。', opts: ['ラーメンを {一|ひと}つ ください。', 'ラーメンが {人気|にんき}です。', '{一人|ひとり}です。', 'ごちそうさまでした。'], ans: 0, ok: [0],
        why: ['Food ＋ を ＋ number ＋ ください. お願いします is also fine.', 'たべもの ＋ を ＋ かず ＋ ください。「お{願|ねが}いします」でも いい です。'] },
      say: { prompt: ['Order two ramen.', 'ラーメン を 2つ。'], cue: { who: 'staff', s: 'ご{注文|ちゅうもん}は お{決|き}まりですか。' }, model: ['ラーメンを {二|ふた}つ お{願|ねが}いします。', 'ラーメンを {二|ふた}つ ください。', 'ラーメン {二|ふた}つ お{願|ねが}いします。'] },
      use: { prompt: ['New situation: point at the menu and order one.', 'こんど は：メニュー を ゆびさして 1つ。'], cue: { who: 'staff', s: 'ご{注文|ちゅうもん}は お{決|き}まりですか。' }, model: ['これを {一|ひと}つ ください。', 'これを {一|ひと}つ お{願|ねが}いします。', 'これ {一|ひと}つ ください。'] } },
    // v135-p2（S1-R2）：答え を 選ぶ 問題 に「からい もの は すき では ない」と 条件 を 書いた（「じゃあ、それを ください」も 通じる 場合 が あった）。前 の id は cd:food-cant
    { id: 'cd:food-cant-2', icon: '🌶️', t: ['What you can\'t eat', 'にがて・たべられない'], s4: 'l2',
      sit: ['The staff asks about spice. Tell them what you don\'t like or can\'t eat.', '{店員|てんいん} が からさ を ききます。にがて な もの・たべられない もの を つたえます。'],
      dlg: [{ who: 'staff', s: '{辛|から}くても {大丈夫|だいじょうぶ}ですか。' }, { who: 'me', s: 'すみません、{辛|から}いものは {苦手|にがて}です。' }, { who: 'staff', s: 'では、{辛|から}くない ものに しますね。' }],
      know: { line: '{辛|から}くても {大丈夫|だいじょうぶ}ですか。', opts: [['Is spicy OK for you?', 'からくても いいですか？'], ['Is it delicious?', 'おいしい ですか？'], ['Is it sweet?', 'あまい ですか？'], ['Are you full?', 'おなか いっぱい ですか？']], ans: 0,
        why: ['〜ても大丈夫ですか = Is it OK even if ~?', '「〜ても {大丈夫|だいじょうぶ} です か」＝ 〜でも いい です か。'] },
      resp: { prompt: ['The staff asks: "Is spicy OK for you?" You don\'t like spicy food. What do you answer?', '{店員|てんいん}：「{辛|から}くても {大丈夫|だいじょうぶ} です か」。あなた は からい もの が すき では ありません。なんと こたえますか。'],
        opts: ['すみません、{辛|から}いものは {苦手|にがて}です。', 'はい、{大丈夫|だいじょうぶ}です。', 'はい、{辛|から}いです。', 'いただきます。'], ans: 0, ok: [0],
        wrong: { 1: ['はい、大丈夫です means spicy is OK for you — the opposite of what you want to say.', '「はい、{大丈夫|だいじょうぶ} です」は「からくても いい」と いう いみ に なります。'] },
        why: ['苦手です = "I\'m not good with it" — a soft way to say you don\'t like it. If you really can\'t eat something (like an allergy), say 食べられません clearly.', '「{苦手|にがて} です」は「すき では ない」を やわらかく いう ことば。ほんとう に たべられない とき（アレルギー など）は「{食|た}べられません」と はっきり いいます。'] },
      say: { prompt: ['Say you don\'t like spicy food.', 'からい もの は すき では ない。'], cue: { who: 'staff', s: '{辛|から}くても {大丈夫|だいじょうぶ}ですか。' }, model: ['{辛|から}いものは {苦手|にがて}です。', 'すみません、{辛|から}いのは {苦手|にがて}です。'] },
      use: { prompt: ['New situation: you can\'t eat egg.', 'こんど は：たまご が だめ。'], cue: { who: 'staff', s: 'これには {卵|たまご}が {入|はい}って いますが、{大丈夫|だいじょうぶ}ですか。' }, model: ['すみません、{卵|たまご}は {食|た}べられません。', '{卵|たまご}は {食|た}べられないです。'] } },
    { id: 'cd:food-friend', icon: '👫', t: ['Deciding with a friend', 'ともだち と きめる'], s4: 'l2',
      sit: ['With a friend. You decide what to eat. Casual talk.', 'ともだち と なに を たべる か きめます。ふつう の はなしかた です。'],
      dlg: [{ who: 'friend', s: 'お{腹|なか} すいた。{何|なに} {食|た}べたい？' }, { who: 'me', s: 'おすしが {食|た}べたいな。' }, { who: 'friend', s: 'いいね。' }],
      know: { line: '{何|なに} {食|た}べたい？', opts: [['What do you want to eat?', 'なに が たべたい？'], ['What did you eat?', 'なに を たべた？'], ['Where shall we go?', 'どこ に いく？'], ['Is it good?', 'おいしい？']], ans: 0 },
      resp: { cue: '{何|なに} {食|た}べたい？', opts: ['おすしが {食|た}べたいな。', 'おすしを ください。', 'おすしが {食|た}べたいですか。', 'ごちそうさま。'], ans: 0, ok: [0],
        why: ['〜が食べたい = I want to eat ~. な makes it soft and casual. を ください is for the staff.', '「〜が {食|た}べたい」で たべたい もの を いいます。「な」で やわらかく。「〜を ください」は {店員|てんいん} に いう ことば です。'], wrong: { 1: ['This is for asking the staff, not for answering a friend.', 'これ は {店員|てんいん} に たのむ とき の ことば です。'] } },
      say: { prompt: ['Say you want ramen, and ask your friend.', 'ラーメン が いい。ともだち にも きく。'], cue: { who: 'friend', s: '{何|なに} {食|た}べたい？' }, model: ['ラーメンが {食|た}べたいな。{何|なに} {食|た}べたい？', 'ラーメンが いいな。そっちは？', 'ラーメン {食|た}べたい。{何|なに}が いい？'] },
      use: { prompt: ['New situation: suggest yakiniku.', 'こんど は：やきにく を ていあん。'], cue: { who: 'friend', s: 'うーん、{何|なに}に しよう。' }, model: ['{焼肉|やきにく}は どう？', '{焼肉|やきにく}に しない？', '{焼肉|やきにく}、どう？'] } },
    // v135-p2（S1-R6）：「お会計 ください」も 自然 な 別解 として 手本 に。前 の id は cd:food-after
    { id: 'cd:food-after-2', icon: '😋', t: ['After eating & the bill', 'たべた あと・おかいけい'], s4: 'l3',
      sit: ['You have finished eating. The staff comes to your table.', 'たべおわりました。{店員|てんいん} が テーブル に きます。'],
      dlg: [{ who: 'staff', s: 'お{味|あじ}は いかがでしたか。' }, { who: 'me', s: 'おいしかったです。' }, { who: 'me', s: 'すみません、お{会計|かいけい} お{願|ねが}いします。' }],
      know: { line: 'お{味|あじ}は いかがでしたか。', opts: [['How did you like the taste?', 'あじ は どうでしたか？'], ['Would you like some more?', 'もっと いりますか？'], ['How many people?', 'なんにん ですか？'], ['Is spicy OK for you?', 'からくても いいですか？']], ans: 0,
        why: ['いかがでしたか is a polite どうでしたか (How was it?).', '「いかが でした か」は「どう でした か」の ていねい な いいかた。'] },
      resp: { cue: 'お{味|あじ}は いかがでしたか。', opts: ['おいしかったです。', 'おいしかったですか。', 'いただきます。', '{辛|から}いものは {苦手|にがて}です。'], ans: 0, ok: [0],
        why: ['The staff asks about the meal you finished (でしたか), so answer in the past: おいしかったです.', '「いかが でした か」と おわった こと を きかれた ので、「おいしかった です」と こたえます。'] },
      say: { prompt: ['Say it was very good.', 'とても よかった と いって ください。'], cue: { who: 'staff', s: 'お{味|あじ}は いかがでしたか。' }, model: ['とても おいしかったです。', 'すごく おいしかったです。'] },
      use: { prompt: ['New situation: ask for the bill.', 'こんど は：かいけい を たのむ。'], model: ['すみません、お{会計|かいけい} お{願|ねが}いします。', 'お{会計|かいけい}を お{願|ねが}いします。', 'すみません、お{会計|かいけい} ください。'] } }
  ];
  const ASK = { know: ['Listen: what is being asked or said?', 'きいて：なに を きいて いますか（いって いますか）。'], resp: ['What do you answer?', 'なんと こたえますか。'] };
  // 🎯 話す 問題 の 指示（カフェ と 同じ きまり：場面・相手・伝える こと・ていねいさ。手本 の 文 は 入れない。内容 の 署名 に 入れない）
  const TASK = {
    'cd:food-seat': { to: 'staff', tone: 'polite',
      say: ['The staff asks how many people. Politely tell them there are three of you.', '{店員|てんいん} に なんにん か きかれました。3にん だ と ていねい に つたえましょう。'],
      use: ['This time you came alone. Politely tell the staff.', 'こんど は ひとり で きました。{店員|てんいん} に ていねい に つたえましょう。'] },
    'cd:food-menu': { to: 'staff', tone: 'polite',
      say: ['You want to know what is good in this restaurant. Politely ask the staff.', 'この みせ で なに が いい か しりたい です。{店員|てんいん} に ていねい に ききましょう。'],
      use: ['This time there is no menu on the table. Politely ask the staff for one.', 'こんど は テーブル に メニュー が ありません。{店員|てんいん} に ていねい に たのみましょう。'] },
    'cd:food-order': { to: 'staff', tone: 'polite',
      say: ['Your friend wants ramen too. Politely order ramen for two.', 'ともだち も ラーメン が いい です。{店員|てんいん} に ていねい に 2つ ちゅうもん しましょう。'],
      use: ['This time you don\'t know the name of the dish. Point at the menu and politely order one.', 'こんど は りょうり の なまえ が わかりません。メニュー を ゆびさして、ていねい に 1つ ちゅうもん しましょう。'] },
    'cd:food-cant-2': { to: 'staff', tone: 'polite',
      say: ['The staff asks if spicy food is OK. You don\'t really like spicy food. Tell them politely.', '{店員|てんいん} に からい もの で いいか きかれました。からい もの は あまり すき では ありません。ていねい に つたえましょう。'],
      use: ['This time the dish has egg in it, and you can\'t eat egg. Tell the staff politely. (For allergies, also check with the restaurant yourself.)', 'こんど は りょうり に たまご が はいって います。あなた は たまご を たべる こと が できません。ていねい に つたえましょう。（アレルギー の とき は、みせ にも じぶん で たしかめましょう）'] },
    'cd:food-friend': { to: 'friend', tone: 'casual',
      say: ['Your friend asks what you want to eat. Answer casually: ramen. Then ask your friend too.', 'ともだち に たべたい もの を きかれました。ラーメン と くだけた いいかた で こたえて、ともだち にも ききましょう。'],
      use: ['This time your friend can\'t decide. Casually suggest yakiniku (Japanese BBQ).', 'こんど は ともだち が きめられません。やきにく を くだけた いいかた で ていあん しましょう。'] },
    'cd:food-after-2': { to: 'staff', tone: 'polite',
      say: ['The staff asks how the food was. Politely say it was very good.', '{店員|てんいん} に あじ を きかれました。とても よかった と ていねい に つたえましょう。'],
      use: ['You want to pay now. Call the staff and politely ask for the bill.', 'もう はらいたい です。{店員|てんいん} を {呼|よ}んで、ていねい に かいけい を たのみましょう。'] }
  };
  function sceneSteps(sc, first) {
    const k = TASK[sc.id] || {};
    return [
      { id: sc.id + '/know', type: 'choice', tgt: sc.id, sk: 'c:know', prompt: ASK.know, audio: { lines: [{ who: (sc.dlg.find(l => l.s === sc.know.line) || sc.dlg[0]).who, s: sc.know.line }] }, optsTx: sc.know.opts, opts: sc.know.opts.map(o => o[0]), ans: sc.know.ans, why: sc.know.why },
      { id: sc.id + '/resp', type: 'choice', tgt: sc.id, sk: 'c:recall', prompt: sc.resp.prompt || ASK.resp, stem: sc.resp.prompt ? '' : '「' + (sc.resp.cue || sc.dlg[0].s) + '」', opts: sc.resp.opts, ans: sc.resp.ans, ok: sc.resp.ok, why: sc.resp.why, wrong: sc.resp.wrong,
        card: { p: sc.resp.opts[sc.resp.ans].replace(/[。]/g, ''), en: '' } },
      { id: sc.id + '/say', type: 'say', tgt: sc.id, sk: 'c:speak', prompt: k.say || sc.say.prompt, to: k.to, tone: k.tone, cue: sc.say.cue, model: sc.say.model, hintOpen: false, link: { href: S4 + sc.s4, t: ['🍜 Speaking: Eating out', '🍜 スピーキング：ごはん'] } },
      { id: sc.id + '/use', type: 'say', tgt: sc.id, sk: 'c:use', prompt: k.use || sc.use.prompt, to: k.to, tone: k.tone, cue: sc.use.cue, model: sc.use.model }
    ];
  }
  // 🔗 関連 表現（選ぶ 3・並べる 3・言う 4）。tgt は 索引（lex-n5.js）の id
  const REL = [
    { id: 'r:food-taberu', type: 'choice', tgt: 'w000024', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'お{腹|なか}が すいたので、ラーメンを（　）。', opts: ['{食|た}べます', '{飲|の}みます', '{見|み}ます', '{行|い}きます'], ans: 0,
      why: ['Food goes with 食べる. Drinks go with 飲む.', 'たべもの は「{食|た}べる」、のみもの は「{飲|の}む」。'], card: { p: 'ラーメン を {食|た}べます', c: 'ラーメン {食|た}べる', en: 'I eat ramen.' } },
    { id: 'r:food-nigate', type: 'choice', tgt: 'w000075', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'わたしは {辛|から}い ものが（　）です。だから、いつも {辛|から}くない ものを たのみます。', opts: ['{苦手|にがて}', '{好|す}き', '{上手|じょうず}', '{元気|げんき}'], ans: 0,
      why: ['You always order food that isn\'t spicy, so spicy food is 苦手 (not your thing).', 'いつも {辛|から}くない もの を たのむ ので、{辛|から}い もの は「{苦手|にがて}」です。'], card: { p: '{辛|から}い もの が {苦手|にがて} です', c: '{辛|から}い もの {苦手|にがて} なんだ', en: 'I\'m not good with spicy food.' } },
    { id: 'r:food-oishikatta', type: 'choice', tgt: 'c000024', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'きのうの {晩|ばん}ごはんは とても（　）。', opts: ['おいしかったです', 'おいしいでした', 'おいしくです', 'おいしいだった'], ans: 0,
      why: ['Past of おいしいです is おいしかったです. おいしいでした is a common mistake.', 'おいしい です の かこ は「おいしかった です」。「おいしい でした」は よく ある まちがい です。'], card: { p: 'とても おいしかった です', c: 'すごく おいしかった', en: 'It was very good.' } },
    { id: 'r:food-futari', type: 'tiles', tgt: 'w000076', sk: 'c:build', prompt: ['The staff asks how many people. You are two. ("Two people, please.")', '{店員|てんいん}：「{何名様|なんめいさま} です か」。2にん で きました。こたえる 文 を つくって ください。'], en: 'Two people, please.', pieces: ['{二人|ふたり}', 'で', 'お{願|ねが}いします'], orders: [[0, 1, 2]],
      why: ['二人です is fine too. Count people with 人: 一人, 二人, 三人.', '「{二人|ふたり} です」でも いい です。ひと は「{一人|ひとり}・{二人|ふたり}・{三人|さんにん}」と かぞえます。'] },
    { id: 'r:food-hitotsu', type: 'tiles', tgt: 'c000019', sk: 'c:build', prompt: ['Order one bowl of ramen from the staff. ("One ramen, please.")', '{店員|てんいん} に ラーメン を 1つ たのむ 文 を つくって ください。'], en: 'One ramen, please.', pieces: ['ラーメン', 'を', '{一|ひと}つ', 'ください'], orders: [[0, 1, 2, 3], [2, 0, 1, 3]],
      why: ['一つ can also come first: 一つ ラーメンを ください. Both are natural.', '「{一|ひと}つ ラーメン を ください」も しぜん です。'] },
    { id: 'r:food-tabetai', type: 'tiles', tgt: 'c000022', sk: 'c:build', prompt: ['Tell your friend casually that you want to eat sushi. ("I want sushi.")', 'ともだち に、すし を たべたい と くだけた いいかた で いう 文 を つくって ください。'], en: 'I want to eat sushi.', pieces: ['おすし', 'が', '{食|た}べたい', 'な'], orders: [[0, 1, 2, 3]],
      why: ['〜が食べたい (〜を食べたい is also used). な softens it.', '「〜が {食|た}べたい」（「〜を {食|た}べたい」とも いいます）。「な」で やわらかく。'] },
    { id: 'r:food-osusume', type: 'say', tgt: 'c000018', sk: 'c:speak', prompt: ['At a restaurant. Politely ask the staff what is good here.', 'レストラン で。{店員|てんいん} に ていねい に、なに が いい か ききましょう。'], to: 'staff', tone: 'polite', model: ['すみません、おすすめは {何|なん}ですか。', 'おすすめは {何|なん}ですか。'] },
    { id: 'r:food-tamago', type: 'say', tgt: 'c000021', sk: 'c:speak', prompt: ['At a restaurant. Politely tell the staff that you can\'t eat egg.', 'レストラン で。{店員|てんいん} に、たまご が だめ だ と ていねい に つたえましょう。'], to: 'staff', tone: 'polite', model: ['すみません、{卵|たまご}は {食|た}べられません。'],
      why: ['For allergies, also show it in writing or ask the restaurant. This app cannot check if food is safe for you.', 'アレルギー の とき は、かいて みせたり、みせ に たしかめたり しましょう。この アプリ は たべもの が あんぜん か どうか を たしかめられません。'] },
    { id: 'r:food-itadakimasu', type: 'say', tgt: 'w000078', sk: 'c:speak', prompt: ['The food has arrived. Say the phrase before you start eating.', 'りょうり が とどきました。たべる まえ の あいさつ を いいましょう。'], model: ['いただきます。'] },
    { id: 'r:food-gochisou', type: 'say', tgt: 'w000079', sk: 'c:speak', prompt: ['You finished eating with a friend. Say the phrase after eating.', 'ともだち と たべおわりました。たべた あと の あいさつ を いいましょう。'], model: ['ごちそうさまでした。', 'ごちそうさま。'] }
  ];
  const NUANCE = [
    ['ラーメンが {食|た}べたい', 'Saying what you want to eat.', 'たべたい もの を いう。'],
    ['ラーメンを ください', 'Asking the staff for it.', '{店員|てんいん} に たのむ。'],
    ['{辛|から}いものは {苦手|にがて}です', 'A soft way to say you don\'t like it.', 'やわらかく「すき では ない」。'],
    ['{卵|たまご}は {食|た}べられません', 'You can\'t eat it (for example, an allergy). Say it clearly.', 'たべられない（アレルギー など）。はっきり いう。'],
    ['おいしかったです', 'After eating (past).', 'たべた あと（おわった こと）。'],
    ['{焼肉|やきにく}は どう？', 'Suggesting something to a friend.', 'ともだち に ていあん する。']
  ];
  // 🎨 ニュアンス（N5-NEXT §3：食べたい／食べます、苦手／嫌い、おいしい／おいしかった、いただきます／ごちそうさま、店員 へ の 依頼／友人 へ の 提案）
  const NQ = [
    { id: 'n:food-tabetai', tgt: 'c000022', prompt: ['With a friend. Your friend asks: "What do you want to eat?" You want ramen.', 'ともだち と。ともだち：「{何|なに} {食|た}べたい？」。ラーメン が いい です。'],
      opts: ['ラーメンが {食|た}べたい。', 'ラーメンが いいな。', 'ラーメンを {食|た}べます。', 'ラーメンを ください。'], grades: ['best', 'ok', 'meh', 'no'],
      notes: [['Natural: 〜が食べたい says what you want to eat.', 'しぜん。「〜が {食|た}べたい」で たべたい もの を いいます。'], ['Natural too: "Ramen sounds good."', 'これ も しぜん。「〜が いいな」。'],
        ['食べます states a plan ("I will eat ramen"). It is understood, but to say what you want, 食べたい fits better.', '「{食|た}べます」は よてい を いう 言い方。つうじます が、たべたい もの を いう なら「{食|た}べたい」が あいます。'],
        ['ください is for asking the staff for something, not for answering a friend.', '「ください」は {店員|てんいん} に たのむ とき の ことば。ともだち へ の こたえ には つかいません。']] },
    { id: 'n:food-nigate', tgt: 'w000075', prompt: ['Someone at a new workplace kindly offers you spicy curry. You don\'t like spicy food.', 'あたらしい しょくば の ひと が、からい カレー を すすめて くれました。からい もの は すき では ありません。'],
      opts: ['すみません、{辛|から}いものは ちょっと {苦手|にがて}で…', '{辛|から}いものは {苦手|にがて}です。', '{辛|から}いものは {嫌|きら}いです。', 'まずいです。'], grades: ['best', 'ok', 'meh', 'no'],
      notes: [['Soft and natural. ちょっと and the unfinished で… make it gentle.', 'やわらかく しぜん。「ちょっと」と「〜で…」で きもち を やわらげます。'], ['Natural and clear.', 'しぜん で、わかりやすい。'],
        ['Clear, but 嫌い sounds strong when someone is offering you food. 苦手 is softer.', 'つうじます が、すすめて くれた ひと には「{嫌|きら}い」は つよく きこえます。「{苦手|にがて}」の ほう が やわらかい です。'],
        ['まずい = it tastes bad. Saying this about food someone offers can hurt their feelings.', '「まずい」＝ あじ が わるい。すすめて くれた たべもの に いう と、あいて が かなしく なる ことが あります。']] },
    // v135-p2（S1-R6）：△ の 理由 を この 場面 に 限った 説明 に。前 の id は n:food-oishikatta
    { id: 'n:food-oishikatta-2', tgt: 'c000024', prompt: ['You have finished eating. The staff asks: "How was it?"', 'たべおわりました。{店員|てんいん}：「お{味|あじ}は いかがでしたか」。'],
      opts: ['おいしかったです。', 'とても おいしかったです。', 'おいしいです。', 'おいしいですか。'], grades: ['best', 'best', 'meh', 'no'],
      notes: [['Natural: the meal is finished, so use the past.', 'しぜん。たべおわった ので、おわった こと の 言い方 です。'], ['Natural, and it shows you really liked it.', 'しぜん。とても よかった きもち が つたわります。'],
        ['In this scene, the staff asks about the meal you have just finished, so おいしかったです fits better. おいしいです itself is not wrong: while you are still eating, it is natural.', 'この {場面|ばめん} では、たべおわった ごはん の こと を きかれて いる ので「おいしかった です」が あいます。「おいしい です」が まちがい では ありません：たべて いる とちゅう なら しぜん です。'],
        ['This asks the staff a question back. It doesn\'t answer them.', 'これ は {店員|てんいん} に ききかえす 言い方 で、こたえ に なりません。']] },
    { id: 'n:food-itadaki', tgt: 'w000078', prompt: ['The food has arrived and you are about to start eating.', 'りょうり が とどいて、これから たべます。'],
      opts: ['いただきます。', 'ごちそうさまでした。', 'おいしかったです。', 'どういたしまして。'], grades: ['best', 'no', 'no', 'no'],
      notes: [['Said before eating.', 'たべる まえ の あいさつ。'], ['Said after eating, not before.', 'たべた あと の あいさつ です。'],
        ['You haven\'t eaten yet, so "it was delicious" doesn\'t fit.', 'まだ たべて いない ので、「おいしかった」は あいません。'], ['This answers "thank you". It is not used before eating.', '「ありがとう」へ の こたえ です。たべる まえ には いいません。']] },
    // v135-p2（S1-R6）：「いかがですか」の 説明 を 年齢 だけ で 決めない 書き方 に。前 の id は n:food-dou
    { id: 'n:food-dou-2', tgt: 'c000023', prompt: ['You want to suggest yakiniku. You are talking to a close friend.', 'やきにく を ていあん したい です。あいて は なかよし の ともだち です。'],
      opts: ['{焼肉|やきにく}は どう？', '{焼肉|やきにく}に しない？', '{焼肉|やきにく}は いかがですか。', '{焼肉|やきにく}を ください。'], grades: ['best', 'ok', 'meh', 'no'],
      notes: [['Natural casual suggestion.', 'ともだち に しぜん な ていあん。'], ['Natural too: "Shall we go with yakiniku?"', 'これ も しぜん。「〜に しない？」。'],
        ['Very polite, like staff talking to a customer. With a close friend it usually sounds distant — some friends say it as a joke, though. Who it fits depends on your relationship, not only on age.', 'とても ていねい で、{店員|てんいん} が お{客|きゃく}さん に いう よう な 言い方。なかよし の ともだち には ふつう とおい {感|かん}じ に なります（じょうだん で いう ともだち も います）。あう か どうか は、とし だけ で なく、あいて と の かんけい で きまります。'],
        ['ください is for asking the staff for something, not for suggesting to a friend.', '「ください」は {店員|てんいん} に たのむ とき の ことば。ともだち へ の ていあん では ありません。']] }
  ];
  NQ.forEach(q => { q.type = 'choice'; q.sk = 'c:know'; q.ans = q.grades.indexOf('best'); });
  T.THEMES.push({ id: 'food', icon: '🍽️', unit: 'u8', sp: 's4', t: ['Food', 'たべもの'], title: ['Food & eating out', 'たべもの と {外食|がいしょく}'],
    desc: ['Answer the restaurant staff and decide with a friend. First, practice saying the phrases in Speaking 🍜 Eating out.', 'レストラン の {店員|てんいん} に こたえたり、ともだち と きめたり します。さき に スピーキング の 🍜 ごはん で いってみよう。'],
    spT: ['Speaking 🍜 Eating out', 'スピーキング 🍜 ごはん'],
    relDesc: ['Word partners, nuance and set phrases for eating out.', '{外食|がいしょく} で つかう ことば の くみあわせ・ニュアンス・きまった いいかた。'],   // v135-p2（S1-R1）
    nuSum: ['Summary: 食べたい / 苦手 / 食べられない / おいしかった / どう？', 'まとめ：たべたい／にがて／たべられない／おいしかった／どう？'], SCENES, REL, NQ, NUANCE, TASK, sceneSteps });
})();
