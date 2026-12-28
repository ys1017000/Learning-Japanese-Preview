/* 🧩 qkit.js（v134-p2、P3b）：jlpt.html と talk.html の 共通 の 出題・答え合わせ・記録
   ・問題 の 中身（.qk-q）は data-no-kj と data-no-ruby の 中 に、決まった 表記 で 自分 で 書く（自動 の 漢字 変換・ふりがな を 使わない）
     → 漢字読み の 問題 で ふりがな が 答え に ならない。答える 前 は ローマ字・🔊（聴解 の 音声 は のぞく）・ことばタップ・くわしく を 出さない
   ・記録 は CJ_REC.record を 1問 1回。cj_rec の 形 は 変えない（P2）
   ・聴解：音声 を 最後 まで 流せて、台本 を 見ず に 答えた とき だけ j:lc に 記録。音声 が 出ない・台本 を 見た → 記録 しない
   ・Can-do：回答 の 履歴（ev）・ヒント の 有無・別 の 条件 で 判定。b（間隔 の 段階）は 使わない。集計 ずみ で 分からない とき は「判定 できない」
   ・途中 の 状態 は 保存 しない（1回 5〜8問。アプリ の ほか の 練習 と 同じ） */
(function () {
  const t = (k, v) => CJ.t(k, v), esc = s => CJ.esc(s);
  const SELF = ['quick', 'think', 'alt', 'not'];
  const GOOD = new Set(['ok', 'quick', 'think', 'alt']);
  const ja = () => CJ.lang() !== 'en';

  // ---- 表示 ----
  // 'お{茶|ちゃ}を [[飲]]みます' → ふりがな つき（「漢字 だけ」の 設定 なら なし）。[[…]] は ねらい の 語（下線。ふりがな を つけない）
  function jp(s, opt) {
    opt = opt || {};
    const noR = CJ.jaLevel() === 'kanji';
    const one = p => noR || opt.plain ? esc(CJ.plain(p)) : CJ.ruby(p);
    return String(s || '').split(/(\[\[[^\]]*\]\])/).map(part => {
      const m = /^\[\[([^\]]*)\]\]$/.exec(part);
      if (!m) return one(part).replace(/\n/g, '<br>');
      return '<u class="qk-tgt">' + (opt.tgtRuby ? one(m[1]) : esc(CJ.plain(m[1]))) + '</u>';
    }).join('');
  }
  // 読み上げ 用：{漢字|よみ} → よみ。[[ ]] を とる
  function read(s) { return String(s || '').replace(/\[\[|\]\]/g, '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$2'); }
  // [英, ひらがな] → いま の 言語。日本語 は CJ.jaText（{漢字|よみ} は そのまま 使える）
  // «…» の 中 は 漢字 に しない（答え の 読み を 見せる とき。「«みず» と よみます」が「水」に ならない ように）
  /* v134-p8：英語 の 説明 の 中 の 漢字 に ふりがな。読み は 教材 の {漢字|よみ} から 集める（読み が 1つ の もの だけ。2つ 以上 なら つけない） */
  let RD = null;
  function readings() {
    if (RD) return RD; RD = {}; const seen = {};
    const src = JSON.stringify([window.CJ_TALK && [CJ_TALK.SCENES, CJ_TALK.REL, CJ_TALK.NQ], window.CJ_JLPT && CJ_JLPT.Q,
      window.CJ_TALK && (CJ_TALK.THEMES || []).map(x => [x.SCENES, x.REL, x.NQ]), window.CJ_JLPT && (CJ_JLPT.THEMES || []).map(x => x.Q)]);   // v135-p1：ほか の テーマ も
    src.replace(/\{([^|}]+)\|([^}]+)\}/g, (m, k, y) => { (seen[k] = seen[k] || new Set()).add(y); return m; });
    Object.keys(seen).forEach(k => { if (seen[k].size === 1 && /[\u4e00-\u9fff々]/.test(k)) RD[k] = [...seen[k]][0]; });
    return RD;
  }
  function enRuby(s) {
    s = String(s); if (!/[\u4e00-\u9fff々]/.test(s)) return esc(s);
    const R = readings(), keys = Object.keys(R).sort((a, b) => b.length - a.length);
    let out = '', i = 0;
    while (i < s.length) {
      const k = /[\u4e00-\u9fff々]/.test(s[i]) ? keys.find(x => s.startsWith(x, i)) : null;
      if (k) { out += '<ruby>' + esc(k) + '<rt>' + esc(R[k]) + '</rt></ruby>'; i += k.length; } else { out += esc(s[i]); i++; }
    }
    return out;
  }
  function tx(p) {
    if (!p) return ''; if (typeof p === 'string') return esc(p);
    if (!ja()) return enRuby(p[0]);
    const keep = []; const s = String(p[1]).replace(/«([^»]*)»/g, (m, k) => '\u0001' + (keep.push(k) - 1) + '\u0001');
    return esc(CJ.jaText(s)).replace(/\u0001(\d+)\u0001/g, (m, i) => '<span class="no-kj" data-no-kj>' + esc(keep[+i]) + '</span>');
  }
  const WHO = { staff: ['Staff', 'てんいん'], me: ['You', 'あなた'], friend: ['Friend', 'ともだち'], woman: ['Woman', 'おんなのひと'], man: ['Man', 'おとこのひと'] };
  const who = w => { const p = WHO[w] || [w, w]; return esc(ja() ? p[1] : p[0]); };   // 問題 の 中（自動 変換 なし）で 使う ので かな の まま

  // ---- 記録 ----
  function rec(item, sk, result, flags) {
    if (!window.CJ_REC) return { saved: false };
    try { return CJ_REC.record(item, sk, result, flags || 0); } catch (e) { return { saved: false }; }
  }
  // 30日 以内 の 回答 の 履歴（自分 の 端末 と、合わせた ほか の 端末）
  function evFor(item, sk) { const r = CJ_REC.load(); return r.ev.filter(e => e[2] === item && (!sk || e[3] === sk)); }
  /* 🔗「同じ 力」の 対応 表（v134-p5、P3E-REPORT §4）：教材 を 少し 直して id を 変えた とき、Can-do を「まだ」に 戻さない。
     SAME[新しい id] = { of: 古い id, v: 版, why }。why が SAME_WHY の どれか の とき だけ つなぐ（表示 だけ の 直し）。
     正解・◎○△✕・場面 や 相手・技能・問題 の 数 が 変わった ときは つながない（新しい id の まま）。
     読む とき だけ つなぐ。古い 記録 は 書きかえない・移さない。何代 でも さかのぼる（輪 に なって も 止まる） */
  const SAME = {}, SAME_WHY = ['en', 'note', 'typo', 'ruby', 'order', 'wording'];
  function addSame(m) { Object.keys(m || {}).forEach(k => { SAME[k] = m[k]; }); }
  function lineage(id) {
    const out = [id], seen = new Set(out); let c = id;
    while (SAME[c] && SAME[c].of && SAME_WHY.includes(SAME[c].why) && !seen.has(SAME[c].of)) { c = SAME[c].of; seen.add(c); out.push(c); }
    return out;
  }
  // その 力 の 30日 以内 の 回答（いま の id と、つながる 古い id。1つ の 回答 は 1回 だけ）
  function evSame(id, sk) { const ids = new Set(lineage(id)), r = CJ_REC.load(); return r.ev.filter(e => ids.has(e[2]) && (!sk || e[3] === sk)); }
  // 🗣️ Can-do：未練習 none／やってみた tried／ヒントあり hint／自力 self／別条件 use／判定できない old
  function cando(id) {
    // 何代 か の id の 回答 を まとめて、30日 の 中 で いちばん よい もの（1つ の id の とき と 同じ きまり。新しい 方 を 優先 しない）
    const ids = lineage(id), set = new Set(ids), r = CJ_REC.load(), ev = r.ev.filter(e => set.has(e[2]) && !(e[5] & CJ_REC.F.EXAM));
    const good = (e, sk) => e[3] === sk && GOOD.has(e[4]);
    const noHint = e => !(e[5] & CJ_REC.F.HINT);
    if (ev.some(e => good(e, 'c:use') && noHint(e))) return 'use';
    if (ev.some(e => good(e, 'c:speak') && noHint(e))) return 'self';
    if (ev.some(e => (good(e, 'c:speak') || good(e, 'c:use')) && !noHint(e))) return 'hint';
    if (ev.length) return 'tried';
    // イベント が ない のに 項目 が ある ＝ 30日 より 前 の 記録 は 集計（数 だけ）に なった。くわしい 区別 は 推定 しない
    if (Object.keys(r.items).some(k => ids.some(x => k.indexOf(x + '|') === 0))) return 'old';
    return 'none';
  }
  // 正答率：客観 問題（ok/ng）だけ を 分母 に。自己評価 は 別 に 数える。試験 モード は 入れない
  /* v135-p1：テーマ ごと に 分ける。tgts（教材 の id）を わたす と その 教材 だけ、notTgts を わたす と それ を のぞく。
     ☕ カフェ は「ほか の テーマ の 教材 を のぞく」で 数える（前 の 版 の 問題 の 記録 も 今 まで どおり 数える）。どちら も なし なら 前 と 同じ */
  function stats(skills, tgts, notTgts) {
    const r = CJ_REC.load(), set = new Set(skills), ts = tgts ? new Set(tgts) : null, nt = notTgts ? new Set(notTgts) : null; let n = 0, ok = 0, self = 0;
    r.ev.forEach(e => { if (!set.has(e[3]) || (ts && !ts.has(e[2])) || (nt && nt.has(e[2])) || (e[5] & CJ_REC.F.EXAM)) return; if (e[4] === 'ok' || e[4] === 'ng') { n++; if (e[4] === 'ok') ok++; } else self++; });
    return { n, ok, self };
  }
  // 🔁 復習 の 順番：期限 が 来た もの（古い 順）→ 苦手（さいご の 答え が ng/not）→ まだ の もの → のこり
  function queue(list, keyOf) {
    const r = CJ_REC.load(), today = CJ_REC.dateKey(), last = {};
    r.ev.forEach(e => { const k = e[2] + '|' + e[3]; if (!last[k] || e[0] > last[k][0]) last[k] = e; });
    const due = [], weak = [], fresh = [], rest = [];
    list.forEach(q => { const k = keyOf(q), it = r.items[k];
      if (it && it.due <= today) due.push([it.due, q]); else if (last[k] && (last[k][4] === 'ng' || last[k][4] === 'not')) weak.push(q); else if (!it && !last[k]) fresh.push(q); else rest.push(q); });
    due.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    return { due: due.map(x => x[1]), weak, fresh, rest, order: due.map(x => x[1]).concat(weak, fresh, rest) };
  }

  // ---- 音声：台本 の 行 を 順 に 流す。最後 まで 流れたら done(true)。出せない → done(false) ----
  let playTok = 0;
  // lines の 1つ は 文字列 か { s, gap }（gap ＝ その あと の 間、ミリ秒）
  let playing = false;
  function playLines(lines, done) {
    const tok = ++playTok; let i = 0; playing = true;
    const next = () => {
      if (tok !== playTok) return;
      if (i >= lines.length) { playing = false; done && done(true); return; }
      const L = lines[i++], s = read(typeof L === 'string' ? L : L.s), gap = typeof L === 'string' ? 350 : (L.gap || 350);
      const ok = CJ.speak(s, false, () => setTimeout(next, gap));
      if (!ok) { playTok++; playing = false; done && done(false); }
    };
    next();
  }
  const NUM = ['いち', 'に', 'さん', 'よん'];   // 聴解 の 選択肢 の 番号 の 読み
  let current = null;   // いま の 練習（戻る 操作 で 止める ため）
  function stop() { if (current) { current.dead = true; clearInterval(current.timer); if (current.mic) { current.mic = false; try { CJ.abortListen(); } catch (e) {} } current = null; } playTok++; playing = false; try { CJ.headerProgress(0, 0); } catch (e) {} try { CJ.stopSpeak(); CJ.closeSheet(false); } catch (e) {} }
  const canSpeak = () => !!window.speechSynthesis;   // 機械 の 声 が ない（録音 も ない）→ はじめ から 台本 の 練習

  // ---- 1回 の 練習 ----
  // opts: { box, list, title, kind: 'jlpt'|'talk', onEnd(sum), banner }
  function run(opts) {
    stop();
    const S = { i: 0, list: opts.list.slice(), res: [], picked: null, combo: 0, retried: false, dead: false, ord: [], finI: -1, mic: false };
    current = S;
    const box = opts.box;
    const draw = () => {
      if (S.dead) return; clearInterval(S.timer); CJ.stopSpeak(); if (S.mic) { S.micTok++; S.mic = false; try { CJ.abortListen(); } catch (e) {} }
      S.done = S.i >= S.list.length;
      if (S.done && !S.first) S.first = summary();   // 1回目 の 結果（再挑戦 と 分ける）
      box.innerHTML = S.done ? endHtml() : qHtml(S.list[S.i]); bind(); window.scrollTo(0, 0);
      CJ.headerProgress(S.done ? 0 : S.i, S.done ? 0 : S.list.length);
    };

    function head(q) {
      // 進み（3 / 8）は ヘッダー の まん中 に 出す（v134-p4）。もどる は ヘッダー の ←
      return (opts.banner ? '<p class="qk-banner muted">' + esc(opts.banner) + '</p>' : '') +
        (q.fmtName ? '<div class="qk-fmt">' + q.fmtName + '</div>' : '') +
        (q.prompt ? '<p class="qk-prompt">' + tx(q.prompt) + '</p>' : '');
    }
    function qHtml(q) {
      S.picked = null; S.st = { plays: 0, played: false, script: false, hint: false, built: [] };
      S.ord = order(q);
      QK.cur = q; QK.ord = S.ord;   // テスト と 画面 の ため の いま の 問題・表示 の 順（保存 しない）
      let h = '<div class="card qk-card" data-qid="' + esc(q.id) + '">' + head(q);
      if (q.type === 'say') h += sayHtml(q);
      else if (q.type === 'tiles') h += tilesHtml(q);
      else h += choiceHtml(q);
      return h + '<div id="qkAfter"></div></div>';
    }
    // 選択肢 の 表示 の 順（元 の 番号 の 並び）。正解 も 誤答 も まぜる。q.fixedOrder の とき だけ そのまま
    //   ★ の 組み立て・並べる 問題 は、正しい 語順 の まま 出さない
    function order(q) {
      const n = q.type === 'tiles' ? q.pieces.length : (q.type === 'star' ? q.pieces : (q.optsTx || q.opts || [])).length;
      const id = Array.from({ length: n }, (_, i) => i);
      if (q.fixedOrder || n < 2) return id;
      const bad = q.type === 'star' ? [q.order.join(',')] : q.type === 'tiles' ? q.orders.map(o => o.join(',')) : [];
      let o = CJ.shuffle(id);
      for (let k = 0; k < 20 && bad.includes(o.join(',')); k++) o = CJ.shuffle(id);
      return o;
    }
    // 問題 の 中身（ここ は 決まった 表記）
    function body(q) {
      let h = '<div class="qk-q" data-no-kj data-no-ruby>';
      if (q.table) h += '<table class="qk-table">' + q.table.map(r => '<tr>' + r.map(c => '<td>' + jp(c) + '</td>').join('') + '</tr>').join('') + '</table>';
      if (q.passage) h += '<div class="qk-passage">' + jp(q.passage) + '</div>';
      if (q.type === 'star') h += '<div class="qk-stem">' + jp(q.pre || '') + ' ' + q.pieces.map((_, i) => i === q.star ? '<span class="qk-blank">★</span>' : '<span class="qk-blank"></span>').join(' ') + ' ' + jp(q.post || '') + '</div>';
      else if (q.stem) h += '<div class="qk-stem">' + jp(q.stem, { tgtRuby: q.tgtRuby }) + '</div>';
      h += '</div>';
      if (q.audio) h += audioHtml(q);
      return h;
    }
    function audioHtml(q) {
      return '<div class="qk-audio"><button type="button" class="btn qk-play" data-qk-play>🔊 ' + esc(t('tk.listen')) + '</button>' +
        '<button type="button" class="tiny-btn" data-qk-script>📄 ' + esc(t('tk.script')) + '</button>' +
        '<div class="qk-script" data-no-kj data-no-ruby hidden>' + q.audio.lines.map(l => '<div class="qk-line"><b>' + who(l.who) + '</b> ' + jp(l.s) + '</div>').join('') +
        (q.audio.ask ? '<div class="qk-line qk-ask">❓ ' + jp(q.audio.ask) + '</div>' : '') + '</div>' +
        '<p class="muted qk-note" data-qk-anote>' + esc(t('tk.ttsNote')) + '</p></div>';
    }
    // p ＝ 画面 の 上 から の 位置、o ＝ 元 の 番号。聴解 の 番号（1〜3）は 画面 の 位置 で、読み上げ も この 順
    const optLabel = (q, txt, p) => q.audio && q.audio.optAudio ? '<b>' + (p + 1) + '</b><span class="qk-otext" hidden> ' + jp(txt) + '</span>' : jp(txt, { plain: q.fmt === 'hyoki' });
    const optBtn = (p, o, inner) => '<button type="button" class="option-btn qk-opt" data-qk-opt="' + p + '" data-qk-o="' + o + '">' + inner + '</button>';
    function choiceHtml(q) {
      const opts = q.type === 'star' ? q.pieces : q.opts;
      // optsTx ＝ 意味 を 選ぶ 問題（英語／ひらがな の 説明）。ここ は ふつう の 表示（自動 の 漢字・ふりがな あり）
      if (q.optsTx) return body(q) + '<div class="options qk-opts">' + S.ord.map((o, p) => optBtn(p, o, tx(q.optsTx[o]))).join('') + '</div>';
      return body(q) + '<div class="options qk-opts" data-no-kj data-no-ruby>' + S.ord.map((o, p) => optBtn(p, o, optLabel(q, opts[o], p))).join('') + '</div>';
    }
    function tilesHtml(q) {
      return body(q) + '<div class="qk-build" data-no-kj data-no-ruby data-qk-built></div><p class="muted qk-bnote">' + esc(t('tk.tilesNote')) + '</p>' +
        '<div class="qk-tiles" data-no-kj data-no-ruby>' + S.ord.map(k => '<button type="button" class="ll-chip qk-tile" data-qk-tile="' + k + '">' + jp(q.pieces[k]) + '</button>').join('') + '</div>' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary" data-qk-clear>↺ ' + esc(t('tk.clear')) + '</button><button type="button" class="btn" data-qk-check disabled>' + esc(t('tk.check')) + '</button></div>';
    }
    function sayHtml(q) {
      const chips = (q.to || q.tone) ? '<div class="qk-chips">' + (q.to ? '<span class="qk-chip">👤 ' + esc(t('tk.to.' + q.to)) + '</span>' : '') + (q.tone ? '<span class="qk-chip">' + (q.tone === 'polite' ? '🙇 ' : '😊 ') + esc(t('tk.tone.' + q.tone)) + '</span>' : '') + '</div>' : '';
      return chips + '<div class="qk-q" data-no-kj data-no-ruby>' + (q.cue ? '<div class="qk-line"><b>' + who(q.cue.who) + '</b> ' + jp(q.cue.s) + '</div>' : '') + '</div>' +
        (q.cue ? '<button type="button" class="tiny-btn" data-say="' + esc(read(q.cue.s)) + '">🔊 ' + esc(t('tk.listen')) + '</button>' : '') +
        '<div class="qk-hint" data-no-kj data-no-ruby' + (q.hintOpen ? '' : ' hidden') + '>💡 ' + q.model.map(m => jp(m)).join(' ／ ') + '</div>' +
        // v134-p9：ヒント・マイク は 小さい ボタン（改行 しない）。やること の 手順 と ⏱（目安 だけ。記録 しない）
        '<p class="muted qk-how">' + esc(t('tk.sayHow')) + '</p>' +
        '<div class="qk-timer" data-qk-timer aria-hidden="true"><div class="qk-tbar"><i></i><b></b></div><span class="qk-tsec">⏱ ' + esc(t('tk.secs', { n: 0 })) + '</span></div>' +
        '<div class="qk-tools">' + (q.hintOpen ? '' : '<button type="button" class="tiny-btn" data-qk-hint>💡 ' + esc(t('tk.hint')) + '</button>') +
        (CJ.recognitionSupported ? '<button type="button" class="tiny-btn" data-qk-mic>🎙️ ' + esc(t('tk.mic')) + '</button>' : '') + '</div>' +
        // 🎙️ は 任意。対応 して いない 端末 では はじめ から 案内 を 出す（ボタン が ない だけ に しない）
        '<div class="qk-heard" data-qk-heard>' + (CJ.recognitionSupported ? '' : '<p class="muted">🎙️ ' + esc(t('tk.micNo')) + '</p>') + '</div>' +
        '<p class="qk-prompt">' + esc(t('tk.selfQ')) + '</p><div class="options qk-self">' + SELF.map(r => '<button type="button" class="option-btn" data-qk-self="' + r + '">' + esc(t('tk.s.' + r)) + '</button>').join('') + '</div>' +
        '<p class="muted qk-note">' + esc(t('tk.selfNote')) + '</p>';
    }

    function bind() {
      const $q = sel => box.querySelector(sel), q = S.list[S.i];
      if (!q) {
        const rw = $q('[data-qk-retry]'); if (rw) rw.onclick = () => { S.list = S.res.filter(r => r.ok === false).map(r => r.q); S.i = 0; S.finI = -1; S.res = []; S.retried = true; draw(); };
        const ag = $q('[data-qk-again]'); if (ag) ag.onclick = () => { S.i = 0; S.finI = -1; S.res = []; S.first = null; S.retried = false; S.list = opts.list.slice(); draw(); };
        const b = $q('[data-qk-back]'); if (b) b.onclick = () => opts.onEnd && opts.onEnd(summary(), false); return; }
      box.querySelectorAll('[data-qk-opt]').forEach(b => { b.onclick = () => pick(q, S.ord[+b.dataset.qkOpt]); });
      const pl = $q('[data-qk-play]');
      if (pl) {
        const autoScript = () => { showScript(q, true); };
        if (!canSpeak() && !q.audio.lines.some(l => CJ.hasVoice(read(l.s)))) autoScript();
        pl.onclick = () => {
          if (S.picked !== null) { playAll(q, () => {}); return; }
          S.st.plays++;
          playAll(q, ok => { if (ok) S.st.played = true; else autoScript(); });
        };
        $q('[data-qk-script]').onclick = () => showScript(q, false);
      }
      box.querySelectorAll('[data-qk-tile]').forEach(b => { b.onclick = () => { S.st.built.push(+b.dataset.qkTile); b.disabled = true; drawBuilt(q); }; });
      const cl = $q('[data-qk-clear]'); if (cl) cl.onclick = () => { S.st.built = []; box.querySelectorAll('[data-qk-tile]').forEach(b => { b.disabled = false; }); drawBuilt(q); };
      const ck = $q('[data-qk-check]'); if (ck) ck.onclick = () => checkTiles(q);
      const hb = $q('[data-qk-hint]'); if (hb) hb.onclick = () => { S.st.hint = true; $q('.qk-hint').hidden = false; hb.remove(); };
      if (q.hintOpen) S.st.hint = true;
      const mic = $q('[data-qk-mic]');
      if (mic) mic.onclick = () => micToggle(mic, $q('[data-qk-heard]'));
      const tm = $q('[data-qk-timer]');
      if (tm) { const t0 = Date.now(), bar = tm.querySelector('i'), sec = tm.querySelector('.qk-tsec');
        const tick = () => { const s = (Date.now() - t0) / 1000; bar.style.width = Math.min(100, s * 10) + '%'; tm.classList.toggle('late', s > 5); sec.textContent = '⏱ ' + t('tk.secs', { n: Math.floor(s) }); };
        clearInterval(S.timer); S.timer = setInterval(() => { if (S.dead || S.picked !== null) { clearInterval(S.timer); return; } tick(); }, 250); }
      box.querySelectorAll('[data-qk-self]').forEach(b => { b.onclick = () => self(q, b.dataset.qkSelf); });
    }
    // 🎙️ マイク：押す → 「聞いています」と ⏹（もう一度 押す と 止める）、聞こえた 文 を その 場 で 出す、8秒 で 自動 で 止める。
    //   合否 は 決めない（自己評価 の ボタン で 進む）。許可 が ない・聞こえない・使えない とき は 理由 と「自分 で 選んで」の 案内。
    //   音声 は アプリ に 保存 しない（ブラウザ の 音声 認識 を 使う。スピーキング と 同じ）
    function micToggle(btn, out) {
      if (S.mic) { CJ.stopListen(); return; }
      const tok = S.micTok = (S.micTok || 0) + 1, qi = S.i;
      const alive = () => !S.dead && S.i === qi && tok === S.micTok;
      const setBtn = on => { S.mic = on; btn.classList.toggle('on', on); btn.textContent = on ? '⏹ ' + t('tk.micOn') : '🎙️ ' + t('tk.mic'); };
      // 案内 は 漢字 表示 に する、聞こえた 文 は data-no-kj（「うん」→「運」に しない）
      // v134-p10：自分 が 言った ことば は 大きく、ラベル つき の 枠 に（ぱっと 見て わかる ように）。案内 の 文 は 小さい まま
      const show = (msg, said) => { out.innerHTML = said != null
        ? '<div class="qk-said-l">🎙️ ' + esc(msg || t('tk.hearing')) + '</div><div class="qk-said" data-no-kj>' + esc(said || '…') + '</div>'
        : '<p class="muted">🎙️ ' + esc(msg) + '</p>'; };
      show('…');
      const r = CJ.listen({
        onState: on => { if (!alive()) return; setBtn(on); if (on) { show(t('tk.micSay')); clearTimeout(S.micTimer); S.micTimer = setTimeout(() => { if (alive() && S.mic) CJ.stopListen(); }, 8000); } else clearTimeout(S.micTimer); },
        onInterim: s => { if (alive()) show('', s); },
        onFinal: c => { if (alive()) show(t('tk.heard'), (c && c[0]) || ''); },
        onError: m => { if (alive()) show(m + ' ' + t('tk.micAlt')); }
      });
      if (!r) { setBtn(false); show(t('tk.micNo')); }
    }
    function playAll(q, done) {
      // 選択肢 を 音声 で 出す とき は、画面 の 順 に「いち … に … さん …」と 番号 も 読む（番号 の あと と 選択肢 の あと に 間）
      const lines = q.audio.lines.map(l => ({ s: l.s, gap: 500 })).concat(q.audio.ask ? [{ s: q.audio.ask, gap: 900 }] : []);
      if (q.audio.optAudio) S.ord.forEach((o, p) => { lines.push({ s: NUM[p], gap: 450 }); lines.push({ s: q.opts[o], gap: 1000 }); });
      playLines(lines, done);
    }
    function showScript(q, auto) {
      const sc = box.querySelector('.qk-script'); if (!sc) return;
      if (S.picked === null) S.st.script = true;
      sc.hidden = false; box.querySelectorAll('.qk-otext').forEach(e => { e.hidden = false; });
      const n = box.querySelector('[data-qk-anote]'); if (n) n.textContent = t(auto ? 'tk.noAudio' : 'tk.scriptNote');
    }
    function drawBuilt(q) {
      // v134-p8：作った 片 を 押す と その 片 だけ もどる（同じ 字 の 片 が あっても 番号 で 区別）。答えたあと は 押せない
      const el = box.querySelector('[data-qk-built]'), lock = S.picked !== null;
      el.innerHTML = S.st.built.map((k, j) => '<button type="button" class="qk-piece" data-qk-unb="' + j + '"' + (lock ? ' disabled' : '') + ' aria-label="' + esc(t('tk.unbuild')) + '">' + jp(q.pieces[k]) + '</button>').join(' ');
      // v134-p9：ならべた 片 を ゆび（マウス）で うごかす と 並びかえ。うごかさず に 押す と もどる
      el.querySelectorAll('[data-qk-unb]').forEach(b => {
        let sx = 0, sy = 0, pid = null, drag = false;
        const reset = () => { pid = null; drag = false; b.classList.remove('drag'); b.style.transform = ''; };
        b.onpointerdown = e => { if (S.picked !== null) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; drag = false; try { b.setPointerCapture(pid); } catch (x) {} };
        b.onpointermove = e => { if (pid !== e.pointerId) return; const dx = e.clientX - sx, dy = e.clientY - sy;
          if (!drag && Math.hypot(dx, dy) > 8) { drag = true; b.classList.add('drag'); }
          if (drag) { e.preventDefault(); b.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'; } };
        b.onpointerup = e => { if (pid !== e.pointerId) return; const was = drag; reset(); if (!was) return;
          S.dragAt = Date.now(); const from = +b.dataset.qkUnb; let to = from, best = 1e9;
          el.querySelectorAll('[data-qk-unb]').forEach(o => { const r = o.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); if (d < best) { best = d; to = +o.dataset.qkUnb; } });
          if (to !== from) { const k = S.st.built.splice(from, 1)[0]; S.st.built.splice(to, 0, k); }
          drawBuilt(q); };
        b.onpointercancel = reset;
        b.onclick = () => {
          if (S.picked !== null || Date.now() - (S.dragAt || 0) < 400) return;
          const k = S.st.built.splice(+b.dataset.qkUnb, 1)[0];
          const tb = box.querySelector('[data-qk-tile="' + k + '"]'); if (tb) tb.disabled = false; drawBuilt(q); }; });
      box.querySelector('[data-qk-check]').disabled = lock || S.st.built.length !== q.pieces.length;
    }
    function checkTiles(q) {
      const got = S.st.built.join(','), ok = q.orders.some(o => o.join(',') === got);
      if (S.picked !== null) return; S.picked = 'tiles';
      finishQ(q, ok, ok ? 'ok' : 'ng', 0, '<div class="qk-ans" data-no-kj data-no-ruby>✔ ' + q.orders.map(o => jp(o.map(k => q.pieces[k]).join(' '))).join(' ／ ') + '</div>');
      box.querySelectorAll('[data-qk-tile],[data-qk-check],[data-qk-clear],[data-qk-unb]').forEach(b => { b.disabled = true; });
    }
    function pick(q, k) {
      if (S.picked !== null) return;
      if (q.audio && !S.st.played && !S.st.script) { CJ.toast(t('tk.playFirst')); return; }
      S.picked = k;
      const okSet = q.grades ? q.grades.map((g, i) => (g === 'best' || g === 'ok') ? i : -1).filter(i => i >= 0) : (q.ok || [q.ans]), ok = okSet.includes(k);
      box.querySelectorAll('[data-qk-opt]').forEach(b => { const i = S.ord[+b.dataset.qkOpt]; b.disabled = true; if (okSet.includes(i)) b.classList.add('correct'); else if (i === k) b.classList.add('wrong'); });
      box.querySelectorAll('.qk-otext').forEach(e => { e.hidden = false; });
      const sc = box.querySelector('.qk-script'); if (sc) sc.hidden = false;
      // 聴解：音声 を 最後 まで 流して、台本 を 見ず に 答えた とき だけ 記録
      let noRec = false, flags = 0;
      if (q.audio) { if (!S.st.played || S.st.script) noRec = true; else if (S.st.plays > 1) flags |= CJ_REC.F.REPLAY; }
      const opts2 = q.type === 'star' ? q.pieces : q.opts;
      let extra = q.grades ? nuanceTable(q, k) : '<div class="qk-ans" data-no-kj data-no-ruby>✔ ' + (q.optsTx ? tx(q.optsTx[q.ans]) : okSet.map(i => jp(opts2[i])).join(' ／ ')) + (q.type === 'star' ? '<div class="qk-full">' + jp((q.pre || '') + ' ' + q.order.map(i => q.pieces[i]).join(' ') + ' ' + (q.post || '')) + '</div>' : '') + '</div>';
      if (!ok && !q.grades && q.wrong && q.wrong[k]) extra += '<p class="qk-why">✖ ' + tx(q.wrong[k]) + '</p>';
      if (noRec) extra += '<p class="muted qk-note">📄 ' + esc(t('tk.notCounted')) + '</p>';
      finishQ(q, ok, ok ? 'ok' : 'ng', flags, extra, noRec);
    }
    const GR = { best: '◎', ok: '○', meh: '△', no: '✕' };
    function nuanceTable(q, k) {
      return '<div class="qk-nu">' + S.ord.map(o => '<div class="qk-nu-row' + (o === k ? ' me' : '') + '"><span class="qk-gr qk-gr-' + q.grades[o] + '">' + GR[q.grades[o]] + '</span>' +
        '<div><b data-no-kj data-no-ruby>' + jp(q.opts[o]) + '</b><br><small>' + esc(t('tk.gr.' + q.grades[o])) + ' — ' + tx(q.notes[o]) + '</small></div></div>').join('') + '</div>';
    }
    function self(q, r) {
      if (S.picked !== null) return; S.picked = r;
      box.querySelectorAll('[data-qk-self]').forEach(b => { b.disabled = true; if (b.dataset.qkSelf === r) b.classList.add('correct'); });
      // 答えたあと：しぜん な 言い方（手本 と ほか の 言い方）を 出して、自分 の 言い方 と くらべられる ように
      const hb = box.querySelector('[data-qk-hint]'); if (hb) hb.remove();
      const models = '<div class="qk-models" data-no-kj data-no-ruby><b>✅ ' + esc(t('tk.models')) + '</b>' + q.model.map(m => '<div class="qk-model">' + jp(m) + '</div>').join('') + '<p class="muted qk-note">' + esc(t('tk.modelsNote')) + '</p></div>';
      finishQ(q, null, r, S.st.hint ? CJ_REC.F.HINT : 0, models);
    }
    function finishQ(q, ok, result, flags, extra, noRec) {
      if (S.dead || S.finI === S.i) return;   // 同じ 問題 を 2回 記録 しない（2回 押した とき）
      S.finI = S.i;
      if (S.mic) { S.micTok++; S.mic = false; try { CJ.abortListen(); } catch (e) {} }   // 答えたら マイク を 止める
      let saved = null;
      if (!noRec) saved = rec(q.tgt, q.sk, result, flags);
      S.res.push({ q, ok, result, rec: !noRec && saved && saved.saved !== false, hint: !!(flags & CJ_REC.F.HINT) });
      if (ok === true) S.combo++; else if (ok === false) S.combo = 0;
      const after = box.querySelector('#qkAfter');
      let h = extra || '';
      if (q.why) h += '<p class="qk-why">💡 ' + tx(q.why) + '</p>';
      if (q.en) h += '<p class="muted">🇬🇧 ' + esc(q.en) + '</p>';
      if (q.card) h += '<div class="co-after">' + CJ.answerCard({ en: q.card.en, p: window.CJ_LV.form(q.card.p), c: window.CJ_LV.form(q.card.c || q.card.p) }, false) + '</div>';
      if (q.link) h += '<p><a class="tiny-btn" href="' + esc(q.link.href) + '">' + tx(q.link.t) + '</a></p>';
      after.innerHTML = h;
      const last = S.i >= S.list.length - 1;
      const go = () => { S.i++; draw(); };
      const go2 = () => { if (!S.dead) go(); };
      // 自己評価（言えた／まだ）も、客観 の 問題 と 同じ ふぅ の シート（言えた ＝ よろこぶ、まだ ＝ こまり顔）。連続 正解 の 数 には 入れない
      if (q.type === 'say') CJ.resultSheet({ ok: result !== 'not', combo: 0, left: S.list.length - S.i - 1, last, anchor: after, onNext: go2 });
      else CJ.resultSheet({ ok: !!ok, combo: S.combo, left: S.list.length - S.i - 1, last, anchor: after, onNext: go2 });
    }
    // 結果 の 数：all ＝ 答えた 問題、n ＝ 客観（正しい／まちがい が ある）問題、ok ＝ その 正解、self ＝ 自己評価 の 問題（good ＝ 言えた）、
    //   notRec ＝ 聴解 で 記録 しなかった 問題（客観 の 数 には 入る が、記録 には 入らない）。答えて いない 問題 は 数えない
    function summary() {
      const obj = S.res.filter(r => r.ok !== null), self = S.res.filter(r => r.ok === null);
      return { all: S.res.length, total: S.list.length, n: obj.length, ok: obj.filter(r => r.ok).length, self: self.length, selfGood: self.filter(r => r.result !== 'not').length,
        notRec: S.res.filter(r => r.ok !== null && !r.rec).length, res: S.res };
    }
    function endHtml() {
      const s = summary(), wrong = s.n - s.ok, f = S.retried ? S.first : null;
      return '<div class="card co-end" data-qk-sum="' + esc(JSON.stringify({ all: s.all, n: s.n, ok: s.ok, self: s.self, selfGood: s.selfGood, notRec: s.notRec, retry: !!f })) + '">' + CJ.fuu(wrong ? 'happy' : 'cheer', 96) +
        (f ? '<p class="muted" style="text-align:center;">' + esc(t('tk.sumFirst', { all: f.all, ok: f.ok, n: f.n })) + '</p><p style="text-align:center;font-weight:700;">🔁 ' + esc(t('tk.sumRetry')) + '</p>' : '') +
        // v134-p9：大きい 数 は「できた（選ぶ の 正解 ＋ 話す で いえた）／ 答えた 問題」。下 の 表 で 内わけ
        '<div class="score-big">' + (s.ok + s.selfGood) + ' / ' + s.all + '</div><p class="muted" style="text-align:center;margin-top:-.4rem;">' + esc(t('tk.sumDone')) + '</p>' +
        // v134-p8：数 の 意味 を 1行 ずつ（こたえた 数 ＝ 選ぶ 問題 ＋ 話す 問題。答えて いない 問題 は 数えない）
        '<table class="qk-sumt"><tr><th>' + esc(t('tk.sumQ')) + '</th><td>' + esc(t('tk.sumQv', { a: s.all, n: s.total })) + '</td></tr>' +
        (s.n ? '<tr><th>🎯 ' + esc(t('tk.sumObjH')) + '</th><td>' + esc(t('tk.sumObjV', { ok: s.ok, n: s.n })) + '</td></tr>' : '') +
        (s.self ? '<tr><th>🗣️ ' + esc(t('tk.sumSelfH')) + '</th><td>' + esc(t('tk.sumSayV', { n: s.self, g: s.selfGood })) + '</td></tr>' : '') +
        (s.notRec ? '<tr><th>📄 ' + esc(t('tk.sumScriptH')) + '</th><td>' + esc(t('tk.sumScriptV', { n: s.notRec })) + '</td></tr>' : '') + '</table>' +
        (wrong && !S.retried ? '<button class="btn" data-qk-retry>🔁 ' + esc(t('tk.retry', { n: wrong })) + '</button>' : '') +
        '<button class="btn btn-secondary" data-qk-again style="margin-top:0.6rem;">' + esc(t('q.again')) + '</button>' +
        '<button class="btn btn-secondary" data-qk-back style="margin-top:0.6rem;">' + esc(t('tk.back')) + '</button></div>';
    }
    draw();
    return S;
  }

  // ---- 見た目（この 2ページ だけ）----
  const css = '.qk-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.4rem}.qk-banner{font-size:.78rem;margin:.3rem 0}' +
    '.qk-fmt{display:inline-block;font-size:.78rem;font-weight:700;padding:.15rem .6rem;border-radius:999px;border:1px solid var(--border);color:var(--text-muted);margin:.3rem 0}' +
    '.qk-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .5rem}.qk-chip{font-size:.8rem;font-weight:700;padding:.15rem .6rem;border-radius:999px;border:1px solid var(--border);color:var(--text-muted)}' +
    '.qk-models{border:1px solid var(--border);border-radius:12px;padding:.6rem .8rem;margin:.6rem 0;font-size:1.05rem;line-height:2}.qk-model{margin:.1rem 0}' +
    '.qk-sumt{width:100%;border-collapse:collapse;margin:.4rem 0 .8rem;font-size:.92rem;table-layout:fixed}.qk-sumt th{width:55%;text-align:left;font-weight:600;padding:.4rem .3rem;border-bottom:1px solid var(--border);vertical-align:top}.qk-sumt td{text-align:right;padding:.4rem .3rem;border-bottom:1px solid var(--border);vertical-align:top;overflow-wrap:anywhere}' +
    '.qk-tile:disabled{opacity:.3}' +
    '.qk-tools{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}.qk-tools .tiny-btn{white-space:nowrap}.qk-tools .tiny-btn.on{border-color:var(--primary)}' +
    '.qk-how{font-size:.85rem;margin:.5rem 0 .3rem}' +
    '.qk-heard{margin:.4rem 0}.qk-heard p{margin:.3rem 0}.qk-said-l{font-size:.85rem;font-weight:700;color:var(--text-muted);margin-bottom:.25rem}' +
    '.qk-said{font-size:1.35rem;font-weight:700;line-height:1.6;padding:.55rem .8rem;border:2px solid var(--primary);border-radius:12px;background:color-mix(in srgb, var(--primary) 12%, transparent);color:var(--text)}' +
    '.qk-timer{display:flex;align-items:center;gap:.5rem;margin:.2rem 0 .4rem}.qk-tbar{position:relative;flex:1;height:8px;border-radius:99px;background:var(--border);overflow:hidden}' +
    '.qk-tbar i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--primary);border-radius:99px;transition:width .25s linear}' +
    '.qk-tbar b{position:absolute;left:50%;top:0;bottom:0;width:2px;background:var(--text-muted)}.qk-timer.late .qk-tbar i{opacity:.55}.qk-tsec{font-size:.8rem;min-width:3.6em;text-align:right;color:var(--text-muted)}' +
    '@media (prefers-reduced-motion: reduce){.qk-tbar i{transition:none}}' +
    'button.qk-piece{touch-action:none;user-select:none;-webkit-user-select:none}button.qk-piece.drag{position:relative;z-index:5;box-shadow:0 4px 14px rgba(0,0,0,.35);border-color:var(--primary)}' +
    '.qk-bnote{font-size:.78rem;margin:-.2rem 0 .5rem}' +
    'button.qk-piece{font:inherit;color:inherit;background:var(--dk-panel, transparent);border:1px solid var(--border);border-radius:10px;padding:.15rem .5rem;margin:.1rem;cursor:pointer}button.qk-piece:disabled{cursor:default;opacity:.9}' +
    '.qk-prompt{font-weight:700;margin:.5rem 0}.qk-q{font-size:1.15rem;line-height:2.1;margin:.4rem 0 .8rem}.qk-q ruby rt{font-size:.55em}' +
    '.qk-tgt{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}' +
    '.qk-blank{display:inline-block;min-width:3.2em;border-bottom:2px solid var(--text-muted);text-align:center;margin:0 .1em;line-height:1.4}' +
    '.qk-passage{border:1px solid var(--border);border-radius:12px;padding:.7rem .8rem;margin-bottom:.6rem;font-size:1.05rem}' +
    '.qk-table{border-collapse:collapse;width:100%;margin-bottom:.6rem;font-size:1rem}.qk-table td{border:1px solid var(--border);padding:.3rem .5rem}' +
    '.qk-audio{margin:.4rem 0}.qk-play{width:100%}.qk-script{border:1px dashed var(--border);border-radius:12px;padding:.5rem .7rem;margin-top:.5rem}' +
    '.qk-line{margin:.2rem 0}.qk-line b{font-size:.8rem;color:var(--text-muted);margin-right:.3rem}.qk-note{font-size:.78rem}' +
    '.qk-opt{font-size:1.1rem;line-height:1.9}.qk-opt.wrong{border-color:var(--bad)}.qk-ans{font-weight:700;margin:.8rem 0 .3rem;font-size:1.1rem;line-height:2}' +
    '.qk-full{font-weight:400;font-size:1rem}.qk-why{margin:.3rem 0}.qk-hint{border:1px solid var(--border);border-radius:12px;padding:.5rem .7rem;margin:.5rem 0;font-size:1.1rem;line-height:2}' +
    '.qk-build{min-height:3rem;border:1px dashed var(--border);border-radius:12px;padding:.5rem;margin:.4rem 0;font-size:1.1rem}.qk-tiles{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.6rem}' +
    '.qk-piece{display:inline-block;padding:.1rem .4rem;border-radius:8px;background:var(--dk-panel, var(--card-bg))}' +
    '.qk-list{display:flex;flex-direction:column;gap:.5rem}.qk-row{display:flex;align-items:center;gap:.6rem;width:100%;text-align:left}.qk-row .qk-st{margin-left:auto;font-size:.78rem;color:var(--text-muted);text-align:right}' +
    '.qk-nu{margin:.6rem 0}.qk-nu-row{display:flex;gap:.6rem;align-items:flex-start;padding:.45rem .2rem;border-bottom:1px solid var(--border)}.qk-nu-row.me{background:var(--dk-panel, var(--card-bg));border-radius:10px}' +
    '.qk-gr{font-weight:800;font-size:1.2rem;min-width:1.4em;text-align:center}.qk-gr-best,.qk-gr-ok{color:var(--good, #2E9E5B)}.qk-gr-no{color:var(--bad, #e0517a)}' +
    '.qk-row[disabled]{opacity:.55}.qk-tabs{display:flex;gap:.4rem;margin-bottom:.8rem}.qk-tabs button{flex:1}.qk-tabs button.on{border-color:var(--primary);color:var(--primary);font-weight:700}';
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 途中 で やめる とき の 確認 の 文（答えた 問題 が あって、まだ 終わって いない とき だけ）
  function leaveMsg() { if (!current || current.done || !current.res.length) return ''; return t('tk.leaveQ', { n: current.res.length }); }
  window.QK = { jp, read, tx, who, rec, evFor, evSame, lineage, addSame, SAME, SAME_WHY, cando, stats, queue, run, stop, playLines, leaveMsg, SELF, GOOD, NUM, running: () => !!current, isDone: () => !!(current && current.done), isPlaying: () => playing };
})();
