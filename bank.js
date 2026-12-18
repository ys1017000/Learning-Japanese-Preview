/* マルちゃんのペースでいいよ - 文の倉庫（アプリの文を全部ひとつにまとめて、漢字・単語と自動でつなぐ）
   読み込む順番：data.js, grammar-data.js, read-data.js, examples-data.js, kanji-data.js, words-data.js, common.js, bank.js
   item = { key, src: 'card'|'rp'|'gr'|'rd'|'ex'|'pk'（同梱 パック）|'my'（追加 ファイル）, en, c: [ひらがな, ローマ字, 漢字の書き方], p: [...], tag: 文法タグ, txt: 漢字の文（さがす用） } */
(function () {
  "use strict";
  const D = window.CJ_DATA, G = window.CJ_GRAMMAR ? window.CJ_GRAMMAR.GRAMMAR : [], R = window.CJ_READ ? window.CJ_READ.PASSAGES : [];
  const E = window.CJ_EXAMPLES ? window.CJ_EXAMPLES.EXAMPLES : [], K = window.CJ_KANJI ? window.CJ_KANJI.KANJI : [], W = window.CJ_WORDS ? window.CJ_WORDS.WORDS : [];
  const items = [];
  D.CARDS.forEach(c => items.push({ key: 'card:' + c.id, src: 'card', en: c.en, c: c.c, p: c.p, tag: '', pw: c.pw, only: c.only }));
  // カードの「こたえかた」。r[4] = ていねい な こたえ（あれば タップ で切り替え）。ない もの は カード と 同じ 場面（🤗/🏫）
  D.CARDS.forEach(c => (c.r || []).forEach((r, i) => {
    const f = [r[0], r[1], r[3]], pf = r[4] || f, only = r[4] ? c.only : (c.only || 'c');
    items.push({ key: 'rp:' + c.id + ':' + i, src: 'rp', en: r[2], c: only === 'p' ? pf : f, p: only === 'c' ? f : pf, tag: '', only });
  }));
  G.forEach(g => g.ex.forEach((e, i) => items.push({ key: 'gr:' + g.id + ':' + i, src: 'gr', en: e[0], c: [e[1], e[2], e[5]], p: [e[3], e[4], e[6]], tag: g.tag, gid: g.id, only: e[7] })));
  R.forEach(p => p.lines.forEach((l, i) => items.push({ key: 'rd:' + p.id + ':' + i, src: 'rd', en: l[0], c: l[1], p: l[2], tag: '', pid: p.id, only: l[3] })));
  E.forEach(e => items.push({ key: 'ex:' + e[0], src: 'ex', en: e[1], c: e[2], p: e[3], tag: '', only: e[4] }));
  // 📚 レベル別 カード（level-cards-n5/n4/n3.js。v89）
  const LV = window.CJ_LV;
  if (LV) (window.CJ_LEVEL_CARDS || []).forEach(set => set.cards.forEach(r => {
    const c = LV.form(r[1]), p = LV.form(r[2]);
    items.push({ key: 'lv:' + set.lv + ':' + LV.hash(r[0] + '|' + c[0]), src: 'lv', en: r[0], c, p, tag: '', only: r[3], lv: set.lv });
  }));
  // 🗣️ スピーキング の ユニット の 文（speak-data.js を よんだ ページ だけ。v127）。キー 'sp:s1.l1:0'
  const SP = window.CJ_SPEAK;
  if (SP && LV) SP.UNITS.forEach(u => u.lessons.forEach(l => l.s.forEach((x, i) => {
    const p = LV.form(x.p), c = x.c ? LV.form(x.c) : p;
    items.push({ key: SP.key(u, l) + ':' + i, src: 'sp', en: x.en, c, p, tag: '', only: x.c ? undefined : 'p', lv: u.lv, sp: SP.key(u, l) });
  })));
  // 📦 同梱 パック（packs-data.js）と ➕ 追加 ファイル の カード（保存 データ の custom）（v84）
  const addCard = (key, src, x, pack) => {
    const c = x.c || x.p, p = x.p || x.c; if (!c) return;
    items.push({ key, src, en: x.en, c, p, tag: '', only: x.only || (!x.c ? 'p' : !x.p ? 'c' : undefined), pack, note: x.note || '', sOwn: x.s || null });
  };
  (window.CJ_PACKS || []).forEach(pk => (pk.cards || []).forEach(x => addCard('pk:' + pk.id + ':' + x.id, 'pk', x, pk.id)));
  (CJ.getData().custom || []).forEach(x => addCard('my:' + x.id, 'my', x, 'my'));
  // 🔥 スラング（slang-data.js）：ふつう の 文 が 同じ なら つける（ていねい だけ の 文 には つけない）
  const SL = window.CJ_SLANG || {};
  items.forEach(it => { const s = it.only !== 'p' && SL[it.c[0]]; if (s) { it.s = [s[0], s[1], s[2]]; it.sNote = s[3] || ''; } });
  items.forEach(it => { if (it.sOwn && !it.s) it.s = it.sOwn; delete it.sOwn; });
  items.forEach(it => { it.txt = CJ.plain(it.c[2]) + '\n' + CJ.plain(it.p[2]); });
  // レベル：レベル別 カード は その レベル、文法 の 例文 は 文法 の レベル、ほか は N5（まいにち の きほん）
  // v91：レベル別 カード 以外 は 自動 で きめる（文法・レベル別 単語・漢字）。文法 の 例文 は 文法 の レベル より 下 に しない。見直し で なおした もの は LV_FIX
  const NUM = { n5: 1, n4: 2, n3: 3 };
  items.forEach(it => {
    if (it.lv) return;
    if (!LV) { it.lv = 'n5'; return; }
    if (LV.LV_FIX[it.key]) { it.lv = LV.LV_FIX[it.key]; return; }
    const forms = it.only === 'c' ? [it.c] : it.only === 'p' ? [it.p] : [it.c, it.p];
    let lv = LV.classify(forms); const g = it.src === 'gr' && LV.GRAMMAR_LV[it.gid];
    if (g && NUM[g] > NUM[lv]) lv = g;
    it.lv = lv;
  });
  const byKey = {}; items.forEach(it => { byKey[it.key] = it; });
  const kanjiBy = {}; K.forEach(k => { kanjiBy[k.k] = k; });
  const wordBy = {}; W.forEach(w => { wordBy[w.id] = w; });

  // 同じ文（ふつう の ひらがな が同じ）は1つだけにする
  function uniq(list) { const seen = new Set(); return list.filter(it => { if (seen.has(it.c[0])) return false; seen.add(it.c[0]); return true; }); }
  function withKanji(ch) { return uniq(items.filter(it => it.txt.includes(ch))); }
  function withWord(w) { return uniq(items.filter(it => it.txt.includes(w.m))); }
  // 文の中の漢字（アプリにある漢字だけ）と単語
  function kanjiIn(it) { return Array.from(new Set(Array.from(it.txt).filter(ch => kanjiBy[ch]))); }
  function wordsIn(it) { return W.filter(w => it.txt.includes(w.m)); }
  // 「🔗 この文の漢字・単語」リンク
  function linksHtml(it, max) {
    const ks = kanjiIn(it).slice(0, max || 8), ws = wordsIn(it).slice(0, max || 6);
    if (!ks.length && !ws.length) return '';
    return '<div class="link-row">' +
      ks.map(k => '<a class="link-chip kj" href="kanji.html?k=' + encodeURIComponent(k) + '">✍️ ' + CJ.esc(k) + '</a>').join('') +
      ws.map(w => '<a class="link-chip wd" href="words.html?w=' + encodeURIComponent(w.id) + '">📝 ' + CJ.esc(w.id) + '</a>').join('') + '</div>';
  }
  /* ---------- 🈁 漢字 の 書き方 を うめる（v96） ----------
     ひらがな だけ に なって いる ことば を、アプリ の ほか の 文 で 漢字 に して いる 書き方（と i18n の CJ_JK）で 漢字＋ふりがな に する。
     ・ことば の 区切り は ひらがな の スペース。漢字 の 書き方 と 1つずつ 合わせる（合わない 文 は そのまま）
     ・同じ よみ で ちがう 漢字 が ある ことば（はし・かみ など）は つかわない */
  const PUNCT = /[？?！!。、〜ー…「」]+$/;
  function chunks(kj) {
    const out = []; const re = /\{([^|}]+)\|([^}]+)\}|([\s\S])/g; let m;
    while ((m = re.exec(kj))) { if (m[1]) out.push({ s: m[0], r: m[2], k: true }); else if (/[一-鿿]/.test(m[3])) return null; else out.push({ s: m[3], r: m[3] }); }
    return out;
  }
  // [{ tok, seg }]：ひらがな の ことば と、それ に あたる 漢字 の 書き方
  function align(form) {
    const toks = String(form[0] || '').split(/\s+/).filter(Boolean), ch = chunks(String(form[2] || '')); if (!ch) return null;
    const cs = ch.filter(c => c.r.trim()), out = []; let ci = 0;
    for (const tok of toks) {
      let need = tok.length, seg = '';
      while (need > 0 && ci < cs.length) { const c = cs[ci]; if (c.r.length > need) return null; seg += c.s; need -= c.r.length; ci++; }
      if (need !== 0) return null;
      out.push({ tok, seg });
    }
    return ci === cs.length ? out : null;
  }
  const hasKj = s => /[一-鿿]/.test(s);
  const DICT = {}, BAD = new Set();
  const learn = (key, val) => { if (!key || key.length < 2 || BAD.has(key)) return; if (DICT[key] && DICT[key] !== val) { delete DICT[key]; BAD.add(key); return; } DICT[key] = val; };
  const allForms = it => [it.c, it.p, it.s].filter(Boolean);
  items.forEach(it => allForms(it).forEach(f => { const a = align(f); if (a) a.forEach(x => { const core = x.tok.replace(PUNCT, ''); if (/^[ぁ-ん]+$/.test(core) && hasKj(x.seg)) learn(core, x.seg.replace(PUNCT, '')); }); }));
  Object.entries((window.CJ_LV && window.CJ_LV.KJ_MORE) || {}).forEach(([k, v]) => { if (!DICT[k]) { DICT[k] = v; BAD.delete(k); } });
  Object.entries(window.CJ_JK || {}).forEach(([k, v]) => { if (!DICT[k] && !BAD.has(k) && k.length >= 2 && /^[ぁ-ん]+$/.test(k)) DICT[k] = String(v).replace(/([^\s(（]+?)\(([^)]+)\)/g, (m0, a, b) => { const head = a.match(/[一-鿿]+$/); return head ? a.slice(0, a.length - head[0].length) + '{' + head[0] + '|' + b + '}' : m0; }); });
  // 同じ よみ で 意味 が ちがう ことば は 漢字 に しない（地震／自信、暑い／熱い、〜みたい（ようだ）／見たい など）
  ['じしん', 'かい', 'ちょ', 'やく', 'ふり', 'よう', 'あつい', 'こい', 'つき', 'みたい', 'かた', 'かん', 'まいて', 'したの', 'きる', 'かね', 'おもい', 'はし', 'かみ', 'あめ', 'あう'].forEach(k => delete DICT[k]);
  DICT['かえる'] = '{帰|かえ}る';
  function kjFill(form) {
    if (!form) return form; const a = align(form); if (!a) return form;
    let changed = false;
    const kj = a.map(x => { if (hasKj(x.seg)) return x.seg; const core = x.tok.replace(PUNCT, ''), v = DICT[core]; if (!v || !hasKj(v) || x.seg.replace(PUNCT, '') !== core) return x.seg; changed = true; return v + x.seg.slice(core.length); });
    return changed ? [form[0], form[1], kj.join('')] : form;
  }
  // もと の データ（カード・よむ・例文 など）の 配列 も そのまま なおす ので、ほか の ページ でも 漢字 に なる
  items.forEach(it => { [it.c, it.p, it.s].forEach(f => { if (!f) return; const nf = kjFill(f); if (nf !== f) f[2] = nf[2]; }); it.txt = CJ.plain(it.c[2]) + '\n' + CJ.plain(it.p[2]); });
  // カード の こたえかた（cards.html は もと の r を 使う）
  D.CARDS.forEach(c => (c.r || []).forEach(r => { const a = kjFill([r[0], r[1], r[3]]); r[3] = a[2]; if (Array.isArray(r[4])) { const b = kjFill(r[4]); r[4][2] = b[2]; } }));

  window.CJ_BANK = { kjFill, KJ_DICT: DICT, items, byKey, kanjiBy, wordBy, withKanji, withWord, kanjiIn, wordsIn, linksHtml };
})();
