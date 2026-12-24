/* 📇 教材 の 索引 の しくみ（v134-p1、P2-01）。データ は lex-n5.js・lex-kanji.js・lex-grammar.js、台帳 は lex-ids.js
   ・id の きまり：^[a-z][a-z0-9:-]{1,39}$（漢字 は k:u＋16進。例 k:u75c5＝病）。id に レベル を 入れない
   ・sig ＝ 語義 の 署名、ts ＝ 参照先 の 中身 の 署名。変わったら テスト（tests/lex.test.js）で 気づく
   ・いま の ページ は 読まない。DOM を 使わない（Node の テスト でも 動く） */
(function (root) {
  const ID_RE = /^[a-z][a-z0-9:-]{1,39}$/;
  const LV = ['n5', 'n4', 'n3', 'n2', 'n1'];
  const CONF = ['high', 'mid', 'low', 'unchecked'];
  const TALK_IMP = ['core', 'high', 'mid', 'low'];
  const TALK_WHEN = ['first', 'early', 'mid', 'later'];
  // 短い ハッシュ（FNV-1a 32bit → 16進 8けた）
  function hash(s) { let h = 0x811c9dc5; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
  // 語義 の 署名：かな・品詞・意味（漢字 は 字・意味）。表記 や レベル は 入れない（変わって も 同じ 語義）
  function sigOf(x) {
    if (x.ch) return hash('k|' + x.ch + '|' + (x.gloss || ''));
    if (x.fn) return hash('g|' + x.id + '|' + x.fn + '|' + (x.gloss || ''));
    return hash('w|' + (x.kana || '') + '|' + (x.pos || '') + '|' + (x.gloss || ''));
  }
  const stripR = s => String(s || '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$2').replace(/\s+/g, '');
  // 参照先 を 探す。戻り値：見つかった 数 と 中身 の 文字列
  function findRef(r) {
    const W = root;
    if (r.f === 'course' || r.f === 'courseg') {
      const u = ((W.CJ_COURSE || {}).UNITS || []).find(x => x.id === r.u); if (!u) return { n: 0 };
      const l = u.lessons.find(x => x.id === r.l); if (!l) return { n: 0 };
      if (r.f === 'courseg') return { n: 1, text: u.id + '|' + l.id + '|' + l.t };
      const hits = (l.w || []).filter(w => w[0] === r.k);
      return { n: hits.length, text: hits[0] ? hits[0][0] + '|' + hits[0][2] + '|' + hits[0][3] : '' };
    }
    if (r.f === 'words') {
      const hits = (((W.CJ_WORDS || {}).WORDS) || []).filter(w => w.id === r.id);
      return { n: hits.length, text: hits[0] ? hits[0].kana + '|' + hits[0].kj + '|' + hits[0].en : '' };
    }
    if (r.f === 'kanji') {
      const hits = (((W.CJ_KANJI || {}).KANJI) || []).filter(k => k.k === r.k);
      return { n: hits.length, text: hits[0] ? hits[0].k + '|' + hits[0].m : '' };
    }
    if (r.f === 'pattern') {
      const hits = (((W.CJ_PATTERNS || {}).PATTERNS) || []).filter(p => p.id === r.id);
      return { n: hits.length, text: hits[0] ? hits[0].id + '|' + hits[0].chunk : '' };
    }
    return { n: -1 };
  }
  function targetSig(r) { const f = findRef(r); return f.n === 1 ? hash(f.text) : null; }
  // まとめ：全部 の 項目
  function all(L) { L = L || root.CJ_LEX || {}; return [].concat(L.n5 || [], L.n4 || [], L.n3 || [], L.kanji || [], L.grammar || []); }
  function byId(id, L) { return all(L).find(x => x.id === id) || null; }
  // コース の 単語 から 索引 を 引く（これから の 任意 リンク 用）
  function forCourseWord(u, l, kana, L) { return all(L).filter(x => (x.refs || []).some(r => r.f === 'course' && r.u === u && r.l === l && r.k === kana)); }

  // 🔎 検査：戻り値 は 問題 の 一覧（空 なら OK）
  function check(L, ledger) {
    L = L || root.CJ_LEX || {}; ledger = ledger || L.ledger || { NEXT: {}, ISSUED: {}, RETIRED: [] };
    const errs = [], items = all(L), seen = new Set();
    const retired = new Set((ledger.RETIRED || []).map(r => r.id));
    items.forEach(x => {
      const where = x.id || JSON.stringify(x).slice(0, 40);
      if (!ID_RE.test(x.id || '')) errs.push('id の 形：' + where);
      if (seen.has(x.id)) errs.push('id の 重複：' + where); seen.add(x.id);
      if (x.ch && x.id !== 'k:u' + x.ch.codePointAt(0).toString(16)) errs.push('漢字 id と 字 が 合わない：' + where);
      if (!(x.lv === null || LV.indexOf(x.lv) >= 0)) errs.push('lv：' + where);
      if (CONF.indexOf(x.lvConf) < 0) errs.push('lvConf：' + where);
      if (!x.ch && !(x.talkImp == null || TALK_IMP.indexOf(x.talkImp) >= 0)) errs.push('talkImp：' + where);
      if (!x.ch && !(x.talkWhen == null || TALK_WHEN.indexOf(x.talkWhen) >= 0)) errs.push('talkWhen：' + where);
      // 語義 の 署名
      if (x.sig !== sigOf(x)) errs.push('sig が 中身 と 合わない（語義 を 変えた？）：' + where);
      if (!(x.id in (ledger.ISSUED || {}))) errs.push('台帳 に ない id：' + where);
      else if (ledger.ISSUED[x.id] !== x.sig) errs.push('台帳 の sig と ちがう（語義 が 変わった なら 新しい id に）：' + where);
      if (retired.has(x.id)) errs.push('廃止 した id を 使って いる：' + where);
      const m = /^([wce])(\d{6})$/.exec(x.id || '');
      if (m && ledger.NEXT && ledger.NEXT[m[1]] != null && Number(m[2]) >= ledger.NEXT[m[1]]) errs.push('NEXT より 大きい 番号：' + where);
      // 参照
      (x.refs || []).forEach(r => {
        const f = findRef(r);
        if (f.n !== 1) errs.push('参照 が ' + (f.n < 0 ? 'わからない 種類' : f.n + '件') + '：' + where + ' → ' + JSON.stringify(r));
        else if (r.ts !== hash(f.text)) errs.push('参照先 の 中身 が 変わった（ts を 確認）：' + where + ' → ' + JSON.stringify(r));
      });
      if (!x.isNew && !x.ch && x.id[0] !== 'g' && !(x.refs || []).length) errs.push('参照 が ない（新しい 教材 なら isNew）：' + where);
    });
    // rel の 先 が ある か
    items.forEach(x => { const rel = x.rel || {}; Object.keys(rel).forEach(k => (rel[k] || []).forEach(id => { if (!seen.has(id)) errs.push('rel の 先 が ない：' + x.id + ' → ' + id); })); });
    // 台帳：索引 に ない id は RETIRED に ある こと
    Object.keys(ledger.ISSUED || {}).forEach(id => { if (!seen.has(id) && !retired.has(id)) errs.push('台帳 に ある が 索引 にも RETIRED にも ない：' + id); });
    return errs;
  }
  // 既存 の 教材 の うち、索引 に まだ ない もの（数 を 出す だけ。段階 的 に 減らす）
  function unmapped(unitIds, L) {
    const mapped = new Set(all(L).flatMap(x => (x.refs || []).filter(r => r.f === 'course').map(r => r.u + '|' + r.l + '|' + r.k)));
    const out = [];
    ((root.CJ_COURSE || {}).UNITS || []).forEach(u => { if (unitIds && unitIds.indexOf(u.id) < 0) return; u.lessons.forEach(l => (l.w || []).forEach(w => { const k = u.id + '|' + l.id + '|' + w[0]; if (!mapped.has(k)) out.push(k); })); });
    return out;
  }
  const api = { ID_RE, LV, CONF, TALK_IMP, TALK_WHEN, hash, sigOf, findRef, targetSig, all, byId, forCourseWord, check, unmapped, stripR };
  root.CJ_LEX_CORE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
