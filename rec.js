/* 🧠 新しい 学習 記録 cj_rec（v134-p1、P2-02a）。くわしい 仕様 は docs/P2-DETAIL.md
   ・いま の cj_data・cj_prefs・cj_pt・srs（今日 の 練習）には さわらない。コース の ★・解放 にも 使わない
   ・会話 の 能力 は 'c:…'、JLPT は 'j:…'（習熟度 を 別々 に 記録）
   ・イベント（くわしい 記録）は 30日 分。それ より 前 は、自分 の 端末 の 分 だけ 月 ごと に 集計 する
   ・端末 id は cj_prefs の recDev（バックアップ に 入らない ので、復元 で 複製 されない）
   ・common.js より 前 に 読む（common.js が バックアップ と 復旧 で 使う）。DOM は 使わない（Node の テスト でも 動く） */
(function (root) {
  const KEY = 'cj_rec', KEY_PREFS = 'cj_prefs', KEY_NOTICE = 'cj_rec_notice';
  const I = [1, 3, 7, 14, 30, 60, 180];          // 復習 の 間隔（日）。b = 0〜6
  const KEEP_DAYS = 30, KEEP_DAYS_TIGHT = 7;
  const LIMIT_ITEMS = 8000, LIMIT_EV = 6000, SOFT_BYTES = 1200000;
  const ID_RE = /^[a-z][a-z0-9:-]{1,39}$/;
  const SKILLS = ['c:know', 'c:recall', 'c:build', 'c:speak', 'c:use',
    'j:read', 'j:write', 'j:ctx', 'j:para', 'j:usage', 'j:gram', 'j:order', 'j:text', 'j:rc', 'j:info', 'j:lc'];
  const RESULTS = ['ok', 'ng', 'quick', 'think', 'alt', 'not'];
  const GOOD = { ok: 1, quick: 1 };
  // 旗（ビット）
  const F = { HINT: 1, REPLAY: 2, SAMEDAY: 4, EARLY: 8, EXAM: 16, CLOCK: 32, FULL: 64 };
  const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s));
  const isDev = s => typeof s === 'string' && /^[a-z0-9]{4,12}$/.test(s);

  /* ---------- 日付 ---------- */
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(date, n) { const p = date.split('-').map(Number); const x = new Date(Date.UTC(p[0], p[1] - 1, p[2])); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  const monthOf = date => date.slice(0, 7);
  const devOfEv = e => String(e[0]).split('-')[0];

  /* ---------- 形 ---------- */
  function empty() { return { v: 1, items: {}, ev: [], cut: {}, agg: {} }; }
  // 形 を 確かめて 整える。知らない 上位 の 欄 は 消さない（あとの 版 が 足した もの を 守る）
  function normalize(r) {
    const o = empty();
    if (!r || typeof r !== 'object') return o;
    Object.keys(r).forEach(k => { if (!(k in o)) o[k] = r[k]; });
    if (r.items && typeof r.items === 'object') Object.keys(r.items).forEach(k => {
      const it = r.items[k], p = k.split('|');
      if (!it || p.length !== 2 || !ID_RE.test(p[0]) || SKILLS.indexOf(p[1]) < 0) return;
      const b = Math.floor(Number(it.b));
      if (!(b >= -1 && b <= 6) || !isDate(it.due) || !isDate(it.last)) return;
      o.items[k] = { b, due: it.due, last: it.last, ft: Math.max(0, Math.floor(Number(it.ft) || 0)) };
    });
    if (Array.isArray(r.ev)) r.ev.forEach(e => {
      if (!Array.isArray(e) || e.length < 6) return;
      if (typeof e[0] !== 'string' || !isDev(devOfEv(e)) || !isDate(e[1]) || !ID_RE.test(e[2]) || SKILLS.indexOf(e[3]) < 0 || RESULTS.indexOf(e[4]) < 0) return;
      o.ev.push([e[0], e[1], e[2], e[3], e[4], Math.max(0, Math.floor(Number(e[5]) || 0))]);
    });
    if (r.cut && typeof r.cut === 'object') Object.keys(r.cut).forEach(d => { if (isDev(d) && isDate(r.cut[d])) o.cut[d] = r.cut[d]; });
    if (r.agg && typeof r.agg === 'object') Object.keys(r.agg).forEach(m => {
      if (!/^\d{4}-\d{2}$/.test(m) || !r.agg[m] || typeof r.agg[m] !== 'object') return;
      Object.keys(r.agg[m]).forEach(d => {
        const x = r.agg[m][d]; if (!isDev(d) || !x || typeof x !== 'object') return;
        Object.keys(x).forEach(s => {
          const v = x[s]; if (SKILLS.indexOf(s) < 0 || !Array.isArray(v)) return;
          const n = Math.max(0, Math.floor(Number(v[0]) || 0)), g = Math.min(n, Math.max(0, Math.floor(Number(v[1]) || 0)));
          ((o.agg[m] = o.agg[m] || {})[d] = o.agg[m][d] || {})[s] = [n, g];
        });
      });
    });
    o.ev = dedupeEv(o.ev, o.cut);
    return o;
  }
  // イベント を id で 1つ に まとめ、その 端末 が 集計 ずみ の もの（cut より 前）は 捨てる。並び は id 順
  function dedupeEv(list, cut) {
    const m = new Map();
    list.forEach(e => { const d = devOfEv(e); if (cut[d] && e[1] < cut[d]) return; if (!m.has(e[0])) m.set(e[0], e); });
    return Array.from(m.values()).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  }

  /* ---------- 1回 の 回答（純粋 な 計算） ---------- */
  // 戻り値：{ counted, key, item, ev, full }
  function apply(rec, dev, ts, date, item, skill, result, flags, seq) {
    if (!ID_RE.test(item) || SKILLS.indexOf(skill) < 0 || RESULTS.indexOf(result) < 0) throw new Error('bad record');
    flags = Math.max(0, Math.floor(Number(flags) || 0));
    const key = item + '|' + skill, it = rec.items[key];
    let counted = true;
    if (it) {
      if (date === it.last) { counted = false; flags |= F.SAMEDAY; }            // 同じ 日 の 2回目 以降
      else if (date < it.last) { counted = false; flags |= F.CLOCK; }            // 端末 の 時計 が もどった
      else if (date < it.due) { counted = false; flags |= F.EARLY; }             // 期限 前 の 練習
    }
    if (flags & F.EXAM) counted = false;                                         // 試験 モード は 期限 を 動かさない
    let full = false;
    if (counted && !it && Object.keys(rec.items).length >= LIMIT_ITEMS) { counted = false; full = true; flags |= F.FULL; }
    const evId = dev + '-' + ts.toString(36) + '-' + (seq || 0).toString(36);
    const ev = [evId, date, item, skill, result, flags];
    rec.ev.push(ev);
    let newItem = it || null;
    if (counted) {
      let b = it ? it.b : -1, due;
      const assisted = (flags & (F.HINT | F.REPLAY)) !== 0;
      if (GOOD[result] && !assisted) { b = Math.min(b + 1, 6); due = addDays(date, I[b]); }
      else if (result === 'think') { if (b < 0) b = 0; due = addDays(date, I[b]); }
      else if (GOOD[result] || result === 'alt') { due = addDays(date, 1); }
      else { b = Math.max(b - 2, -1); due = addDays(date, 1); }
      newItem = { b, due, last: date, ft: ts };
      rec.items[key] = newItem;
    }
    return { counted, key, item: newItem, ev, full };
  }

  /* ---------- 集計（自分 の 端末 の 分 だけ） ---------- */
  function addAgg(rec, e) {
    const m = monthOf(e[1]), d = devOfEv(e);
    const a = ((rec.agg[m] = rec.agg[m] || {})[d] = rec.agg[m][d] || {});
    const v = a[e[3]] = a[e[3]] || [0, 0];
    v[0]++; if (GOOD[e[4]]) v[1]++;
  }
  // keepDays より 前 の 自分 の イベント を 集計 して 消す。cut[自分] を 進める
  function fold(rec, dev, today, keepDays) {
    const lim = addDays(today, -(keepDays == null ? KEEP_DAYS : keepDays));
    if (rec.cut[dev] && rec.cut[dev] >= lim) return 0;
    const old = rec.cut[dev] || '';
    let n = 0; const keep = [];
    rec.ev.forEach(e => {
      if (devOfEv(e) === dev && e[1] < lim) { if (!old || e[1] >= old) { addAgg(rec, e); n++; } }
      else keep.push(e);
    });
    rec.ev = keep; rec.cut[dev] = lim;
    return n;
  }
  /* ---------- 2つ の 記録 を 合わせる（バックアップ 形式 8） ---------- */
  // 何回 合わせても、どの 順 で 合わせても 同じ 結果 に なる
  function better(x, y) {   // 同じ キー の items：新しい 日 → その 日 の 最初 の 回答 が 早い ほう → 中身 の 文字 順
    if (x.last !== y.last) return x.last > y.last ? x : y;
    if (x.ft !== y.ft) return x.ft < y.ft ? x : y;
    const sx = JSON.stringify(x), sy = JSON.stringify(y); return sx <= sy ? x : y;
  }
  function merge(a, b) {
    a = normalize(a); b = normalize(b);
    const o = empty();
    Object.keys(a).concat(Object.keys(b)).forEach(k => { if (!(k in o)) o[k] = k in a ? a[k] : b[k]; });
    new Set(Object.keys(a.cut).concat(Object.keys(b.cut))).forEach(d => { const x = a.cut[d] || '', y = b.cut[d] || ''; o.cut[d] = x > y ? x : y; });
    o.ev = dedupeEv(a.ev.concat(b.ev), o.cut);
    [a, b].forEach(s => Object.keys(s.agg).forEach(m => Object.keys(s.agg[m]).forEach(d => Object.keys(s.agg[m][d]).forEach(k => {
      const v = s.agg[m][d][k], cur = ((o.agg[m] = o.agg[m] || {})[d] = o.agg[m][d] || {})[k];
      if (!cur || v[0] > cur[0] || (v[0] === cur[0] && v[1] > cur[1])) o.agg[m][d][k] = v.slice();
    }))));
    new Set(Object.keys(a.items).concat(Object.keys(b.items))).forEach(k => {
      const x = a.items[k], y = b.items[k];
      o.items[k] = !x ? y : !y ? x : better(x, y);
    });
    return o;
  }
  // キー の 順番 を そろえた 文字列（テスト で 比べる ため）
  function canon(o) {
    return JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v)) ? Object.keys(v).sort().reduce((r, x) => (r[x] = v[x], r), {}) : v);
  }
  // 回数 の 合計（イベント ＋ 集計）
  function totals(rec) {
    const t = {}; const add = (s, n, g) => { const v = t[s] = t[s] || [0, 0]; v[0] += n; v[1] += g; };
    rec.ev.forEach(e => add(e[3], 1, GOOD[e[4]] ? 1 : 0));
    Object.keys(rec.agg).forEach(m => Object.keys(rec.agg[m]).forEach(d => Object.keys(rec.agg[m][d]).forEach(s => add(s, rec.agg[m][d][s][0], rec.agg[m][d][s][1]))));
    return t;
  }

  /* ---------- 保存（ブラウザ） ---------- */
  const ls = () => { try { return root.localStorage || null; } catch (e) { return null; } };
  let mem = null;           // 保存 できなかった とき、この 画面 を 開いて いる 間 だけ 持つ
  let seq = 0, lastTs = 0;
  function load() {
    if (mem) return mem;
    const s = ls(); if (!s) return empty();
    try { return normalize(JSON.parse(s.getItem(KEY))); } catch (e) { return empty(); }
  }
  function device() {
    const s = ls(); if (!s) return 'node0000';
    let p = {}; try { p = JSON.parse(s.getItem(KEY_PREFS)) || {}; } catch (e) { p = {}; }
    if (isDev(p.recDev)) return p.recDev;
    const id = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, '0').padEnd(8, '0');
    p.recDev = id;
    try { s.setItem(KEY_PREFS, JSON.stringify(p)); } catch (e) {}
    return id;
  }
  function sizeOf(rec) { return JSON.stringify(rec).length; }
  // 保存。戻り値 { ok, reason }。失敗 したら 前 の 内容 の まま（cj_data などには さわらない）
  function save(rec) {
    const s = ls(); if (!s) return { ok: false, reason: 'nostorage' };
    if (api.blocked) return { ok: false, reason: 'blocked' };
    let text = JSON.stringify(rec);
    // 大きく なったら（または イベント が 多すぎたら）、自分 の 7日 より 前 の イベント も 集計 に まわす
    if (text.length > SOFT_BYTES || rec.ev.length > LIMIT_EV) { fold(rec, device(), dateKey(), KEEP_DAYS_TIGHT); text = JSON.stringify(rec); }
    if (text.length > SOFT_BYTES * 1.5) { mem = rec; notice('size'); return { ok: false, reason: 'size' }; }
    try { s.setItem(KEY, text); mem = null; return { ok: true }; }
    catch (e) { mem = rec; notice('save'); return { ok: false, reason: 'quota' }; }
  }
  // その 日 1回 だけ の お知らせ
  function notice(kind) {
    const s = ls(), today = dateKey(), k = kind + ':' + today;
    try { if (s && s.getItem(KEY_NOTICE) === k) return; if (s) s.setItem(KEY_NOTICE, k); } catch (e) {}
    if (typeof api.onNotice === 'function') { try { api.onNotice(kind); } catch (e) {} }
  }
  // 1回 の 回答 を 記録 する（アプリ から 使う 入口）。期限 前・同じ 日 の 練習 も 履歴 に 残る
  function record(item, skill, result, flags) {
    if (api.blocked) return { saved: false, blocked: true };
    const rec = load(), dev = device(), today = dateKey();
    let ts = Date.now(); if (ts <= lastTs) ts = lastTs; if (ts === lastTs) seq++; else seq = 0; lastTs = ts;
    fold(rec, dev, today);
    const r = apply(rec, dev, ts, today, item, skill, result, flags, seq);
    if (r.full) notice('full');
    const sv = save(rec);
    return { saved: sv.ok, reason: sv.reason, counted: r.counted, item: r.item, full: r.full };
  }
  // 書き出し の 前 に 自分 の 分 を 集計（バックアップ に 30日 より 古い 自分 の イベント を 入れない）
  function forExport() { const rec = load(); fold(rec, device(), dateKey()); return rec; }
  // 期限 が 来た もの（古い 順）
  function dueList(prefix) {
    const rec = load(), today = dateKey();
    return Object.keys(rec.items).filter(k => rec.items[k].due <= today && (!prefix || k.indexOf(prefix) >= 0))
      .sort((a, b) => rec.items[a].due < rec.items[b].due ? -1 : rec.items[a].due > rec.items[b].due ? 1 : (a < b ? -1 : 1));
  }

  const api = { KEY, I, F, SKILLS, RESULTS, LIMIT_ITEMS, LIMIT_EV, SOFT_BYTES, KEEP_DAYS, ID_RE,
    empty, normalize, apply, fold, merge, canon, totals, addDays, dateKey, sizeOf,
    load, save, record, device, forExport, dueList, notice, blocked: false, onNotice: null,
    _reset() { mem = null; seq = 0; lastTs = 0; } };
  root.CJ_REC = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
