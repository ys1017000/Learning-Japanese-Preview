/* ☕ 場面 会話 と 関連 表現（v134-p2、P3b の 試作）：カフェ（📚 u9）だけ
   ・スピーキング の s3（☕ カフェ）は「まず 言える」段階。ここ は「店員 の 質問 を 聞いて 答える」「条件 を かえて 言う」（s3 の 文 は 変えない・作り直さない）
   ・場面 の 記録 は cj_rec の 項目 id「cd:cafe-…」：聞いて 分かる c:know／答え を 選ぶ c:recall／言う c:speak／別 の 条件 c:use（自己評価）
   ・Can-do は 回答 の 履歴・ヒント・別 の 条件 から 毎回 計算（qkit.js の QK.cando）。b は 使わない
   ・関連 表現 の 問題 は 1問 ＝ 教材 1つ（tgt、索引 の id）＋ 能力 1つ（sk）
   ・店員 の 敬語 は 分かれば いい（言えなくて いい）。答え の 例 の ほか の 自然 な 言い方 も 自己評価 の「べつ の 言い方」で OK */
(function () {
  const S3 = 'speak.html#go=s3|';
  const SCENES = [
    { id: 'cd:cafe-order', icon: '🧾', t: ['Ordering', 'ちゅうもん'], s3: 'l1',
      sit: ['You are at the counter. The staff asks for your order.', 'カウンター で、てんいん が ちゅうもん を ききます。'],
      dlg: [{ who: 'staff', s: 'いらっしゃいませ。ご{注文|ちゅうもん}は お{決|き}まりですか。' }, { who: 'me', s: 'アイスコーヒーを ひとつ ください。' }],
      know: { line: 'いらっしゃいませ。ご{注文|ちゅうもん}は お{決|き}まりですか。', opts: [['Have you decided your order?', 'ちゅうもん は きまりましたか？'], ['Is it for here?', 'みせ の なか で のみますか？'], ['Hot or iced?', 'ホット と アイス、どちら？'], ['How will you pay?', 'どう はらいますか？']], ans: 0 },
      resp: { opts: ['アイスコーヒーを ひとつ ください。', 'アイスコーヒーは いくらですか。', 'いらっしゃいませ。', 'ごちそうさまでした。'], ans: 0, ok: [0],
        why: ['Say what you want ＋ (number) ＋ ください. Asking the price is fine too, but it does not answer "Have you decided?"', 'ほしい もの ＋ かず ＋ ください。ねだん を きく の も いい です が、「きまりましたか」の こたえ には なりません。'] },
      say: { prompt: ['Order one matcha latte.', '{抹茶|まっちゃ}ラテ を ひとつ ちゅうもん して ください。'], model: ['{抹茶|まっちゃ}ラテを ひとつ ください。', '{抹茶|まっちゃ}ラテを ひとつ お{願|ねが}いします。'] },
      use: { prompt: ['New situation: order two coffees.', 'こんど は：コーヒー を ふたつ。'], model: ['コーヒーを ふたつ ください。', 'コーヒー ふたつ お{願|ねが}いします。'] } },
    // v134-p7：「こんど は」の 手本「はい、持ち帰りで。」（はい／いいえ が 逆）を なおした。前 の id は cd:cafe-here
    { id: 'cd:cafe-here-2', icon: '🪑', t: ['For here or to go', '{店内|てんない}／{持|も}ち{帰|かえ}り'], s3: 'l1',
      sit: ['The staff asks if you will drink it in the shop.', 'てんいん が、みせ の なか で のむ か ききます。'],
      dlg: [{ who: 'staff', s: '{店内|てんない}で お{召|め}し{上|あ}がりですか。' }, { who: 'me', s: 'はい、{店内|てんない}で お{願|ねが}いします。' }],
      know: { line: 'こちらで お{召|め}し{上|あ}がりですか。', opts: [['Will you have it here?', 'ここ で のみますか？'], ['What size?', 'サイズ は？'], ['Card or cash?', 'カード？ げんきん？'], ['Anything else?', 'ほか に なにか？']], ans: 0,
        why: ['こちらで お召し上がりですか is another way to say 店内で お召し上がりですか.', '「こちら で お{召|め}し{上|あ}がり です か」も おなじ いみ です。'] },
      resp: { opts: ['{店内|てんない}で お{願|ねが}いします。', 'カードで お{願|ねが}いします。', 'ホットで お{願|ねが}いします。', 'いいえ、けっこうです。'], ans: 0, ok: [0],
        why: ['You only need to understand お召し上がり (polite "eat/drink"). Answer with 店内で お願いします.', '「お{召|め}し{上|あ}がり」は わかれば いい です。こたえ は「{店内|てんない}で お{願|ねが}いします」。'] },
      say: { prompt: ['Tell them: for here.', 'みせ の なか で のむ と いって ください。'], cue: { who: 'staff', s: '{店内|てんない}で お{召|め}し{上|あ}がりですか。' }, model: ['はい、{店内|てんない}で お{願|ねが}いします。', '{店内|てんない}で。'] },
      use: { prompt: ['New situation: you want it to go.', 'こんど は：もって かえります。'], cue: { who: 'staff', s: 'こちらで お{召|め}し{上|あ}がりですか。' }, model: ['いいえ、{持|も}ち{帰|かえ}りで お{願|ねが}いします。', '{持|も}ち{帰|かえ}りで。', 'テイクアウトで お{願|ねが}いします。'] } },
    // v135-p1：応答 の 説明 で「ミルク だけ」と「砂糖 なし で」を 区別（追加 指摘）。前 の id は cd:cafe-pref
    { id: 'cd:cafe-pref-2', icon: '🥛', t: ['Hot/iced, milk & sugar', '{好|この}み・{追加|ついか}'], s3: 'l1',
      sit: ['The staff asks about hot or iced, then milk and sugar.', 'ホット か アイス か、ミルク と さとう を ききます。'],
      dlg: [{ who: 'staff', s: 'ホットと アイス、どちらに しますか。' }, { who: 'me', s: 'アイスで お{願|ねが}いします。' }, { who: 'staff', s: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。' }, { who: 'me', s: 'ミルクだけ お{願|ねが}いします。' }],
      know: { line: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。', opts: [['Do you want milk and sugar?', 'ミルク と さとう は いりますか？'], ['What size?', 'サイズ は？'], ['For here?', 'みせ の なか で？'], ['How will you pay?', 'どう はらいますか？']], ans: 0 },
      resp: { cue: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。', opts: ['ミルクだけ お{願|ねが}いします。', '{店内|てんない}で お{願|ねが}いします。', 'カードで お{願|ねが}いします。', 'コーヒーを {飲|の}みます。'], ans: 0, ok: [0],
        why: ['ミルクだけ = milk only (milk, no sugar). 砂糖なしで only says "no sugar" — it does not tell them if you want milk.', '「ミルク だけ」＝ ミルク は いる、{砂糖|さとう} は いらない。「{砂糖|さとう} なし で」は {砂糖|さとう} の こと だけ で、ミルク が いる か は つたわりません。'] },
      say: { prompt: ['Ask for a hot one.', 'ホット を たのんで ください。'], cue: { who: 'staff', s: 'ホットと アイス、どちらに しますか。' }, model: ['ホットで お{願|ねが}いします。'] },
      use: { prompt: ['New situation: no milk, no sugar.', 'こんど は：ミルク も さとう も いりません。'], cue: { who: 'staff', s: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。' }, model: ['どちらも けっこうです。', 'なしで お{願|ねが}いします。'] } },
    { id: 'cd:cafe-pay', icon: '💳', t: ['Paying', 'しはらい'], s3: 'l1',
      sit: ['The staff asks how you will pay.', 'てんいん が はらいかた を ききます。'],
      dlg: [{ who: 'staff', s: 'お{支払|しはら}いは どう されますか。' }, { who: 'me', s: 'カードで お{願|ねが}いします。' }],
      know: { line: 'お{支払|しはら}いは どう されますか。', opts: [['How will you pay?', 'どう はらいますか？'], ['What size?', 'サイズ は？'], ['How much is it?', 'いくら ですか？'], ['Do you have a point card?', 'ポイントカード は？']], ans: 0 },
      resp: { opts: ['カードで お{願|ねが}いします。', 'はい、そうです。', 'ホットで お{願|ねが}いします。', 'いただきます。'], ans: 0, ok: [0],
        why: ['〜で お願いします tells your choice: カードで, 現金で.', '「〜で お{願|ねが}いします」で えらんだ もの を いいます（カード で、{現金|げんきん} で）。'] },
      say: { prompt: ['Pay by card.', 'カード で はらいます。'], cue: { who: 'staff', s: 'お{支払|しはら}いは どう されますか。' }, model: ['カードで お{願|ねが}いします。'] },
      use: { prompt: ['New situation: pay in cash.', 'こんど は：げんきん で。'], cue: { who: 'staff', s: 'お{支払|しはら}いは どう されますか。' }, model: ['{現金|げんきん}で お{願|ねが}いします。'] } },
    { id: 'cd:cafe-again', icon: '👂', t: ['Asking again', '{聞|き}き{返|かえ}す'], s3: 'l1',
      sit: ['The staff spoke fast and you did not catch it.', 'てんいん が はやく はなして、わかりませんでした。'],
      dlg: [{ who: 'staff', s: 'ポイントカードは お{持|も}ちですか。' }, { who: 'me', s: 'すみません、もう{一度|いちど} お{願|ねが}いします。' }, { who: 'staff', s: 'ポイントカードは お{持|も}ちですか。' }, { who: 'me', s: 'いいえ、ありません。' }],
      know: { line: 'ポイントカードは お{持|も}ちですか。', opts: [['Do you have a point card?', 'ポイントカード は ありますか？'], ['For here?', 'みせ の なか で？'], ['Hot or iced?', 'ホット と アイス、どちら？'], ['Anything else?', 'ほか に なにか？']], ans: 0 },
      resp: { prompt: ['You did not catch what the staff said. What can you say?', 'てんいん の ことば が わかりませんでした。なんと いいますか。'], opts: ['すみません、もう{一度|いちど} お{願|ねが}いします。', 'もう{少|すこ}し ゆっくり お{願|ねが}いします。', 'はい、お{願|ねが}いします。', 'いただきます。'], ans: 0, ok: [0, 1],
        why: ['Both are natural: もう一度 = once more; ゆっくり = slowly. Saying はい without understanding can cause trouble.', 'どちら も しぜん です。わからない まま「はい」と いう と こまる ことが あります。'] },
      say: { prompt: ['Ask them to say it again.', 'もう いちど いって もらいましょう。'], cue: { who: 'staff', s: 'ポイントカードは お{持|も}ちですか。' }, model: ['すみません、もう{一度|いちど} お{願|ねが}いします。'] },
      use: { prompt: ['New situation: ask them to speak more slowly.', 'こんど は：ゆっくり はなして もらいます。'], cue: { who: 'staff', s: 'ポイントカードは お{持|も}ちですか。' }, model: ['すみません、もう{少|すこ}し ゆっくり お{願|ねが}いします。'] } },
    // v135-p1：A-6（手本 に「名前 ＋ は？」「何 に する？」）と 追加 指摘（「こんど は」の 手本 に ホット を 入れる）。前 の id は cd:cafe-friend-2
    { id: 'cd:cafe-friend-3', icon: '👫', t: ['With a friend', 'ともだち と'], s3: 'l2',
      sit: ['At a café with a friend. Casual talk.', 'ともだち と カフェ で。ふつう の はなしかた です。'],
      dlg: [{ who: 'friend', s: '{何|なに} {飲|の}む？' }, { who: 'me', s: 'アイスコーヒーに する。そっちは？' }, { who: 'friend', s: 'わたしは {抹茶|まっちゃ}ラテ。' }],
      know: { line: '{何|なに} {飲|の}む？', opts: [['What are you having? (Which drink?)', 'なに を のむ？'], ['Where shall we go?', 'どこ に いく？'], ['Is it good?', 'おいしい？'], ['How much?', 'いくら？']], ans: 0 },
      resp: { cue: '{何|なに} {飲|の}む？', opts: ['アイスコーヒーに する。', 'アイスコーヒーを ください。', 'アイスコーヒーで ございます。', 'いただきます。'], ans: 0, ok: [0],
        why: ['With a friend, 〜に する is natural. 〜を ください is for staff.', 'ともだち には「〜に する」。「〜を ください」は {店員|てんいん}に いう ことば です。'], wrong: { 1: ['This is for asking the staff, not for answering a friend.', 'これ は {店員|てんいん}に たのむ とき の ことば です。'] } },
      say: { prompt: ['Tell your friend: "I\'ll get iced coffee. How about you?"', 'ともだち に：アイスコーヒー に する。そっち は？'], cue: { who: 'friend', s: '{何|なに} {飲|の}む？' }, model: ['アイスコーヒーに する。そっちは？', 'アイスコーヒーに する。ゆいは？', 'アイスコーヒーに する。{何|なに}に する？'] },
      use: { prompt: ['New situation: you want hot black tea.', 'こんど は：あつい こうちゃ。'], cue: { who: 'friend', s: '{何|なに} {飲|の}む？' }, model: ['ホットの {紅茶|こうちゃ}に する。', 'あたたかい {紅茶|こうちゃ}に する。'] } }
  ];
  const ASK = { know: ['Listen: what is being asked?', 'きいて：なに を きいて いますか。'], resp: ['What do you answer?', 'なんと こたえますか。'] };
  // 場面 を 4つ の 問題 に する（know → resp → say → use）。first ＝ はじめて（ヒント を 開いて おく）
  /* 🎯 話す 問題 の 指示（v134-p8）：場面・相手・伝える こと・ていねいさ を はっきり 書く。手本（model）は 指示 に 入れない（ヒント と 答えたあと だけ）。
     問題 の 指示 は、ほか の 問題 と 同じ く 内容 の 署名 に 入れない（場面 の id は 変えない。前 の say.prompt・use.prompt は 使わない） */
  // v135-p1：P3-DESIGN §9 の 表 に 合わせた（指示 に 手本 の 文 を 入れない。伝える 中身 は 書く）
  const TASK = {
    'cd:cafe-order': { to: 'staff', tone: 'polite',
      say: ['At the counter, politely order one matcha latte.', 'カウンター で、{店員|てんいん} に ていねい に {抹茶|まっちゃ}ラテ を 1つ ちゅうもん しましょう。'],
      use: ['This time, politely order two coffees.', 'こんど は {店員|てんいん} に ていねい に コーヒー を 2つ ちゅうもん しましょう。'] },
    'cd:cafe-here-2': { to: 'staff', tone: 'polite',
      say: ['The staff asks if you\'ll have it here. Politely tell them you will.', '{店員|てんいん} から、みせ の なか で のむ か きかれました。みせ の なか で のむ と ていねい に つたえましょう。'],
      use: ['This time, politely tell the staff you want it to go.', 'こんど は、もって かえりたい と {店員|てんいん} に ていねい に つたえましょう。'] },
    'cd:cafe-pref-2': { to: 'staff', tone: 'polite',
      say: ['The staff asks whether you want it hot or iced. Politely choose hot.', '{店員|てんいん} に ホット か アイス か きかれました。ホット が いい と ていねい に つたえましょう。'],
      use: ['The staff offers milk and sugar. Politely say you don\'t want either.', '{店員|てんいん} に ミルク と さとう が いるか きかれました。どちら も いらない と ていねい に つたえましょう。'] },
    'cd:cafe-pay': { to: 'staff', tone: 'polite',
      say: ['The staff asks how you\'d like to pay. Politely say you want to pay by card.', '{店員|てんいん} に はらいかた を きかれました。カード で はらいたい と ていねい に つたえましょう。'],
      use: ['This time, politely tell the staff you want to pay in cash.', 'こんど は、げんきん で はらいたい と {店員|てんいん} に ていねい に つたえましょう。'] },
    'cd:cafe-again': { to: 'staff', tone: 'polite',
      say: ['You didn\'t catch what the staff said. Politely ask them to repeat it.', '{店員|てんいん} の ことば が ききとれません でした。もう いちど いって もらえる よう、ていねい に たのみましょう。'],
      use: ['This time, politely ask the staff to speak a little more slowly.', 'こんど は、もう すこし ゆっくり はなして もらえる よう、{店員|てんいん} に ていねい に たのみましょう。'] },
    'cd:cafe-friend-3': { to: 'friend', tone: 'casual',
      say: ['Your friend asks what you\'d like to drink. Casually say iced coffee, then ask what they\'d like.', 'ともだち に のみたい もの を きかれました。アイスコーヒー を えらんで、ともだち にも くだけた いいかた で ききましょう。'],
      use: ['This time, casually tell your friend you want hot black tea.', 'こんど は、あたたかい こうちゃ を のみたい と ともだち に くだけた いいかた で つたえましょう。'] }
  };
  function sceneSteps(sc, first) {
    const L = window.CJ_LV;
    return [
      { id: sc.id + '/know', type: 'choice', tgt: sc.id, sk: 'c:know', prompt: ASK.know, audio: { lines: [{ who: sc.dlg[0].who, s: sc.know.line }] }, optsTx: sc.know.opts, opts: sc.know.opts.map(o => o[0]), ans: sc.know.ans, why: sc.know.why },
      { id: sc.id + '/resp', type: 'choice', tgt: sc.id, sk: 'c:recall', prompt: sc.resp.prompt || ASK.resp, stem: sc.resp.prompt ? '' : '「' + (sc.resp.cue || sc.dlg[0].s) + '」', opts: sc.resp.opts, ans: sc.resp.ans, ok: sc.resp.ok, why: sc.resp.why, wrong: sc.resp.wrong,
        card: { p: sc.resp.opts[sc.resp.ans].replace(/[。]/g, ''), en: '' } },
      // v134-p8：手本 は はじめ から 出さない（はじめて でも 💡 ヒント を 押した とき だけ。押したら HINT の 旗 ＝ Can-do の きまり は 同じ）
      { id: sc.id + '/say', type: 'say', tgt: sc.id, sk: 'c:speak', prompt: (TASK[sc.id] || {}).say || sc.say.prompt, to: (TASK[sc.id] || {}).to, tone: (TASK[sc.id] || {}).tone, cue: sc.say.cue, model: sc.say.model, hintOpen: false, link: { href: S3 + sc.s3, t: ['☕ Speaking: Café', '☕ スピーキング：カフェ'] } },
      { id: sc.id + '/use', type: 'say', tgt: sc.id, sk: 'c:use', prompt: (TASK[sc.id] || {}).use || sc.use.prompt, to: (TASK[sc.id] || {}).to, tone: (TASK[sc.id] || {}).tone, cue: sc.use.cue, model: sc.use.model }
    ];
  }
  // 🔗 関連 表現（コロケーション・ニュアンス・きまった 言い方）
  const REL = [
    // v135-p1：「まいあさ コーヒー を（ ）」は「見ます」なども 入りうる → のど が かわいた 文脈 で 答え を 1つ に。新しい id（前 は r:coffee-nomu）
    { id: 'r:coffee-nomu-2', type: 'choice', tgt: 'c000003', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'のどが かわいたので、カフェで コーヒーを（　）。', opts: ['{飲|の}みます', '{食|た}べます', '{見|み}ます', '{行|い}きます'], ans: 0,
      why: ['You are thirsty, so you drink coffee. Drinks go with 飲む.', 'のど が かわいた ので コーヒー を {飲|の}みます。のみもの は「{飲|の}む」。'], card: { p: 'カフェ で コーヒー を {飲|の}みます', c: 'カフェ で コーヒー {飲|の}む', en: 'I drink coffee at a café.' } },
    { id: 'r:milk-ireru', type: 'choice', tgt: 'c000010', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'コーヒーに ミルクを（　）。', opts: ['{入|い}れます', '{飲|の}みます', '{見|み}ます', '{買|か}います'], ans: 0,
      why: ['〜に ミルクを 入れる = put milk in ~.', '「〜に ミルク を {入|い}れる」。'], card: { p: 'コーヒー に ミルク を {入|い}れます', c: 'コーヒー に ミルク {入|い}れる', en: 'I put milk in my coffee.' } },
    { id: 'r:sato-nashi', type: 'tiles', tgt: 'c000011', sk: 'c:build', prompt: ['You don\'t want sugar. Tell the staff politely. ("No sugar, please.")', 'コーヒー に さとう は いりません。{店員|てんいん} に ていねい に つたえる 文 を つくって ください。'], en: 'No sugar, please.', pieces: ['{砂糖|さとう}', 'なしで', 'お{願|ねが}いします'], orders: [[0, 1, 2]],
      why: ['〜なしで = without ~.', '「〜なし で」＝ 〜を {入|い}れない で。'] },
    { id: 'r:mochikaeri', type: 'tiles', tgt: 'c000013', sk: 'c:build', prompt: ['The staff asks "For here?" (店内ですか, or more politely 店内でお召し上がりですか). You want to take it home. ("I\'ll take it to go.")', '{店員|てんいん}：「{店内|てんない} です か」（ていねい に いう と「{店内|てんない} で お{召|め}し{上|あ}がり です か」）。{持|も}って {帰|かえ}りたい です。こたえる 文 を つくって ください。'], en: 'I\'ll take it to go.', pieces: ['{持|も}ち{帰|かえ}り', 'に', 'します'], orders: [[0, 1, 2]],
      why: ['持ち帰りに します = I\'ll take it to go. 〜に します = choose ~.', '「〜に します」＝ えらぶ。'] },
    { id: 'r:chumon', type: 'tiles', tgt: 'c000014', sk: 'c:build', prompt: ['You are ready. Tell the staff you want to order. ("I\'d like to order.")', 'のみもの が きまりました。{店員|てんいん} を {呼|よ}んで、たのむ 文 を つくって ください。'], en: 'I\'d like to order.', pieces: ['{注文|ちゅうもん}', 'を', 'お{願|ねが}いします'], orders: [[0, 1, 2]],
      why: ['You can also just say すみません to call the staff first.', 'さき に「すみません」と よんでも いい です。'] },
    { id: 'r:tennai', type: 'say', tgt: 'c000012', sk: 'c:speak', prompt: ['The staff asks if you will have it in the shop. Answer politely: yes, for here.', '{店員|てんいん} が「みせ の なか で のみますか」と ききます。ていねい に：はい、みせ の なか で。'], to: 'staff', tone: 'polite', cue: { who: 'staff', s: '{店内|てんない}で お{召|め}し{上|あ}がりですか。' }, model: ['{店内|てんない}で お{願|ねが}いします。', 'はい、{店内|てんない}で {飲|の}みます。'] },
    { id: 'r:kaikei', type: 'say', tgt: 'c000008', sk: 'c:speak', prompt: ['At a restaurant, after eating. Call the staff and politely ask for the bill.', 'レストラン で たべた あと。{店員|てんいん} を {呼|よ}んで、ていねい に かいけい を たのみます。'], to: 'staff', tone: 'polite', model: ['すみません、お{会計|かいけい}を お{願|ねが}いします。'],
      why: ['In many cafés you pay first. Asking for the bill after eating is said to be more common in restaurants.', 'カフェ は さき に はらう みせ も おおい です。たべた あと に かいけい を たのむ の は レストラン で よく つかう と いわれます。'] },
    // v135-p2（S1-R6）：「お水 お願いします」も 自然 な 別解 として 手本 に。前 の id は r:mizu-ippai
    { id: 'r:mizu-ippai-2', type: 'say', tgt: 'c000009', sk: 'c:speak', prompt: ['At a café. Politely ask the staff for some water. (Some shops have self-service water.)', 'カフェ で。{店員|てんいん} に ていねい に、みず を たのみます。（みず が セルフサービス の みせ も あります）'], to: 'staff', tone: 'polite', model: ['すみません、お{水|みず}を {一杯|いっぱい} ください。', 'お{水|みず} ください。', 'すみません、お{水|みず} お{願|ねが}いします。'] }
  ];
  const NUANCE = [
    ['コーヒーを ください', 'Asking for a thing (an item).', 'もの を たのむ。'],
    ['コーヒーを お{願|ねが}いします', 'Ordering politely. Very common with staff.', 'ていねい に ちゅうもん する。'],
    ['コーヒーに します', 'Choosing ("I\'ll have coffee").', 'えらぶ。'],
    ['コーヒーで お{願|ねが}いします', 'Saying your choice when asked "which?".', '「どちら？」と きかれて、えらんだ もの を いう。'],
    ['コーヒーに する', 'Casual, with friends.', 'ともだち と（ふつう）。']
  ];
  // 🎨 ニュアンス の 練習：場面（だれ に・どこ で）を 読んで、いちばん あう 言い方 を 選ぶ
  //   grades：best ◎ いちばん 自然／ok ○ 自然（これ も 正解）／meh △ 通じる が 少し 不自然（正解 に しない）／no ✕ 場面 に あわない
  //   ◎ と ○ は どちら も 正解（自然 な 言い方 が いくつ も ある とき に 不正解 に しない）。答えた あと に ぜんぶ の 言い方 の ちがい を 見せる
  // v134-p4：評価 を 見直し（ChatGPT レビュー）。通じる 自然 な 依頼 は 正解（○）に して、よく 使う 言い方 との ちがい を 説明。
  //   丁寧さ の ちがい と まちがい を 混同 しない（友だち へ の 丁寧語、店員 へ の くだけた 言い方 を 一律 に ✕・失礼 に しない）。
  //   中身 を 変えた 問題 は 新しい id（n:which-2 など）。古い id は 台帳 の RETIRED_Q（記録 は tgt で つながる）
  const NQ = [
    { id: 'n:which-2', tgt: 'c000007', prompt: ['At a café. The staff asks: "Hot or iced?" You want iced.', 'カフェ で。{店員|てんいん}：「ホット と アイス、どちら に なさいますか」。アイス が いい です。'],
      opts: ['アイスで お{願|ねが}いします。', 'アイスに します。', 'アイスを ください。', 'アイスに する。'], grades: ['best', 'ok', 'ok', 'meh'],
      notes: [['The most common answer to "which?": で お願いします tells your choice politely.', '「どちら？」に いちばん よく こたえる 言い方。「で お{願|ねが}いします」で えらんだ もの を ていねい に つたえます。'],
        ['Natural too: "I\'ll go with iced."', 'これ も しぜん。「〜に します」＝ えらぶ。'],
        ['Natural request and understood. When asked "which?", で お願いします is a little more common.', 'しぜん な たのみかた で、つうじます。「どちら？」と きかれた とき は「で お{願|ねが}いします」の ほう が 少し よく つかわれます。'],
        ['Casual form. Some people say it to staff too, but the polite form is the usual, safer choice.', 'ふつう の 言い方（くだけた 形）。{店員|てんいん} に いう 人 も います が、ていねい な 形 の ほう が ふつう で あんしん です。']] },
    { id: 'n:friend-2', tgt: 'c000016', prompt: ['With a friend. Your friend asks: "What are you having?" You want a matcha latte.', 'ともだち と。ともだち：「{何|なに} {飲|の}む？」。{抹茶|まっちゃ}ラテ が いい です。'],
      opts: ['{抹茶|まっちゃ}ラテに する。', '{抹茶|まっちゃ}ラテ。', '{抹茶|まっちゃ}ラテに します。', '{抹茶|まっちゃ}ラテで ございます。'], grades: ['best', 'ok', 'ok', 'no'],
      notes: [['Natural casual answer.', 'ともだち に しぜん な こたえ。'], ['Natural: just the name is fine between friends.', 'これ も しぜん。ともだち なら 名前 だけ でも いい です。'],
        ['Polite form. Fine, especially with a new friend or someone older; with a close friend it can sound a bit formal.', 'ていねい な 形。まちがい では ありません。知りあった ばかり の 人 や 年上 の 人 には しぜん。なかよし の ともだち には 少し かたい {感|かん}じ。'],
        ['This is how staff talk to customers (very formal). Not used to answer a friend.', '{店員|てんいん} が お{客|きゃく}さん に つかう とても ていねい な ことば。ともだち へ の こたえ には つかいません。']] },
    { id: 'n:water', tgt: 'g:kudasai', prompt: ['You want water (it is free, not on the menu). What do you say to the staff?', 'みず が ほしい です（メニュー に ない、{無料|むりょう} の もの）。{店員|てんいん} に なんと いいますか。'],
      opts: ['すみません、お{水|みず}を ください。', 'すみません、お{水|みず}を お{願|ねが}いします。', 'お{水|みず}に します。', 'お{水|みず}で お{願|ねが}いします。'], grades: ['best', 'best', 'no', 'meh'],
      notes: [['Natural: を ください asks for a thing.', 'しぜん。「を ください」で もの を たのみます。'], ['Natural and polite too.', 'これ も しぜん で ていねい。'], ['に します is for choosing from options (like a menu). Water is not a choice here.', '「に します」は えらぶ とき（メニュー など）。ここ では えらんで いません。'], ['で お願いします is for telling your choice when asked "which?". Here nobody asked.', '「で お{願|ねが}いします」は「どちら？」と きかれて えらんだ もの を いう とき。']] },
    { id: 'n:point', tgt: 'c000001', prompt: ['At the counter you point at a cake in the case.', 'カウンター で、ケース の ケーキ を ゆびさして たのみます。'],
      opts: ['これを ください。', 'これを お{願|ねが}いします。', 'これに します。', 'これで ございます。'], grades: ['best', 'best', 'ok', 'no'],
      notes: [['Natural.', 'しぜん。'], ['Natural and a little softer.', 'しぜん。少し やわらかい。'], ['Natural when you have been deciding ("I\'ll take this one").', 'まよって いて きめた とき に しぜん（「これ に します」）。'], ['Staff language. Not for customers.', '{店員|てんいん} の ことば。お{客|きゃく}さん は つかいません。']] },
    { id: 'n:bill-2', tgt: 'c000008', prompt: ['At a restaurant, after eating. You want to pay.', 'レストラン で たべた あと。はらいたい です。'],
      opts: ['すみません、お{会計|かいけい} お{願|ねが}いします。', 'すみません、お{会計|かいけい}を。', 'お{会計|かいけい}を ください。', 'お{会計|かいけい}に します。'], grades: ['best', 'ok', 'ok', 'no'],
      notes: [['The most common way.', 'いちばん よく いう 言い方。'], ['Natural short way (the rest is understood).', 'みじかく いう しぜん な 言い方。'],
        ['A natural, understood request. お願いします is said more often.', 'しぜん に つうじる たのみかた です。「お{願|ねが}いします」の ほう が よく つかわれます。'],
        ['に します is for choosing. It does not mean "I want to pay".', '「に します」は えらぶ とき。「はらいたい」という いみ には なりません。']] },
    { id: 'n:again-2', tgt: 'c000015', prompt: ['The staff spoke quietly and you did not hear it. (The speed was fine.)', '{店員|てんいん} の こえ が 小さくて、{聞|き}こえません でした。（はやさ は ふつう でした）'],
      opts: ['すみません、もう{一度|いちど} お{願|ねが}いします。', 'すみません、もう{少|すこ}し ゆっくり お{願|ねが}いします。', 'もう{一回|いっかい} いい？', 'え？'], grades: ['best', 'meh', 'ok', 'meh'],
      notes: [['Polite and natural: asks them to say it again.', 'ていねい で しぜん。もう いちど いって もらう 言い方。'],
        ['Natural phrase, but it asks for slower speech. Here the problem was the volume, so もう一度 fits better.', 'しぜん な 言い方 です が、「ゆっくり」は はやさ の とき。ここ は こえ が 小さかった ので「もう{一度|いちど}」が あいます。'],
        ['Casual but understood. With staff, the polite form is more common.', 'くだけた 言い方 です が、つうじます。{店員|てんいん} には ていねい な 形 の ほう が よく つかわれます。'],
        ['A short "Huh?" — the person may not know what you need. Saying すみません、もう一度… is clearer.', 'みじかい「え？」だけ だと、なに を して ほしい か つたわりにくい です。「すみません、もう{一度|いちど}…」の ほう が つたわります。']],
      // v135-p1（A-9）：評価 は そのまま。店員 へ の 無難 な 言い方 の 説明 を 足した（why は 署名 に 入らない ので id は 同じ）
      why: ['With shop staff, すみません、もう一度お願いします is the safe choice. もう一回いい？ is understood, but it is casual.', '{店員|てんいん} には「すみません、もう{一度|いちど} お{願|ねが}いします」が あんしん です。「もう{一回|いっかい} いい？」も つうじます が、くだけた 言い方 です。'] }
  ];
  NQ.forEach(q => { q.type = 'choice'; q.sk = 'c:know'; q.ans = q.grades.indexOf('best'); });
  // 🔗 同じ 力 の 対応 表（qkit.js の QK.lineage）：表示 だけ 直して id を 変えた 場面。Can-do を 前 の 版 から 引きつぐ
  //   入れて よい の は why が en・note・typo・ruby・order・wording の とき だけ。台帳（lex-ids.js）の RETIRED_Q に 古い id が ある こと
  const SAME = {
    'cd:cafe-friend-2': { of: 'cd:cafe-friend', v: 'v134-p4', why: 'en' },   // 英訳 だけ（What are you having?）。会話・答え・技能 は 同じ
    'cd:cafe-here-2': { of: 'cd:cafe-here', v: 'v134-p7', why: 'wording' },   // 手本 の 言い方 だけ（はい／いいえ の 逆 を なおした）。場面・相手・技能 は 同じ
    'cd:cafe-friend-3': { of: 'cd:cafe-friend-2', v: 'v135-p1', why: 'wording' },   // 手本 を ふやした・ホット の 条件 に 合わせた（指示 どおり の 手本 に。答え の 条件 は 同じ）
    'cd:cafe-pref-2': { of: 'cd:cafe-pref', v: 'v135-p1', why: 'note' },   // 応答 の 説明 だけ
    'cd:food-cant-2': { of: 'cd:food-cant', v: 'v135-p2', why: 'wording' },   // 答え を 選ぶ 問題 の 条件 を 書いた・誤答 の 選択肢 を 1つ かえた（場面・相手・技能 は 同じ）
    'cd:food-after-2': { of: 'cd:food-after', v: 'v135-p2', why: 'wording' }   // 手本 に 別解 を 足した だけ
  };
  if (window.QK && QK.addSame) QK.addSame(SAME);
  window.CJ_TALK = { SCENES, REL, NUANCE, NQ, SAME, TASK, sceneSteps, CD: ['none', 'tried', 'hint', 'self', 'use', 'old'] };
  /* v135-p1：テーマ。☕ カフェ（u9・s3）が さいしょ。ほか の テーマ は talk-data-*.js が THEMES に 足す。
     CJ_TALK の SCENES・REL・NQ など は 前 と 同じ（カフェ）。talk.html は THEMES から えらぶ（?t=food など。知らない テーマ は カフェ） */
  window.CJ_TALK.THEMES = [{ id: 'cafe', icon: '☕', unit: 'u9', sp: 's3', t: ['Café', 'カフェ'], title: ['Café conversations', 'カフェ の {会話|かいわ}'],
    desc: ['Answer the staff and try other situations. First, practice saying the phrases in Speaking ☕ Café.', '{店員|てんいん} に こたえたり、{場面|ばめん} を かえて いったり します。さき に スピーキング の ☕ カフェ で いってみよう。'],
    spT: ['Speaking ☕ Café', 'スピーキング ☕ カフェ'], SCENES, REL, NQ, NUANCE, TASK, sceneSteps }];
  window.CJ_TALK.theme = id => window.CJ_TALK.THEMES.find(x => x.id === id) || window.CJ_TALK.THEMES[0];
})();
