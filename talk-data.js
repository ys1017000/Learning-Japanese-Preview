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
    { id: 'cd:cafe-pref', icon: '🥛', t: ['Hot/iced, milk & sugar', '{好|この}み・{追加|ついか}'], s3: 'l1',
      sit: ['The staff asks about hot or iced, then milk and sugar.', 'ホット か アイス か、ミルク と さとう を ききます。'],
      dlg: [{ who: 'staff', s: 'ホットと アイス、どちらに しますか。' }, { who: 'me', s: 'アイスで お{願|ねが}いします。' }, { who: 'staff', s: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。' }, { who: 'me', s: 'ミルクだけ お{願|ねが}いします。' }],
      know: { line: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。', opts: [['Do you want milk and sugar?', 'ミルク と さとう は いりますか？'], ['What size?', 'サイズ は？'], ['For here?', 'みせ の なか で？'], ['How will you pay?', 'どう はらいますか？']], ans: 0 },
      resp: { cue: 'ミルクと {砂糖|さとう}は お{付|つ}け しますか。', opts: ['ミルクだけ お{願|ねが}いします。', '{店内|てんない}で お{願|ねが}いします。', 'カードで お{願|ねが}いします。', 'コーヒーを {飲|の}みます。'], ans: 0, ok: [0],
        why: ['〜だけ = only. You can also say 砂糖なしで お願いします (no sugar).', '「〜だけ」＝ それ だけ。「{砂糖|さとう} なし で お{願|ねが}いします」とも いえます。'] },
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
    { id: 'cd:cafe-friend-2', icon: '👫', t: ['With a friend', 'ともだち と'], s3: 'l2',
      sit: ['At a café with a friend. Casual talk.', 'ともだち と カフェ で。ふつう の はなしかた です。'],
      dlg: [{ who: 'friend', s: '{何|なに} {飲|の}む？' }, { who: 'me', s: 'アイスコーヒーに する。そっちは？' }, { who: 'friend', s: 'わたしは {抹茶|まっちゃ}ラテ。' }],
      know: { line: '{何|なに} {飲|の}む？', opts: [['What are you having? (Which drink?)', 'なに を のむ？'], ['Where shall we go?', 'どこ に いく？'], ['Is it good?', 'おいしい？'], ['How much?', 'いくら？']], ans: 0 },
      resp: { cue: '{何|なに} {飲|の}む？', opts: ['アイスコーヒーに する。', 'アイスコーヒーを ください。', 'アイスコーヒーで ございます。', 'いただきます。'], ans: 0, ok: [0],
        why: ['With a friend, 〜に する is natural. 〜を ください is for staff.', 'ともだち には「〜に する」。「〜を ください」は {店員|てんいん}に いう ことば です。'], wrong: { 1: ['This is for asking the staff, not for answering a friend.', 'これ は {店員|てんいん}に たのむ とき の ことば です。'] } },
      say: { prompt: ['Tell your friend: "I\'ll get iced coffee. How about you?"', 'ともだち に：アイスコーヒー に する。そっち は？'], cue: { who: 'friend', s: '{何|なに} {飲|の}む？' }, model: ['アイスコーヒーに する。そっちは？'] },
      use: { prompt: ['New situation: you want hot black tea.', 'こんど は：あつい こうちゃ。'], cue: { who: 'friend', s: '{何|なに} {飲|の}む？' }, model: ['ホットの {紅茶|こうちゃ}に する。', '{紅茶|こうちゃ}に する。そっちは？'] } }
  ];
  const ASK = { know: ['Listen: what is being asked?', 'きいて：なに を きいて いますか。'], resp: ['What do you answer?', 'なんと こたえますか。'] };
  // 場面 を 4つ の 問題 に する（know → resp → say → use）。first ＝ はじめて（ヒント を 開いて おく）
  /* 🎯 話す 問題 の 指示（v134-p8）：場面・相手・伝える こと・ていねいさ を はっきり 書く。手本（model）は 指示 に 入れない（ヒント と 答えたあと だけ）。
     問題 の 指示 は、ほか の 問題 と 同じ く 内容 の 署名 に 入れない（場面 の id は 変えない。前 の say.prompt・use.prompt は 使わない） */
  const TASK = {
    'cd:cafe-order': { to: 'staff', tone: 'polite',
      say: ['At the counter. To the staff, politely: order one matcha latte.', 'カウンター で。{店員|てんいん} に ていねい に：{抹茶|まっちゃ}ラテ を ひとつ ちゅうもん します。'],
      use: ['New situation. To the staff, politely: order two coffees.', 'こんど は。{店員|てんいん} に ていねい に：コーヒー を ふたつ ちゅうもん します。'] },
    'cd:cafe-here-2': { to: 'staff', tone: 'polite',
      say: ['The staff asks if you will have it in the shop. Answer politely: yes, for here.', '{店員|てんいん} が「みせ の なか で のみますか」と ききます。ていねい に：はい、みせ の なか で。'],
      use: ['New situation. Same question. Answer politely: no, you want to take it with you.', 'こんど は。おなじ しつもん です。ていねい に：いいえ、もって かえります。'] },
    'cd:cafe-pref': { to: 'staff', tone: 'polite',
      say: ['The staff asks "hot or iced?". Answer politely: you want it hot.', '{店員|てんいん} が「ホット か アイス か」と ききます。ていねい に：ホット が いい と つたえます。'],
      use: ['New situation. The staff asks about milk and sugar. Answer politely: you want neither.', 'こんど は。ミルク と さとう を ききます。ていねい に：どちら も いらない と つたえます。'] },
    'cd:cafe-pay': { to: 'staff', tone: 'polite',
      say: ['The staff asks how you will pay. Answer politely: by card.', '{店員|てんいん} が はらいかた を ききます。ていねい に：カード で はらう と つたえます。'],
      use: ['New situation. Same question. Answer politely: in cash.', 'こんど は。おなじ しつもん です。ていねい に：げんきん で はらう と つたえます。'] },
    'cd:cafe-again': { to: 'staff', tone: 'polite',
      say: ['You did not catch what the staff said. Politely ask them to say it again.', '{店員|てんいん} の ことば が わかりません でした。ていねい に：もう いちど いって もらいます。'],
      use: ['New situation. Politely ask the staff to speak more slowly.', 'こんど は。ていねい に：もう すこし ゆっくり はなして もらいます。'] },
    'cd:cafe-friend-2': { to: 'friend', tone: 'casual',
      say: ['Your friend asks what you will drink. Answer casually: iced coffee. Then ask what your friend will have.', 'ともだち が「なに のむ？」と ききます。くだけた いいかた で：アイスコーヒー。そして、ともだち にも ききます。'],
      use: ['New situation. Answer your friend casually: you want hot black tea.', 'こんど は。ともだち に くだけた いいかた で：あつい こうちゃ が いい と つたえます。'] }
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
    { id: 'r:coffee-nomu', type: 'choice', tgt: 'c000003', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'まいあさ コーヒーを（　）。', opts: ['{飲|の}みます', '{食|た}べます', '{見|み}ます', '{行|い}きます'], ans: 0,
      why: ['コーヒーを 飲む = drink coffee. Drinks go with 飲む.', 'のみもの は「{飲|の}む」。'], card: { p: 'まいあさ コーヒー を {飲|の}みます', c: 'まいあさ コーヒー {飲|の}む', en: 'I drink coffee every morning.' } },
    { id: 'r:milk-ireru', type: 'choice', tgt: 'c000010', sk: 'c:recall', prompt: ['Choose the word that fits.', 'あう ことば を えらんで ください。'], stem: 'コーヒーに ミルクを（　）。', opts: ['{入|い}れます', '{飲|の}みます', '{見|み}ます', '{買|か}います'], ans: 0,
      why: ['〜に ミルクを 入れる = put milk in ~.', '「〜に ミルク を {入|い}れる」。'], card: { p: 'コーヒー に ミルク を {入|い}れます', c: 'コーヒー に ミルク {入|い}れる', en: 'I put milk in my coffee.' } },
    { id: 'r:sato-nashi', type: 'tiles', tgt: 'c000011', sk: 'c:build', prompt: ['You don\'t want sugar. Tell the staff politely. ("No sugar, please.")', 'コーヒー に さとう は いりません。{店員|てんいん} に ていねい に つたえる 文 を つくって ください。'], en: 'No sugar, please.', pieces: ['{砂糖|さとう}', 'なしで', 'お{願|ねが}いします'], orders: [[0, 1, 2]],
      why: ['〜なしで = without ~.', '「〜なし で」＝ 〜を {入|い}れない で。'] },
    { id: 'r:mochikaeri', type: 'tiles', tgt: 'c000013', sk: 'c:build', prompt: ['The staff asks "For here?" You want to take it home. ("I\'ll take it to go.")', '{店員|てんいん}：「{店内|てんない} です か」。{持|も}って {帰|かえ}りたい です。こたえる 文 を つくって ください。'], en: 'I\'ll take it to go.', pieces: ['{持|も}ち{帰|かえ}り', 'に', 'します'], orders: [[0, 1, 2]],
      why: ['持ち帰りに します = I\'ll take it to go. 〜に します = choose ~.', '「〜に します」＝ えらぶ。'] },
    { id: 'r:chumon', type: 'tiles', tgt: 'c000014', sk: 'c:build', prompt: ['You are ready. Tell the staff you want to order. ("I\'d like to order.")', 'のみもの が きまりました。{店員|てんいん} を {呼|よ}んで、たのむ 文 を つくって ください。'], en: 'I\'d like to order.', pieces: ['{注文|ちゅうもん}', 'を', 'お{願|ねが}いします'], orders: [[0, 1, 2]],
      why: ['You can also just say すみません to call the staff first.', 'さき に「すみません」と よんでも いい です。'] },
    { id: 'r:tennai', type: 'say', tgt: 'c000012', sk: 'c:speak', prompt: ['The staff asks if you will have it in the shop. Answer politely: yes, for here.', '{店員|てんいん} が「みせ の なか で のみますか」と ききます。ていねい に：はい、みせ の なか で。'], to: 'staff', tone: 'polite', cue: { who: 'staff', s: '{店内|てんない}で お{召|め}し{上|あ}がりですか。' }, model: ['{店内|てんない}で お{願|ねが}いします。', 'はい、{店内|てんない}で {飲|の}みます。'] },
    { id: 'r:kaikei', type: 'say', tgt: 'c000008', sk: 'c:speak', prompt: ['At a restaurant, after eating. Call the staff and politely ask for the bill.', 'レストラン で たべた あと。{店員|てんいん} を よんで、ていねい に かいけい を たのみます。'], to: 'staff', tone: 'polite', model: ['すみません、お{会計|かいけい}を お{願|ねが}いします。'],
      why: ['In many cafés you pay first. Asking for the bill after eating is said to be more common in restaurants.', 'カフェ は さき に はらう みせ も おおい です。たべた あと に かいけい を たのむ の は レストラン で よく つかう と いわれます。'] },
    { id: 'r:mizu-ippai', type: 'say', tgt: 'c000009', sk: 'c:speak', prompt: ['At a café. Politely ask the staff for a glass of water.', 'カフェ で。{店員|てんいん} に ていねい に、みず を たのみます。'], to: 'staff', tone: 'polite', model: ['すみません、お{水|みず}を {一杯|いっぱい} ください。', 'お{水|みず} ください。'] }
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
        ['A short "Huh?" — the person may not know what you need. Saying すみません、もう一度… is clearer.', 'みじかい「え？」だけ だと、なに を して ほしい か つたわりにくい です。「すみません、もう{一度|いちど}…」の ほう が つたわります。']] }
  ];
  NQ.forEach(q => { q.type = 'choice'; q.sk = 'c:know'; q.ans = q.grades.indexOf('best'); });
  // 🔗 同じ 力 の 対応 表（qkit.js の QK.lineage）：表示 だけ 直して id を 変えた 場面。Can-do を 前 の 版 から 引きつぐ
  //   入れて よい の は why が en・note・typo・ruby・order・wording の とき だけ。台帳（lex-ids.js）の RETIRED_Q に 古い id が ある こと
  const SAME = {
    'cd:cafe-friend-2': { of: 'cd:cafe-friend', v: 'v134-p4', why: 'en' },   // 英訳 だけ（What are you having?）。会話・答え・技能 は 同じ
    'cd:cafe-here-2': { of: 'cd:cafe-here', v: 'v134-p7', why: 'wording' }    // 手本 の 言い方 だけ（はい／いいえ の 逆 を なおした）。場面・相手・技能 は 同じ
  };
  if (window.QK && QK.addSame) QK.addSame(SAME);
  window.CJ_TALK = { SCENES, REL, NUANCE, NQ, SAME, TASK, sceneSteps, CD: ['none', 'tried', 'hint', 'self', 'use', 'old'] };
})();
