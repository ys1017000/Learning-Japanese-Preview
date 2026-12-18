/* カード の 裏 の 追加 説明（v84）
   📖 文法 ミニ 解説：文 の 中 の 文法 の 型 を 見つけて、タップ で 開く 短い 説明（最大 2つ）→ 文法 ページ へ
   🔄 言いかえ・反対：文 の 中 の ことば ごと に、代わり に 使える ことば と 反対 の ことば。タップ で 入れかえた 文 を 見せて 読み上げ
   読み込み：common.js の あと（CJ.esc・CJ.t・CJ.speak を 使う） */
(function () {
  "use strict";
  /* 📖 [id, かな（スペース なし）で さがす 正規表現, 見出し, 説明（英語）, 文法 ページ の id, 見出し（日本語）, 説明（日本語）] */
  const GRAMMAR_RULES = [
    ['temoii', /[てで]も?いい(です)?か?[？?]/, '〜てもいい？ = May I…?', 'て-form + もいい？ asks for permission. Polite: 〜てもいいですか？', 'te', '〜ても いい？ ＝ 〜して いい？', 'て の かたち ＋ も いい？ で きょか を きく。ていねい：〜ても いい です か？'],
    ['tekureru', /[てで](くれ(る|ない|ます)|もらえ)/, '〜てくれる？ = Could you…?', 'て-form + くれる？ asks someone to do something for you. くれない？ is softer. Polite: 〜てもらえますか？', 'te', '〜て くれる？ ＝ おねがい', 'て の かたち ＋ くれる？ で たのむ。くれない？ は もっと やわらかい。'],
    ['tekudasai', /[てで]ください/, '〜てください = Please do…', 'て-form + ください is a polite request. To friends just 〜て.', 'te', '〜て ください ＝ ていねい な おねがい', 'ともだち には 〜て だけ で OK。'],
    ['tai', /[いきしちにひみりぎびえけせてねへめれげべ]たい(?!へん|せつ|けん|ふう|かい)/, '〜たい = want to', 'Verb stem + たい = I want to… With な (〜たいな) it sounds like a soft wish.', 'want', '〜たい ＝ 〜したい', 'どうし ＋ たい。な を つける と やわらかい ねがい。'],
    ['masenka', /ません?か[？?]/, '〜ませんか？ = Would you like to…?', 'A polite invitation. Casual: 〜ない？', 'lets', '〜ません か？ ＝ ていねい な さそい', 'ふつう：〜ない？'],
    ['naiInvite', /[あかがさたなばまらわ]ない[？?]/, '〜ない？ = Want to…?', 'Asking with a negative is a soft, casual invitation — easy to say no.', 'lets', '〜ない？ ＝ やわらかい さそい', 'ひてい で きく と、ことわりやすい やさしい さそい に なる。'],
    ['lets', /ましょう/, "〜よう／〜ましょう = Let's…", "Volitional form = let's. Polite: 〜ましょう.", 'lets', '〜よう・〜ましょう ＝ さそう', 'いこう！ ＝ いきましょう！（ていねい）'],
    ['teiru', /[てで](る|いる|います|た)(?![いら])/, '〜てる = doing / state', 'て-form + いる (spoken: てる) = doing now, or a state that continues.', 'teiru', '〜て いる・〜てる', 'いま して いる こと、または つづいて いる じょうたい。'],
    ['exp', /[ただ]こと(が)?(ある|あります|ない)/, '〜たことある = have done (ever)', 'Past + ことがある = have you ever / I have…', 'exp', '〜た こと が ある', 'いま まで に した こと が ある か。'],
    ['plan', /つもり/, '〜つもり = plan to', 'Your intention or plan. Softer than a fixed schedule (よてい).', 'plan', '〜つもり ＝ よてい・きもち', 'じぶん の けいかく。かわる こと も ある。'],
    ['kara', /((だ|です|ます|[いた])から|[ないただ]ので)/, '〜から／〜ので = because', 'Reason + から (casual) / ので (softer, polite). The reason comes first.', 'kara', '〜から・〜ので ＝ りゆう', 'りゆう が さき。ので は やわらかい。'],
    ['kedo', /けど|けれど/, '〜けど = but', 'けど = but (soft, spoken). Often used to soften what comes next.', 'kedo', '〜けど ＝ でも', 'はなし ことば の「でも」。やわらかく する。'],
    ['tara', /[っいきしちにひみりえけせてねめれ][ただ]ら/, '〜たら = if / when', 'Past + ら = if… / when… happens.', 'tara', '〜たら ＝ もし・〜した とき', 'かこ ＋ ら。'],
    ['omou', /とおも(う|います|って)/, '〜とおもう = I think', 'Plain sentence + とおもう = I think (that)…', 'omou', '〜と おもう', 'ふつう の ぶん ＋ と おもう。'],
    ['comp', /のほうが|より/, '〜のほうが = more (comparing)', 'A より B のほうが… = B is more… than A.', 'comp', '〜の ほう が ＝ くらべる', 'A より B の ほう が 〜。'],
    ['sugi', /すぎ/, '〜すぎ = too…', 'Stem + すぎる = too much. 〜すぎ！ alone is a casual reaction.', '', '〜すぎ ＝ 〜しすぎ', 'ふつう より おおすぎ。'],
    ['kana', /かな[？?。〜]?$|かなー/, '〜かな = I wonder', 'かな at the end = I wonder… / maybe. Soft and unsure.', '', '〜かな ＝ 〜だろう か', 'ぶん の おわり の かな ＝ ひとりごと・はっきり しない。'],
    ['chau', /(ちゃう|ちゃった|じゃう|じゃった)/, '〜ちゃう = end up / go ahead', 'Spoken form of 〜てしまう: did it completely, or (didn\'t mean to). Also playful: 〜ちゃう？', '', '〜ちゃう ＝ 〜して しまう', 'はなし ことば。ぜんぶ した、または つい して しまった。'],
    ['nakya', /なきゃ|なくちゃ/, '〜なきゃ = I have to', 'Spoken form of 〜なければ(いけない) = must.', '', '〜なきゃ ＝ 〜しないと', 'はなし ことば の「〜しなければ いけない」。']
  ];
  function grammarFor(kanaList) {
    const txt = kanaList.filter(Boolean).map(s => String(s).replace(/[\s、。]/g, '')), out = [];
    GRAMMAR_RULES.forEach(r => { if (out.length < 2 && txt.some(s => r[1].test(s)) && !out.some(o => o[4] && o[4] === r[4])) out.push(r); });
    return out;
  }
  function grammarHtml(x) {
    if (!window.CJ) return '';
    const esc = CJ.esc, ja = CJ.getPrefs().lang === 'ja', rs = grammarFor([x.c && x.c[0], x.p && x.p[0]]);
    if (!rs.length) return '';
    return '<div class="ct-box">' + rs.map(r => '<details class="ct-gr"><summary>📖 ' + esc(ja ? r[5] : r[2]) + '</summary><div class="ct-body">' + esc(ja ? r[6] : r[3]) +
      (r[4] ? ' <a href="grammar.html?g=' + r[4] + '">' + esc(CJ.t('ct.more')) + ' →</a>' : '') + '</div></details>').join('') + '</div>';
  }

  /* 🔄 言いかえ・反対：キー = 文 の 中 の ことば（スペース で 区切った かな）。a = 代わり に 使える、o = 反対、t = ひとこと */
  // v86：入れかえ ても 文 が 正しい まま の「にた ことば（言い方 の ちがい）」だけ。反対 の ことば は、文 が へん に なる こと が ある ので 出さない
  const SWAP = {
    'すごく': { a: [['とても', 'very (polite / written)'], ['めっちゃ', 'super (casual)']] },
    'とても': { a: [['すごく', 'very (spoken)'], ['めっちゃ', 'super (casual)']] },
    'めっちゃ': { a: [['すごく', 'very'], ['とても', 'very (polite)']] },
    'ちょっと': { a: [['すこし', 'a little (a bit more proper)']] },
    'すこし': { a: [['ちょっと', 'a little (spoken)']] },
    'おいしい': { a: [['うまい', 'tasty (casual, a bit rough)']] },
    'たくさん': { a: [['いっぱい', 'lots (casual)']] },
    'いっぱい': { a: [['たくさん', 'a lot']] },
    'ほんと': { a: [['マジ', 'for real (slang)'], ['ほんとう', 'really (a bit more proper)']] },
    'ほんとう': { a: [['ほんと', 'really (spoken)']] },
    'マジ': { a: [['ほんと', 'really']] },
    'だいじょうぶ': { a: [['へいき', 'fine (casual)']] },
    'へいき': { a: [['だいじょうぶ', "it's OK"]] },
    'わかった': { a: [['りょうかい', 'roger (casual)']] },
    'みんな': { a: [['みなさん', 'everyone (polite)']] },
    'やっぱり': { a: [['やっぱ', 'as expected (casual)']] },
    // v106：よく 出る ことば を 追加（入れかえ ても 文 が 自然 な まま の もの だけ）
    'すき': { a: [['だいすき', 'love it (stronger)']] },
    'だいすき': { a: [['すき', 'like (lighter)']] },
    'すごい': { a: [['やばい', 'amazing (slang)']] },
    'つかれた': { a: [['つかれちゃった', 'got tired (softer, a bit cute)']] },
    'たのしかった': { a: [['おもしろかった', 'was interesting / fun']] },
    'たのしい': { a: [['おもしろい', 'interesting / fun']] },
    'おもしろい': { a: [['たのしい', 'fun']] },
    'ありがとう': { a: [['たすかる', 'that really helps'], ['サンキュー', 'thanks (casual)']] },
    'ごめん': { a: [['ごめんね', 'sorry (softer)'], ['わるい', 'my bad (casual, a bit rough)']] },
    'ひま': { a: [['あいてる', 'free (schedule)']] },
    'もっと': { a: [['もう すこし', 'a little more']] },
    'こんど': { a: [['つぎ', 'next time']] },
    'わからない': { a: [['わかんない', 'don\'t know (spoken)']] },
    'わかんない': { a: [['わからない', 'don\'t know']] },
    'すいた': { a: [['へった', 'got hungry (casual)']] },
    'たべよう': { a: [['たべに いこう', 'let\'s go eat']] },
    'のもう': { a: [['のみに いこう', 'let\'s go for a drink']] },
    'いこう': { a: [['いこっか', 'shall we go (soft)']] },
    'しよう': { a: [['しよっか', 'shall we (soft)']] },
    'かえろう': { a: [['かえろっか', 'shall we head home (soft)']] },
    'たぶん': { a: [['きっと', 'surely (more sure)']] },
    'きっと': { a: [['たぶん', 'probably (less sure)']] },
    'おやすみ': { a: [['おやすみ なさい', 'good night (polite)']] },
    'おはよう': { a: [['おはよう ございます', 'good morning (polite)']] },
    'おつかれさま': { a: [['おつかれ', 'good work (casual)']] },
    'またね': { a: [['じゃあね', 'see you'], ['バイバイ', 'bye']] },
    'じゃあね': { a: [['またね', 'see you again']] },
    'ちかく': { a: [['そば', 'near (softer)']] },
    'あったかい': { a: [['あたたかい', 'warm (standard)']] },
    'あたたかい': { a: [['あったかい', 'warm (spoken)']] },
    'ぜったい': { a: [['かならず', 'definitely (more formal)']] },
    'いつも': { a: [['いっつも', 'always (emphatic, casual)']] },
    'ときどき': { a: [['たまに', 'once in a while']] },
    'たまに': { a: [['ときどき', 'sometimes']] },
    'わりと': { a: [['けっこう', 'quite']] },
    'あとで': { a: [['のちほど', 'later (polite)']] },
    'ごめんなさい': { a: [['すみません', 'sorry / excuse me']] },
    'わかりました': { a: [['かしこまりました', 'certainly (very polite, staff)'], ['しょうち しました', 'understood (business)']] },
    'わかった': { a: [['りょうかい', 'roger (casual)'], ['オッケー', 'OK']] },
  };

  // 文 の ことば（スペース 区切り）から 見つける（最大 3つ）
  function swapFor(kana) {
    const toks = String(kana || '').split(/\s+/), out = [];
    toks.forEach((w, i) => { const core = w.replace(/[？?！!。、〜ー…]+$/, ''); if (out.length < 3 && SWAP[core] && !out.some(o => o.w === core)) out.push({ w: core, i, e: SWAP[core] }); });
    return out;
  }
  function swapHtml(x, f) {
    if (!window.CJ) return '';
    const esc = CJ.esc, form = f || x.c, hits = swapFor(form[0]);
    if (!hits.length) return '';
    const chip = (h, y, kind) => '<button type="button" class="ct-chip ' + kind + '" data-swap="' + esc(form[0]) + '" data-sw-w="' + esc(h.w) + '" data-sw-to="' + esc(y[0]) + '">' + (kind === 'opp' ? '↔ ' : '≈ ') + esc(y[0]) + ' <small>' + esc(y[1]) + '</small></button>';
    return '<div class="ct-box ct-swap"><div class="ct-h">🔄 ' + esc(CJ.t('ct.swap')) + '</div>' + hits.map(h =>
      '<div class="ct-row"><b class="ja">' + esc(h.w) + '</b> ' + (h.e.a || []).map(y => chip(h, y, 'alt')).join('') + 
      (h.e.t ? '<div class="muted" style="font-size:0.75rem;">' + esc(h.e.t) + '</div>' : '') + '</div>').join('') + '<div class="ct-out ja"></div></div>';
  }
  // チップ を タップ → 入れかえた 文 を 出して 読み上げ（どの ページ でも 使える）
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-swap]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const toks = b.dataset.swap.split(/\s+/), w = b.dataset.swW, to = b.dataset.swTo;
    const out = toks.map(tk => tk.replace(/[？?！!。、〜ー…]+$/, '') === w ? to + tk.slice(w.length) : tk).join(' ');
    const box = b.closest('.ct-swap'), o = box && box.querySelector('.ct-out');
    if (o) o.innerHTML = '→ ' + CJ.esc(out) + ' <button type="button" class="tiny-btn" data-say="' + CJ.esc(out) + '">🔊</button>';
    CJ.speak(out);
  }, true);

  window.CJ_TIPS = { GRAMMAR_RULES, grammarFor, grammarHtml, SWAP, swapFor, swapHtml };
})();