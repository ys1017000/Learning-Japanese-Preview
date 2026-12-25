/* マルちゃんのペースでいいよ - 共通スクリプト（window.CJ で各ページから使う） */
(function () {
  "use strict";

  const KEY_DATA = 'cj_data';         // 学習データ（バックアップ対象）
  const KEY_PREFS = 'cj_prefs';       // 設定（端末ごと・バックアップ対象外）
  const APP_VERSION = 'v134-p9';
  const DATA_VERSION = 6;             // v6（アプリ v117）: 📚 コース の 進み(course)。v5 まで の データ も その まま 読める
  // まえ：DATA_VERSION 5;             // v5（アプリ v84）: お気に入り(fav)・お休み(rest)・間隔反復(srs)・メモ(notes)・追加カード(custom)・日ごと の 結果(daily.*.x)
  const DATA_VERSION_OLD = 4;             // v2: 漢字(kanji)・音読(read) / v3: 練習カード(prac)・日替わり(daily) / v4: 質問(asks)・都道府県(pref)。古い形もそのまま読める
  const BACKUP_APP_ID = 'casual-japanese-backup';
  const BACKUP_VERSION = 8;           // v8（v134-p1）：🧠 新しい 学習 記録（rec ＝ cj_rec）を 追加。v1〜v7 の バックアップ も 読み込める（cj_rec は 消さない）
  // まえ：BACKUP_VERSION 7;           // v7：📚 コース の 進み(course) を 追加。v1〜v6 の バックアップ も 読み込める
  // まえ：BACKUP_VERSION 6;           // v6：fav・rest・srs・notes・custom を 追加。v1〜v5 の バックアップ も 読み込める
  const BACKUP_VERSION_OLD = 5;           // v5：型 の 記録（patterns）を 追加。v1〜v4 の バックアップ も 読み込める
  const KEY_PT = 'cj_pt';             // 🔁 型 の 記録（⭕△❌ の 回数・最後 の 結果・日付）。バックアップ 対象
  const KEY_REC = 'cj_rec';           // 🧠 新しい 学習 記録（rec.js）。バックアップ 形式 8 から 対象
  const KEY_TX = 'cj_import_tx';      // 読みこみ の 途中 の 目じるし ＋ 読みこむ 前 の 中身（途中 で 終わったら 次 に 開いた とき 元 に もどす）
  // 🛟 復旧 が 終わる まで は 記録 を 保存 しない（不整合 な 記録 で 学習 を 続けない）
  let RECOVERY_PENDING = false;

  /* ---------- 基本ユーティリティ ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // 端末のローカル日付 (YYYY-MM-DD)
  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, val) { try { localStorage.setItem(key, val); return true; } catch (e) { return false; } }
  function shuffle(a) { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }

  /* ---------- 設定 ---------- */
  const DEFAULT_PREFS = { romaji: true, rate: 0.9, autoSpeak: true, lang: 'ja', jaStyle: 'kanji', jaLevel: 'ruby', langPicked: false, langInitV: 1, readKanji: true, theme: 'matcha', drillSecs: 5, voiceMode: 'natural', voiceName: '', voiceNoted: false, voiceSrc: 'yoh' };   // voiceSrc: 'yoh' = かんりしゃ の録音があれば それ、'tts' = いつも 機械の声
  const THEMES = ['pink', 'matcha', 'sky', 'night'];
  function getPrefs() {
    try {
      const raw = JSON.parse(safeGet(KEY_PREFS)) || {};
      const p = Object.assign({}, DEFAULT_PREFS, raw);
      // v133：はじめて開く人だけ 日本語（漢字＋ふりがな）で始まる。
      // v132 までに使っていた人は、言語・漢字の表示を そのまま にする（当時のさいしょの値で うめる）。
      if (Object.keys(raw).length && raw.langInitV !== 1) {
        p.lang = raw.lang === 'ja' ? 'ja' : 'en';
        p.jaStyle = raw.jaStyle === 'kanji' ? 'kanji' : 'kana';
        p.readKanji = raw.readKanji === true;
        if (!['kana', 'ruby', 'kanji'].includes(raw.jaLevel)) p.jaLevel = p.readKanji ? 'ruby' : 'kana';
        p.langPicked = true; p.langInitV = 1;
        safeSet(KEY_PREFS, JSON.stringify(p));
      }
      return p;
    } catch (e) { return Object.assign({}, DEFAULT_PREFS); }
  }
  function setPref(k, v) { const p = getPrefs(); p[k] = v; safeSet(KEY_PREFS, JSON.stringify(p)); applyPrefs(); }
  // ローマ字の表示/非表示は body のクラスで切り替える（.romaji を隠す）
  function applyPrefs() {
    if (!document.body) return;
    const p = getPrefs();
    document.body.classList.toggle('no-romaji', !p.romaji);
    // 色のテーマ（🌸 ピンク / 🍵 まっちゃ / 🫧 パステルブルー）
    // v113：4色 とも 暗い シック な テーマ（body.dk）。さいしょ は 🌙 よる。
    // まえ の さいしょ の 色（pink）の まま の 端末 は いちど だけ よる に する（themeV。設定 なので バックアップ には 入らない）
    // v125：さいしょ の 色 は 🍵 まっちゃ。じぶん で えらんで いない 端末（themePicked なし）は いちど だけ まっちゃ に する
    if (p.themeV !== 3) { p.themeV = 3; if (!p.themePicked) p.theme = 'matcha'; safeSet(KEY_PREFS, JSON.stringify(p)); }
    const th0 = THEMES.includes(p.theme) ? p.theme : 'matcha';
    document.body.classList.add('dk');
    THEMES.forEach(th => document.body.classList.toggle('theme-' + th, th0 === th));
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', ({ pink: '#33102a', matcha: '#142f20', sky: '#112640', night: '#1f0f47' })[th0]);
  }
  // 問題 の 数（v113。設定 で えらぶ。端末 ごと・バックアップ 対象外 の cj_prefs）
  function dailyN() { const n = Number(getPrefs().dailyN); return [5, 8, 10, 15].includes(n) ? n : 8; }
  function quizN() { const n = Number(getPrefs().quizN); return [5, 10, 15, 20].includes(n) ? n : 10; }
  function drillSecs() { const n = Number(getPrefs().drillSecs); return [3, 5, 8].includes(n) ? n : 5; }

  /* ---------- 画面の言語（英語 / 日本語） ---------- */
  function lang() { const p = getPrefs(); return p.lang === 'ja' || (p.lang === 'en' && !p.langPicked && (p.jaStyle === 'kanji' || ['ruby', 'kanji'].includes(p.jaLevel))) ? 'ja' : 'en'; }
  // 日本語 の 書き方：'kana'（ぜんぶ ひらがな）／ 'kanji'（今日(きょう)の練習(れんしゅう) の ように 漢字 ＋ 読み）
  const jaStyle = () => getPrefs().jaStyle === 'kanji' ? 'kanji' : 'kana';
  // {漢字|よみ}：同じ よみ で 意味 が ちがう ことば（はな＝花／鼻 など）は 文 の 中 に 直接 書く（v101）
  const JK_MARK = /\{([^|{}]+)\|([^{}]+)\}/g;
  function kanjify(str) {
    const JK = window.CJ_JK || {};
    str = String(str).replace(JK_MARK, '$1($2)');
    // HTML の タグ の 中 は さわらない。ことば は スペース と 句読点 で 区切る
    return String(str).split(/(<[^>]*>)/).map(part => {
      if (part.startsWith('<')) return part;
      const s = part.split(/(\s+|[、。！？「」（）・：…—〜→←＋/]|[0-9０-９]+)/).map(w => JK[w] || w).join('');
      // 日本語 どうし の あいだ の スペース を 消す（英語・数字 の まわり は のこす）
      return s.replace(/([぀-ヿ一-鿿々ー、。！？「」（）・〜)])[ ]+(?=[぀-ヿ一-鿿々ー、。！？「」（）・〜])/g, '$1');
    }).join('')
      // <b> など の タグ の まわり の スペース も（日本語 どうし の とき）消す
      .replace(/([぀-ヿ一-鿿々ー、。！？」）)])[ ]+((?:<[^>]+>)+)[ ]*(?=[぀-ヿ一-鿿々ー「（])/g, '$1$2')
      .replace(/([぀-ヿ一-鿿々ー、。！？」）)])((?:<[^>]+>)+)[ ]+(?=[぀-ヿ一-鿿々ー「（])/g, '$1$2');
  }
  // 「漢字だけ」（jaLevel = 'kanji'）の とき は、画面 の ことば も 漢字(よみ) の (よみ) を つけない（v113）
  const noYomi = s => String(s).replace(/([一-鿿々〆ヶ])\(([぀-ゟー]+)\)/g, '$1');
  function jaText(s) { const level = jaLevel(); const useKanji = level !== 'kana'; return lang() === 'ja' && useKanji ? (level === 'kanji' ? noYomi(kanjify(s)) : kanjify(s)) : String(s).replace(JK_MARK, '$2'); }
  // ひらがな の 文（スペース 区切り）を、タップ できる 書き方（{漢字|よみ}）に する。CJ_JK と 文 の 中 の {漢字|よみ} を つかう（v101）
  function jaMarkup(s) {
    const JK = window.CJ_JK || {};
    return String(s || '').split(/(\{[^{}]+\}|\s+|[、。！？「」（）・：…—〜→←＋/]|[0-9０-９]+)/).map(w => (w && JK[w]) ? JK[w].replace(/([一-鿿々〆ヶ]+)\(([^)]+)\)/g, '{$1|$2}') : w).join('');
  }
  // 長い せつめい を、ことば を タップ できる 日本語 で（ひらがな／ふりがな／漢字 は 日本語 の 見せ方 の 設定 で）
  const tapText = s => '<span class="ja">' + jaTapMarkup(jaMarkup(s)) + '</span>';
  // 画面の言葉。vars の {名前} を置き換える（値はそのまま入るので、必要なら呼ぶ側で esc する）
  function t(key, vars) {
    const row = (window.CJ_I18N || {})[key];
    let s = row ? (row[lang() === 'ja' ? 1 : 0] || row[0]) : key;
    if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
    if (lang() === 'ja') s = jaText(s);
    return s;
  }
  // データの項目：日本語表示のときは 〜Ja があればそれを使う
  function tx(obj, field) {
    if (!obj) return '';
    if (lang() === 'ja' && obj[field + 'Ja']) return jaText(obj[field + 'Ja']);
    return obj[field] || '';
  }
  // data-i18n="キー" の要素に言葉を入れる（辞書は自分で書いた内容なので HTML として入れる）
  function applyI18n(root) {
    root = root || document;
    document.documentElement.lang = lang();
    root.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    const b = document.getElementById('langBtn');
    if (b) { b.textContent = lang() === 'en' ? '🌐 あ' : jaStyle() === 'kana' ? '🌐 漢' : '🌐 EN'; b.setAttribute('aria-label', t('lang.toggleLabel')); }
    root.querySelectorAll('[data-say]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.slow === '1' ? 'say.slow' : 'say.play')); });
  }
  // l：'en' ／ 'ja'（ひらがな）／ 'jk'（漢字(よみ)）
  function setLang(l) {
    // 🌐 で ひらがな／漢字 を 選んだら、日本語 の 文（カード・クイズ など）の 見せ方（jaLevel）も そろえる（v73）
    if (l === 'jk') { setPref('jaStyle', 'kanji'); setPref('lang', 'ja'); if (jaLevel() === 'kana') { setPref('jaLevel', 'ruby'); setPref('readKanji', true); } }
    else if (l === 'ja') { setPref('jaStyle', 'kana'); setPref('lang', 'ja'); setPref('jaLevel', 'kana'); setPref('readKanji', false); }
    else { setPref('lang', 'en'); setPref('jaStyle', 'kana'); setPref('jaLevel', 'kana'); setPref('readKanji', false); }
    setPref('langPicked', true);
    applyI18n(); updateStreakBadge(); syncLevelSegs();
    document.dispatchEvent(new CustomEvent('cj:kanji'));
    document.dispatchEvent(new CustomEvent('cj:lang'));   // 各ページはこれを受けて、動きのある部分を描き直す
  }
  // ヘッダーに「🌐 あ / 🌐 EN」ボタンを入れる
  function addLangButton() {
    const head = document.querySelector('header');
    if (!head || document.getElementById('langBtn')) return;
    const wrap = document.createElement('span');
    wrap.className = 'head-right';
    const b = document.createElement('button');
    b.id = 'langBtn'; b.className = 'lang-btn'; b.type = 'button';
    b.addEventListener('click', () => setLang(lang() === 'en' ? 'ja' : jaStyle() === 'kana' ? 'jk' : 'en'));   // EN → あ → 漢 → EN
    let badge = document.getElementById('streakBadge');
    // 🔥 れんぞく の バッジ → タップ で きろく と じっせき（v113）
    if (badge && badge.tagName !== 'A') {
      const a = document.createElement('a'); a.id = 'streakBadge'; a.className = badge.className; a.href = 'stats.html';
      a.textContent = badge.textContent; a.setAttribute('aria-label', t('sa.badgeAria')); badge.replaceWith(a); badge = a;
    }
    wrap.appendChild(b);
    if (badge) wrap.appendChild(badge);
    head.appendChild(wrap);
  }

  /* ---------- 🧭 ホーム 以外 の ヘッダー（v134-p4）----------
     ホーム（index.html）は 今 の まま（☰・アプリ名・🔥・🌐）。ほか の ページ は
       左：← 1つ 前 の 画面（ページ の 中 の 画面 → なければ 前 の ページ → なければ ホーム）
       中：ページ名（学習中 は 進み「3 / 8」）
       右：🌐（小さく。英語／ひらがな／漢字）と 🏠 ホーム
     途中 で やめる と 消える もの が ある とき は、ページ が CJ.setLeaveGuard で 確認 の 文 を 出す */
  const IS_HOME = /(^|\/)(index\.html)?$/.test(location.pathname);
  const backHandlers = [];
  let leaveGuard = null;   // () => 確認 の 文（いらない とき は ''）
  function onBack(fn) { backHandlers.push(fn); }
  function setLeaveGuard(fn) { leaveGuard = fn || null; }
  function guardOk() {   // 🏠 や ページ を 出る とき：いま の 画面（pushView）か ページ（setLeaveGuard）の 確認
    const v = typeof VIEWS !== 'undefined' && VIEWS.length ? VIEWS[VIEWS.length - 1] : null;
    const m = (v && v.leave && v.leave()) || (leaveGuard && leaveGuard());
    return !m || window.confirm(m);
  }
  function goBack() {
    for (let i = backHandlers.length - 1; i >= 0; i--) { try { if (backHandlers[i]()) return; } catch (e) {} }   // ページ の 中 の 画面 を もどる
    if (!guardOk()) return;
    // 前 の ページ が 同じ サイト の 別 の ページ の とき だけ 戻る（はじめて 開いた とき の 読み直し で「同じ ページ」が 前 に 入る ことが ある）
    let same = false; try { const r = new URL(document.referrer); same = r.origin === location.origin && r.pathname !== location.pathname; } catch (e) {}
    if (same && history.length > 1) history.back(); else location.href = 'index.html';
  }
  function goHome() { if (guardOk()) location.href = 'index.html'; }
  /* 📚 ページ の 中 の 画面（v134-p5）：レッスン・クイズ・カード など を 開く とき に CJ.pushView({ id, leave, close })。
     ブラウザ の 履歴 に 1つ 足す ので、端末 の 戻る・ヘッダー の ← が「この 画面 を 閉じる」に なる。
       leave()：やめる と 消える・残る もの が ある とき の 確認 の 文（いらない とき は ''）。「やめない」なら その 画面 に のこる
       close()：画面 を 閉じて、前 の 画面（一覧 など）を 出す（ページ の 中 の 処理）
     ページ の ボタン（✕・地図 へ など）で 閉じた とき は CJ.popView(id) で 履歴 を 1つ もどす（close は 呼ばない） */
  const VIEWS = []; let skipPop = 0; const afterSkip = [];
  function pushView(v) { if (VIEWS.some(x => x.id === v.id)) return; VIEWS.push(v); try { history.scrollRestoration = 'manual'; } catch (e) {} try { history.pushState({ cjv: VIEWS.length, cjid: v.id }, '', location.href); } catch (e) {} }
  function inView(id) { return VIEWS.some(v => v.id === id); }
  function popView(id, after) {
    const i = VIEWS.findIndex(v => v.id === id); if (i < 0) { after && after(); return; }
    const n = VIEWS.length - i; VIEWS.splice(i); skipPop++; afterSkip.push(after || null); history.go(-n);
  }
  window.addEventListener('popstate', () => {
    if (skipPop) { skipPop--; const f = afterSkip.shift(); f && f(); return; }
    if (!VIEWS.length) return;
    const v = VIEWS[VIEWS.length - 1], m = v.leave ? v.leave() : '';
    if (m) {   // 確認。v134-p8：履歴 を 足し直さない（Android の Chrome が タップ なし の 履歴 を とばす ため）。「やめない」なら 進む で 画面 の 履歴 に もどる
      if (!window.confirm(m)) { skipPop++; afterSkip.push(null); history.forward(); return; }
    }
    VIEWS.pop(); try { v.close && v.close(); } catch (e) {}
  });
  onBack(() => { if (!VIEWS.length) return false; history.back(); return true; });
  function allNav() {
    return [['practice.html', '🔥', 'home.m.today'], ['course.html', '📚', 'co.title'], ['speak.html', '🗣️', 'sp.title'], ['jlpt.html', '📝', 'jp3.title'], ['talk.html', '☕', 'tk.title']]
      .concat(NAV_CATS.reduce((a, c) => a.concat(c.items), []), NAV_BOTTOM);
  }
  function pageTitleKey() {
    const file = location.pathname.split('/').pop(), mode = new URLSearchParams(location.search).get('mode');
    const list = allNav();
    const hit = (mode && list.find(m => m[0] === file + '?mode=' + mode)) || list.find(m => m[0] === file);
    return hit ? { icon: hit[1], key: hit[2] } : null;
  }
  function subHeader() {
    const head = document.querySelector('header');
    if (!head || document.getElementById('hdBack')) return;
    document.body.classList.add('sub-page');
    const tk = pageTitleKey();
    const fallback = (document.title || '').split(' – ')[0];
    head.innerHTML = '<button type="button" id="hdBack" class="hd-btn" data-i18n-aria="hd.back">←</button>' +
      '<div class="hd-mid"><span class="hd-title" id="hdTitle">' + (tk ? (tk.icon ? tk.icon + ' ' : '') + '<span data-i18n="' + tk.key + '"></span>' : esc(fallback)) + '</span>' +
      '<span class="hd-prog" id="hdProg" hidden><span class="hd-count"></span><i><b></b></i></span></div>' +
      '<span class="head-right"><button id="langBtn" class="lang-btn hd-lang" type="button"></button><a id="hdHome" class="hd-btn" href="index.html" data-i18n-aria="hd.home">🏠</a></span>';
    document.getElementById('hdBack').addEventListener('click', goBack);
    document.getElementById('hdHome').addEventListener('click', e => { e.preventDefault(); goHome(); });
    document.getElementById('langBtn').addEventListener('click', () => setLang(lang() === 'en' ? 'ja' : jaStyle() === 'kana' ? 'jk' : 'en'));
    document.querySelectorAll('body > nav').forEach(n => n.remove());
  }
  // 学習中：ヘッダー の まん中 を 進み に（i ＝ いま の 問題 の 番号 0〜、n ＝ 問題 の 数。n が 0 なら ページ名 に もどす）
  function headerProgress(i, n) {
    const pr = document.getElementById('hdProg'), ti = document.getElementById('hdTitle'); if (!pr || !ti) return;
    const on = n > 0; pr.hidden = !on; ti.hidden = on;
    if (on) { pr.querySelector('.hd-count').textContent = (i + 1) + ' / ' + n; pr.querySelector('b').style.width = Math.round(i / n * 100) + '%'; }
  }

  /* ---------- ☰ メニュー（左上）。画面下 の バー の かわり ----------
     タップ で 左 から 開く。今 の ページ は 色 つき。かんり用 は data-dev（かくし モード の とき だけ） */
  /* カテゴリ（v78）：☰ メニュー と ホーム で 同じ 分け方。カテゴリ を タップ → 練習 を タップ の 2回 で 着く。
     [リンク, アイコン（'' なら ラベル に 絵文字 が ある）, ラベル の i18n キー, かんり用] */
  const NAV_CATS = [
    { id: 'speak', icon: '🗣️', key: 'cat.speak', items: [['speak.html', '🗣️', 'sp.title'], ['practice.html', '🔥', 'home.m.today'], ['cards.html', '🃏', 'home.m.cards'], ['switch.html', '🔄', 'home.m.switch'], ['pattern.html', '🔁', 'home.m.patterns'], ['read.html', '📜', 'home.m.read']] },
    { id: 'words', icon: '📝', key: 'cat.words', items: [['mywords.html', '💬', 'menu.mywords'], ['words.html', '📝', 'home.m.words'], ['kanji.html', '✍️', 'home.m.kanji']] },
    { id: 'listen', icon: '🎧', key: 'cat.listen', items: [['listen.html', '🎧', 'menu.listen'], ['quiz.html?mode=sounds', '', 'mode.sounds']] },
    { id: 'quiz', icon: '❓', key: 'cat.quiz', items: [['quiz.html?mode=who', '', 'mode.who'], ['quiz.html?mode=lvmean', '', 'mode.lvmean'], ['quiz.html?mode=fill', '', 'mode.fill'], ['quiz.html?mode=nuance', '', 'mode.nuance'], ['quiz.html?mode=endings', '', 'mode.endings'], ['quiz.html?mode=particles', '', 'mode.particles'],
      ['quiz.html?mode=sounds', '', 'mode.sounds'], ['quiz.html?mode=kanji', '', 'mode.kanji'], ['quiz.html?mode=onkun', '', 'mode.onkun'], ['quiz.html?mode=words', '', 'mode.words'], ['quiz.html?mode=mistakes', '', 'nav.mistakes']] },
    { id: 'learn', icon: '📚', key: 'cat.learn', items: [['guide.html', '💡', 'home.m.guide'], ['basics.html', '🧱', 'home.m.basics'], ['grammar.html', '🧩', 'home.m.grammar'], ['endings.html', '💬', 'nav.endings']] },
    { id: 'culture', icon: '🎌', key: 'cat.culture', items: [['holidays.html', '🎌', 'menu.holidays'], ['events.html', '🎉', 'menu.events'], ['manners.html', '🙇', 'menu.manners'], ['map.html', '🗾', 'home.m.map'], ['strong.html', '⚠️', 'home.m.strong']] }
  ];
  const NAV_BOTTOM = [['stats.html', '🏆', 'menu.stats'], ['news.html', '🆕', 'menu.news'], ['settings.html', '⚙️', 'menu.settings'], ['help.html', '📘', 'home.help'], ['ask.html', '✉️', 'home.m.ask'], ['record.html', '🎙️', 'rec.link', 1]];
  const hereHref = () => (location.pathname.split('/').pop() || 'index.html') + location.search;
  const isHere = href => { const h = hereHref(); return href === h || (href.indexOf('?') < 0 && href === h.split('?')[0] && h.indexOf('?') < 0); };
  function navLink(m, cls) {
    return '<a href="' + m[0] + '" class="' + cls + (isHere(m[0]) ? ' active' : '') + '"' + (m[3] ? ' data-dev' : '') + '>' +
      (m[1] ? '<span class="di">' + m[1] + '</span>' : '') + '<span data-i18n="' + m[2] + '"></span></a>';
  }
  // カテゴリ の アコーディオン（☰ と ホーム で 共通）
  // v92：🏋️ 練習 する（話す・聞く・クイズ）と 📚 学ぶ（言葉・漢字・文法・日本 の 文化）に 分ける
  const NAV_GROUPS = [['nav.grpPractice', ['speak', 'listen', 'quiz']], ['nav.grpLearn', ['words', 'learn', 'culture']]];
  function navCatsHtml(cls) {
    return NAV_GROUPS.map(g => '<div class="nav-grp" data-i18n="' + g[0] + '"></div>' + navCatOnly(cls, NAV_CATS.filter(c => g[1].includes(c.id)))).join('');
  }
  function navCatOnly(cls, cats) {
    return cats.map(c => '<details class="nav-cat ' + cls + '" data-cat="' + c.id + '"' + (c.items.some(m => isHere(m[0])) ? ' open' : '') + '>' +
      '<summary><span class="di">' + c.icon + '</span><span data-i18n="' + c.key + '"></span><span class="nav-n">' + c.items.length + '</span></summary>' +
      '<div class="nav-items">' + c.items.map(m => navLink(m, 'drawer-link')).join('') + '</div></details>').join('');
  }
  // 1つ 開いたら ほか は 閉じる（目的 の 練習 だけ 見える）
  function navOneOpen(root) {
    root.addEventListener('toggle', e => {
      const d = e.target; if (!d.matches || !d.matches('details.nav-cat') || !d.open) return;
      root.querySelectorAll('details.nav-cat[open]').forEach(x => { if (x !== d) x.open = false; });
    }, true);
  }
  function addMenu() {
    const head = document.querySelector('header');
    if (!head || document.getElementById('menuBtn')) return;
    const here = (location.pathname.split('/').pop() || 'index.html');
    const btn = document.createElement('button');
    btn.id = 'menuBtn'; btn.className = 'menu-toggle'; btn.type = 'button'; btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    const logo = head.querySelector('.logo');
    const left = document.createElement('span'); left.className = 'head-left';
    head.insertBefore(left, head.firstChild); left.appendChild(btn); if (logo) left.appendChild(logo);
    const drawer = document.createElement('div');
    drawer.id = 'drawer'; drawer.className = 'drawer';
    drawer.innerHTML = '<div class="drawer-bg" data-close="1"></div><aside class="drawer-panel" role="navigation">' +
      '<div class="drawer-head"><span class="logo">🌸 マルちゃんのペースでいいよ</span><button type="button" class="drawer-x" data-close="1" aria-label="Close">✕</button></div>' +
      navLink(['index.html', '🏠', 'nav.home'], 'drawer-link') + navLink(['practice.html', '🔥', 'home.m.today'], 'drawer-link') + navLink(['course.html', '📚', 'co.title'], 'drawer-link') + navLink(['speak.html', '🗣️', 'sp.title'], 'drawer-link') +
      '<div class="drawer-gap"></div>' + navCatsHtml('') +
      '<div class="drawer-gap"></div>' + NAV_BOTTOM.map(m => navLink(m, 'drawer-link')).join('') +
      '</aside>';
    document.body.appendChild(drawer);
    navOneOpen(drawer);
    const open = on => { document.body.classList.toggle('drawer-open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    btn.addEventListener('click', () => open(!document.body.classList.contains('drawer-open')));
    drawer.addEventListener('click', e => { if (e.target.closest('[data-close]')) open(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    // ふるい ページ に のこって いる 画面下 の バー は けす
    document.querySelectorAll('body > nav').forEach(n => n.remove());
  }

  /* ---------- 👆 ことば を タップ → 意味 の 吹き出し（wt-dict.js の 辞書 を 使う） ----------
     日本語 の 文 は、データ の ひらがな が もともと ことば ごと に スペース で 区切って ある。
     それ を 漢字 の 書き方（{漢字|よみ}）と よみ の 長さ で 合わせて、ことば ごと に <span class="wt"> で 包む（jaTapHtml）。
     合わない 文 や データ に ない 文 は Intl.Segmenter（無い 端末 は 文字 の 種類 の 切れ目）で 区切る（wordTap）。
     さがす 順：① 文型・慣用表現（WT_PATTERNS）② アプリ の 単語 データ ③ WT_DICT（活用 は 辞書 の 形 に もどす）④ 自動翻訳（MyMemory）
     ④ の 結果 は localStorage 'cj_wt_cache' に 保存（新しい キー。バックアップ には 入れない） */
  const WT_PUNCT = /([、。！？!?〜~「」『』（）()…・,.\s]+)/;
  function wtUnits(markup) {
    const out = [];
    String(markup || '').split(/(\{[^|}]+\|[^}]+\})/).forEach(part => {
      const m = /^\{([^|}]+)\|([^}]+)\}$/.exec(part);
      if (m) out.push({ b: m[1], r: m[2], rb: true });
      else Array.from(part).forEach(ch => out.push({ b: ch, r: ch }));
    });
    return out;
  }
  const wtStrip = s => String(s || '').replace(/[\s、。！？!?〜~「」『』（）()…・,.]+$/g, '').replace(/^[\s、。！？!?〜~「」『』（）()…・,.]+/g, '');
  function wtSpan(kana, base, inner) { return '<span class="wt" data-k="' + esc(kana) + '" data-b="' + esc(base) + '">' + inner + '</span>'; }
  // f = [ひらがな（スペース 区切り）, ローマ字, 漢字(ふりがな)]
  // v129：ページ に よって は「ひらがな」の 設定 でも 文 は 漢字＋ふりがな で 見せる（CJ.sentRuby(true)。スピーキング）
  let SENT_RUBY = false;
  const sentRuby = on => { SENT_RUBY = !!on; };
  function jaTapHtml(f) {
    if (!f) return '';
    const l = SENT_RUBY && jaLevel() === 'kana' ? 'ruby' : jaLevel(), kana = String(f[0] || ''), markup = f[2] || kana;
    const toks = [];
    kana.split(/(\s+)/).forEach(sp => { if (!sp) return; if (/^\s+$/.test(sp)) toks.push({ k: sp, sp: true }); else sp.split(WT_PUNCT).forEach(p => { if (p) toks.push({ k: p, pu: WT_PUNCT.test(p) && !/[^、。！？!?〜~「」『』（）()…・,.\s]/.test(p) }); }); });
    const units = wtUnits(markup), want = toks.filter(x => !x.sp).map(x => x.k).join('');
    const sent = '<span class="wt-s" data-s="' + esc(want.replace(/[、。！？!?〜~「」『』（）()…・,.]/g, '')) + '">';
    if (units.map(u => u.r).join('') !== want) {   // 書き方 と よみ が 合わない → 画面 の 文字 を そのまま 区切る
      return sent + segHtml(l === 'kana' ? kana : plain(markup), l === 'ruby' && f[2] ? markup : null) + '</span>';
    }
    let ui = 0, carry = 0, h = '';
    toks.forEach(tk => {
      if (tk.sp) { if (l === 'kana') h += tk.k; return; }
      let need = tk.k.length - carry; const us = [];
      carry = 0;
      while (need > 0 && ui < units.length) { const u = units[ui++]; us.push(u); need -= u.r.length; }
      if (need < 0) carry = -need;   // ふりがな の かたまり が 次 の ことば に はみ出した
      const base = us.map(u => u.b).join('');
      const inner = l === 'kana' ? esc(tk.k) : l === 'kanji' ? esc(base) : us.map(u => u.rb ? '<ruby>' + esc(u.b) + '<rt>' + esc(u.r) + '</rt></ruby>' : esc(u.b)).join('');
      h += tk.pu ? inner : wtSpan(wtStrip(tk.k), base, inner);
    });
    return sent + h + '</span>';
  }
  // スペース 区切り の 書き方（長文 の データ：'{今日|きょう} は {仕事|しごと} が'）を ことば ごと に
  function jaTapMarkup(markup, level) {
    const l = level || jaLevel();
    return String(markup || '').split(/(\s+)/).map(tk => {
      if (!tk) return '';
      if (/^\s+$/.test(tk)) return l === 'kana' ? tk : '';
      return tk.split(WT_PUNCT).map(p => {
        if (!p) return '';
        const k = reading(p), inner = l === 'kana' ? esc(k) : l === 'kanji' ? esc(plain(p)) : ruby(p);
        return /[^、。！？!?〜~「」『』（）()…・,.\s]/.test(p) ? wtSpan(wtStrip(k), plain(p), inner) : inner;
      }).join('');
    }).join('');
  }
  // データ に ない 文：Intl.Segmenter（ja）で 区切る。無い 端末 は 文字 の 種類 の 切れ目 で
  const wtKind = ch => /[一-鿿々]/.test(ch) ? 'k' : /[぀-ゟ]/.test(ch) ? 'h' : /[゠-ヿー]/.test(ch) ? 'K' : /[A-Za-z0-9]/.test(ch) ? 'a' : 'p';
  function segWords(text) {
    try {
      if (window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(text)).map(s => ({ t: s.segment, w: !!s.isWordLike }));
    } catch (e) {}
    const out = []; let cur = '', kind = '';
    Array.from(text).forEach(ch => { const k = wtKind(ch); if (cur && (k !== kind || k === 'p')) { out.push({ t: cur, w: kind !== 'p' }); cur = ''; } cur += ch; kind = k; });
    if (cur) out.push({ t: cur, w: kind !== 'p' });
    return out;
  }
  function segHtml(text, rubyMarkup) {
    // ふりがな つき の とき は、漢字 の かたまり を そのまま 出す（区切り は 漢字 の 文字 で）
    if (rubyMarkup) return wtUnits(rubyMarkup).map(u => u.rb ? wtSpan(u.r, u.b, '<ruby>' + esc(u.b) + '<rt>' + esc(u.r) + '</rt></ruby>') : esc(u.b)).join('');
    return segWords(String(text || '').replace(/\s+/g, '')).map(s => s.w ? wtSpan(s.t, s.t, esc(s.t)) : esc(s.t)).join('');
  }
  // 画面 に ある 要素（class="wt-ja"）の 文字 を あと から 包む（button・.wt・.no-wt の 中 は 包まない）
  function wordTap(root) {
    (root || document).querySelectorAll('.wt-ja:not([data-wt])').forEach(el => {
      el.dataset.wt = '1';
      const walk = node => {
        Array.from(node.childNodes).forEach(n => {
          if (n.nodeType === 1) { if (!n.matches('button, .wt, .no-wt, ruby, rt, a, input, textarea, select')) walk(n); return; }
          if (n.nodeType !== 3 || !n.nodeValue.trim()) return;
          const span = document.createElement('span'); span.innerHTML = segHtml(n.nodeValue, null);
          n.replaceWith(...span.childNodes);
        });
      };
      walk(el);
    });
  }

  /* ---- 活用 した 形 → 辞書 の 形 の 候補 ---- */
  const I2U = { い: 'う', き: 'く', ぎ: 'ぐ', し: 'す', ち: 'つ', に: 'ぬ', び: 'ぶ', み: 'む', り: 'る' };
  const A2U = { わ: 'う', か: 'く', が: 'ぐ', さ: 'す', た: 'つ', な: 'ぬ', ば: 'ぶ', ま: 'む', ら: 'る' };
  const O2U = { お: 'う', こ: 'く', ご: 'ぐ', そ: 'す', と: 'つ', の: 'ぬ', ぼ: 'ぶ', も: 'む', ろ: 'る' };
  const E2U = { え: 'う', け: 'く', げ: 'ぐ', せ: 'す', て: 'つ', ね: 'ぬ', べ: 'ぶ', め: 'む', れ: 'る' };
  function fromMasuStem(s, add) {
    if (!s) return;
    add(s + 'る');                                   // たべ → たべる
    const last = s.slice(-1), pre = s.slice(0, -1);
    if (I2U[last]) add(pre + I2U[last]);             // のみ → のむ
    if (s === 'し' || s.endsWith('し')) add(s.slice(0, -1) + 'する');   // べんきょうし → べんきょうする
    if (s === 'き') add('くる');
  }
  function fromTe(s, te, add) {                     // s = て／で の 前
    if (!s) return;
    const last = s.slice(-1), pre = s.slice(0, -1);
    if (te === 'て') {
      if (last === 'し') add(pre + 'する');          // して／してる → する（しる より 先 に）
      add(s + 'る');                                 // たべ(て) → たべる
      if (last === 'っ') { ['う', 'つ', 'る'].forEach(e => add(pre + e)); if (pre.endsWith('い')) add(pre + 'く'); }
      if (last === 'い') add(pre + 'く');            // かいて → かく
      if (last === 'し') { add(pre + 'す'); add(pre + 'する'); }
      if (last === 'き') add(pre + 'くる');
    } else {
      if (last === 'ん') ['む', 'ぶ', 'ぬ'].forEach(e => add(pre + e));   // のんで → のむ
      if (last === 'い') add(pre + 'ぐ');            // およいで → およぐ
    }
  }
  function deinflect(word) {
    const out = [], seen = new Set();
    const add = w => { if (w && !seen.has(w)) { seen.add(w); out.push(w); } };
    const step = w => {
      add(w);
      let m;
      if ((m = /^(.*)(ませんでした|ませんか|ません|ました|ましょうか|ましょう|ます)$/.exec(w))) fromMasuStem(m[1], add);
      if ((m = /^(.*)(たかった|たくない|たくて|たすぎる|たすぎ|たい)$/.exec(w))) fromMasuStem(m[1], add);
      if ((m = /^(.*)(すぎる|すぎて|すぎ)$/.exec(w))) { fromMasuStem(m[1], add); add(m[1] + 'い'); add(m[1]); }
      if ((m = /^(.*)(なかった|なくて|ないで|ない|なきゃ|なくちゃ)$/.exec(w))) {
        const s = m[1]; add(s + 'る'); const l = s.slice(-1), p = s.slice(0, -1);
        if (A2U[l]) add(p + A2U[l]); if (s.endsWith('し')) add(p + 'する'); if (s === 'こ') add('くる');
      }
      if ((m = /^(.*)([てで])(る|た|ん|いる|いた|います|いました|ない|も|ください|みる|みたい|おく|しまう)?$/.exec(w))) fromTe(m[1], m[2], add);
      if ((m = /^(.*)([ただ])(ら|り)?$/.exec(w))) fromTe(m[1], m[2] === 'た' ? 'て' : 'で', add);
      if ((m = /^(.*)(ちゃう|ちゃった|ちゃって|とく|とこう|といて)$/.exec(w))) fromTe(m[1], 'て', add);
      if ((m = /^(.*)(よう|よ)$/.exec(w))) { add(m[1] + 'る'); if (m[1].endsWith('し')) add(m[1].slice(0, -1) + 'する'); if (m[1] === 'こ') add('くる'); }
      if ((m = /^(.*)([おこごそとのぼもろ])(う|っか)?$/.exec(w)) && w.length >= 2) add(m[1] + O2U[m[2]]);   // いこう／いこ → いく
      if ((m = /^(.*)([えけげせてねべめれ])ば$/.exec(w))) { add(m[1] + E2U[m[2]]); if (m[2] === 'れ') add(m[1] + 'る'); }
      if ((m = /^(.*)(かった|くない|くなかった|くても|くて|ければ|く|そう|っ)$/.exec(w))) add(m[1] + 'い');   // さむかった → さむい
      if ((m = /^(.*)そう$/.exec(w))) fromMasuStem(m[1], add);                 // ちこく しそう → する
      if ((m = /^(.*)られる$/.exec(w))) add(m[1] + 'る');                       // たべられる → たべる
      if ((m = /^[0-9０-９]+(.+)$/.exec(w))) add(m[1]);                          // 12じ → じ
      if ((m = /^(.*?)(だった|でした|じゃない|だよね|だよ|だね|だな|です|だ)$/.exec(w))) add(m[1]);
      if ((m = /^(.*)(ちゅう)$/.exec(w))) add(m[1]);
    };
    step(word);
    out.slice().forEach(w => step(w));   // 2回 まで（たべたかった → たべた… → たべる）
    return out;
  }
  function wtWordData(k) {
    const W = window.CJ_WORDS && window.CJ_WORDS.WORDS;
    if (W) { const w = W.find(x => x.kana === k); if (w) return w.en; }
    const L = window.LISTEN_WORDS; if (L && L[k]) return L[k][1];
    return null;
  }
  function wtLookup(k) {
    const D = window.WT_DICT || {};
    const cands = deinflect(k);
    for (const c of cands) { const en = wtWordData(c); if (en) return { head: c, en }; }
    for (const c of cands) if (D[c]) return { head: c, en: D[c] };
    return null;
  }
  /* 品詞（v75）：WT_POS（wt-dict.js）→ なければ 形 から 推測。活用 した 形 なら「過去」「ます形」など も */
  function wtPos(head, k) {
    let pos = (window.WT_POS || {})[head] || '';
    if (!pos) {
      if (/する$/.test(head)) pos = 'verb';
      else if (head !== k && /[うくすつぬふむゆるぐぶ]$/.test(head)) pos = 'verb';
      else if (head !== k && /い$/.test(head) && /(かった|くない|くなかった|くて|く|すぎ)$/.test(k)) pos = 'i';
    }
    let form = '';
    if (pos === 'verb' && head !== k) {
      const F = [[/ませんでした$/, 'negPolPast'], [/ませんか$/, 'invite'], [/ません$/, 'negPol'], [/ました$/, 'polPast'], [/ましょう(か)?$/, 'letsPol'], [/ます$/, 'pol'],
        [/たかった$/, 'wantPast'], [/たい$/, 'want'], [/なかった$/, 'negPast'], [/ないで$/, 'dont'], [/ない$/, 'neg'], [/(ちゃう|ちゃった)$/, 'chau'],
        [/[てで](る|いる|た|ました|ます)$/, 'teiru'], [/たら$/, 'tara'], [/[てで]$/, 'te'], [/[ただ]$/, 'past'], [/(よう|[おこごそとのぼもろ]う|[こごそとのぼもろ])$/, 'vol'], [/れる$/, 'can']];
      const f = F.find(x => x[0].test(k)); if (f) form = f[1];
    } else if (pos === 'i' && head !== k) {
      const F = [[/くなかった$/, 'negPast'], [/かった$/, 'past'], [/くない$/, 'neg'], [/くて$/, 'te'], [/すぎ(る)?$/, 'too'], [/く$/, 'adv']];
      const f = F.find(x => x[0].test(k)); if (f) form = f[1];
    }
    return { pos, form };
  }
  function wtPosHtml(head, k) {
    const p = wtPos(head, k); if (!p.pos) return '';
    return '<div class="wt-pos">' + esc(t('pos.' + p.pos)) + (p.form ? ' · ' + esc(t('form.' + p.form)) : '') + '</div>';
  }
  function wtPatterns(sentence, k) {
    const s = String(sentence || ''), out = [];
    (window.WT_PATTERNS || []).slice().sort((a, b) => b[0].length - a[0].length).forEach(p => {
      if (out.length >= 3 || !s.includes(p[0])) return;
      if (!(p[0].includes(k) || (k.length >= 2 && k.includes(p[0])))) return;
      if (out.some(o => o[0].includes(p[0]))) return;   // 長い 方 を 先 に
      out.push(p);
    });
    return out;
  }
  // ひらがな・カタカナ → ローマ字（ヘボン式 の かんたん 版）
  const RM = { あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o',ゔ:'vu' };
  const RM2 = { きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',ふぁ:'fa',ふぃ:'fi',ふぇ:'fe',ふぉ:'fo',てぃ:'ti',でぃ:'di',うぃ:'wi',うぇ:'we',しぇ:'she',じぇ:'je',ちぇ:'che' };
  function toRomaji(s) {
    const h = String(s || '').replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
    let out = '';
    for (let i = 0; i < h.length; i++) {
      const two = h.slice(i, i + 2), c = h[i];
      if (RM2[two]) { out += RM2[two]; i++; continue; }
      if (c === 'っ') { const nx = RM2[h.slice(i + 1, i + 3)] || RM[h[i + 1]] || ''; out += nx ? (nx.startsWith('ch') ? 't' : nx[0]) : ''; continue; }
      if (c === 'ー') { out += out.slice(-1) || ''; continue; }
      out += RM[c] != null ? RM[c] : c;
    }
    return out;
  }

  /* ---- 吹き出し ---- */
  let wtBox = null, wtAnchor = null;
  const WT_CACHE = 'cj_wt_cache';
  function wtClose() { if (wtBox) wtBox.remove(); wtBox = null; if (wtAnchor) wtAnchor.classList.remove('wt-on'); wtAnchor = null; }
  function wtPlace() {
    if (!wtBox || !wtAnchor) return;
    const r = wtAnchor.getBoundingClientRect(), bw = wtBox.offsetWidth, bh = wtBox.offsetHeight;
    let left = r.left + window.scrollX + r.width / 2 - bw / 2;
    left = Math.max(window.scrollX + 8, Math.min(left, window.scrollX + document.documentElement.clientWidth - bw - 8));
    let top = r.bottom + window.scrollY + 8;
    if (r.bottom + bh + 16 > window.innerHeight && r.top - bh - 8 > 0) top = r.top + window.scrollY - bh - 8;   // 下 に はみ出す なら 上 に
    wtBox.style.left = left + 'px'; wtBox.style.top = top + 'px';
  }
  function wtShow(span) {
    wtClose();
    wtAnchor = span; span.classList.add('wt-on');
    // となり の ことば と つなげて、長い 見出し語 を 先 に さがす（き に する → きにする）
    const sent = span.closest('.wt-s, .wt-ja, .ll-sent'), list = sent ? Array.from(sent.querySelectorAll('.wt')) : [span], i = list.indexOf(span);
    const k0 = span.dataset.k || span.textContent;
    let hit = null, k = k0, joinedBase = '';
    for (let n = Math.min(2, list.length - 1 - i); n >= 1 && !hit; n--) {
      const kk = list.slice(i, i + n + 1).map(x => x.dataset.k).join('');
      const r = wtLookup(kk); if (r && r.head.length > k0.length && r.head.startsWith(k0)) { hit = r; k = kk; joinedBase = list.slice(i, i + n + 1).map(x => x.dataset.b || x.dataset.k).join(''); }
    }
    if (!hit) hit = wtLookup(k0);
    const sentence = (sent && (sent.dataset.s || sent.getAttribute('data-s'))) || (sent ? Array.from(sent.querySelectorAll('.wt')).map(x => x.dataset.k).join('') : k0);
    const pats = wtPatterns(sentence, k0);
    const base = joinedBase || span.dataset.b || k0;
    wtBox = document.createElement('div');
    wtBox.className = 'wt-pop'; wtBox.setAttribute('role', 'dialog');
    const head = '<div class="wt-h"><b>' + esc(base) + '</b>' + (base !== k ? '　<span>' + esc(k) + '</span>' : '') + '　<i>' + esc(toRomaji(k)) + '</i></div>';
    const body = (hit ? wtPosHtml(hit.head, k) + '<div class="wt-m">' + esc(hit.en) + (hit.head !== k && hit.head !== k0 ? ' <small>（← ' + esc(hit.head) + '）</small>' : '') + '</div>'
      : '<div class="wt-m" id="wtAuto">' + esc(t('wt.looking')) + '</div>');
    // 💡 文型 ／ 🧩 イディオム・決まり文句（p[2] に idiom・phrase が 入って いる もの）
    const isIdiom = p => /idiom|phrase|slang/.test(p[2] || '');
    // 🧩 イディオム を 先 に（意味 より 上）、💡 文型 は 意味 の 下
    const patI = pats.filter(isIdiom), patG = pats.filter(p => !isIdiom(p));
    const patHtml = list => list.map(p => isIdiom(p)
      ? '<div class="wt-p wt-idiom">🧩 <b>' + esc(p[0]) + '</b>　' + esc(p[1]) + ' <small>(' + esc(t('pos.idiom')) + ')</small></div>'
      : '<div class="wt-p">💡 <b>〜' + esc(p[0]) + '</b>　' + esc(p[1]) + (p[2] ? ' <small>(' + esc(p[2]) + ')</small>' : '') + '</div>').join('');
    // 📝 アプリ の 中 の 例文（この ことば が 入って いる 文 を 1〜2つ。いま の 文 は のぞく）
    const exs = wtExamples(base, k0, sentence);
    const exHtml = exs.length ? '<div class="wt-ex"><b>' + esc(t('wt.examples')) + '</b>' + exs.map(x => '<div><button type="button" data-wts="' + esc(x.c[0]) + '">🔊</button> <span class="ja">' + esc(x.c[0]) + '</span> <small>' + esc(x.en) + '</small></div>').join('') + '</div>' : '';
    wtBox.innerHTML = head + patHtml(patI) + body + patHtml(patG) + exHtml +
      '<div class="wt-b"><button type="button" data-wts="' + esc(k) + '">🔊 ' + esc(base.length > 8 ? base.slice(0, 8) + '…' : base) + '</button>' +
      (pats[0] ? '<button type="button" data-wts="' + esc(pats[0][0]) + '">🔊 ' + (isIdiom(pats[0]) ? '' : '〜') + esc(pats[0][0]) + '</button>' : '') +
      '<button type="button" data-wtx="1" aria-label="Close">✕</button></div>';
    document.body.appendChild(wtBox);
    wtPlace();
    if (!hit) wtAuto(base, k);
  }
  function wtExamples(base, k0, sentence) {
    const B = window.CJ_BANK; if (!B || !B.items) return [];
    const words = Array.from(new Set([base, k0].filter(w => w && w.length >= 2))), cur = String(sentence || '').replace(/\s/g, ''), out = [], seen = new Set();
    for (const x of B.items) {
      if (out.length >= 2) break;
      const toks = String(x.c[0] || '').split(/\s+/).map(w => w.replace(/[？?！!。、〜ー…]+$/, ''));
      const flat = String(x.c[0] || '').replace(/\s/g, '');
      if (flat === cur || seen.has(flat) || flat.length > 24) continue;
      if (words.some(w => toks.some(tk => tk === w || (w.length >= 3 && tk.startsWith(w))))) { out.push(x); seen.add(flat); }
    }
    return out;
  }
  async function wtAuto(q, k) {
    const el = () => wtBox && wtBox.querySelector('#wtAuto');
    let cache = {}; try { cache = JSON.parse(localStorage.getItem(WT_CACHE) || '{}') || {}; } catch (e) {}
    if (cache[q]) { if (el()) el().textContent = cache[q] + ' ' + t('wt.auto'); wtPlace(); return; }
    try {
      const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=ja|en');
      const j = await r.json(), en = j && j.responseData && j.responseData.translatedText;
      if (!en || /MYMEMORY|INVALID/i.test(en)) throw new Error('no');
      cache[q] = en; const keys = Object.keys(cache); if (keys.length > 300) delete cache[keys[0]];
      try { localStorage.setItem(WT_CACHE, JSON.stringify(cache)); } catch (e) {}
      if (el()) el().textContent = en + ' ' + t('wt.auto');
    } catch (e) { if (el()) el().textContent = t('wt.none'); }
    wtPlace();
  }
  document.addEventListener('click', e => {
    const tgt = e.target;
    if (wtBox && wtBox.contains(tgt)) {
      const b = tgt.closest('button'); if (!b) return;
      e.stopPropagation();
      if (b.dataset.wtx) wtClose(); else if (b.dataset.wts) speak(b.dataset.wts);
      return;
    }
    const w = tgt.closest && tgt.closest('.wt');
    if (w && !tgt.closest('button, .no-wt, a, input, textarea, select, [data-say]') && !w.closest('button, .no-wt')) {
      e.stopPropagation(); e.preventDefault();
      if (wtAnchor === w) wtClose(); else wtShow(w);
      return;
    }
    if (wtBox) wtClose();
  }, true);
  // 画面 を 描き直して、タップ した ことば が 消えたら 吹き出し も 消す
  new MutationObserver(() => { if (wtAnchor && !wtAnchor.isConnected) wtClose(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', wtPlace);

  /* ---------- 学習データ ----------
     { v: 2, learned: [カードID], kanji: [おぼえた漢字], wrong: { 問題ID: 回数 }, history: { 'YYYY-MM-DD': true },
       quiz: { correct, total }, read: { '会話ID:行番号:c|p': いちばん良い点数 },
       prac: { 練習カードのキー: { ok: 言えた回数, ng: 出なかった回数, l: 'ok'|'ng' 最後の結果, d: 最後の日 } },
       daily: { 'YYYY-MM-DD': { lunch: { k: [キー], r: ['c'|'p'], s: [言えた数, 枚数] or null }, night: {…} } },
       asks: [{ id, t: 時刻, type: 種類, text: 本文, ctx: どこから, done: 解決した }],  pref: [覚えた都道府県], words: [覚えた単語] */
  /* ⏰ 間隔反復（v84）：箱 0〜6。言えたら 1つ 上 の 箱 → その 日数 後 に また 出る。言えなかったら 箱 0（その 日 の うち に もう いちど） */
  const SRS_DAYS = [0, 1, 2, 4, 7, 15, 30];
  function defaultData() { return { v: DATA_VERSION, learned: [], kanji: [], wrong: {}, history: {}, quiz: { correct: 0, total: 0 }, read: {}, prac: {}, daily: {}, asks: [], pref: [], words: [], fav: [], rest: [], srs: {}, notes: {}, custom: [], course: {} }; }
  const ASK_TYPES = ['say', 'read', 'kanji', 'voice', 'q', 'feature', 'other'];
  function normAsks(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(a => {
      if (!a || typeof a !== 'object' || typeof a.text !== 'string' || !a.text.trim()) return;
      const id = String(a.id || ''); if (!id || seen.has(id)) return;
      seen.add(id);
      out.push({ id, t: Number(a.t) || Date.now(), type: ASK_TYPES.includes(a.type) ? a.type : 'other', text: a.text.trim().slice(0, 2000), ctx: typeof a.ctx === 'string' ? a.ctx.slice(0, 300) : '', done: !!a.done });
    });
    return out.sort((x, y) => y.t - x.t).slice(0, 300);
  }
  const isDate = k => /^\d{4}-\d{2}-\d{2}$/.test(String(k));
  function normSlot(v) {
    if (!v || typeof v !== 'object') return null;
    const k = (Array.isArray(v.k) ? v.k : []).filter(x => typeof x === 'string' && x.length < 100).slice(0, 30);
    if (!k.length) return null;
    const r = k.map((x, i) => (Array.isArray(v.r) && v.r[i] === 'p') ? 'p' : 'c');
    let sc = null;
    if (Array.isArray(v.s) && v.s.length === 2) { const t = Math.max(0, Math.min(30, Math.floor(Number(v.s[1]) || 0))); sc = [Math.max(0, Math.min(t, Math.floor(Number(v.s[0]) || 0))), t]; }
    // x：カード ごと の 結果（v84）。o ＝ 1回目 で 言えた ／ a ＝ 2回目 以降 で 言えた ／ n ＝ 言えなかった
    let x = null;
    if (v.x && typeof v.x === 'object') { x = {}; k.forEach(kk => { const y = v.x[kk]; if (y === 'o' || y === 'a' || y === 'n') x[kk] = y; }); }
    const o = x ? { k, r, s: sc, x } : { k, r, s: sc };
    if (typeof v.lv === 'string' && /^(all|n[1-5])[+]?$/.test(v.lv)) o.lv = v.lv;   // 作った とき の レベル（v94）
    return o;
  }
  function strList(a, max, maxLen) { return Array.from(new Set((Array.isArray(a) ? a : []).filter(x => typeof x === 'string' && x && x.length < maxLen))).slice(0, max); }
  function normalizeData(s) {
    const d = defaultData();
    if (!s || typeof s !== 'object') return d;
    d.learned = strList(s.learned, 2000, 60);
    d.kanji = strList(s.kanji, 3000, 4);
    if (s.wrong && typeof s.wrong === 'object' && !Array.isArray(s.wrong)) Object.keys(s.wrong).slice(0, 2000).forEach(k => {
      const n = Math.floor(Number(s.wrong[k]) || 0);
      if (k.length < 80 && n > 0) d.wrong[k] = Math.min(n, 5);
    });
    if (s.history && typeof s.history === 'object') Object.keys(s.history).forEach(k => { if (/^\d{4}-\d{2}-\d{2}$/.test(k) && s.history[k]) d.history[k] = true; });
    const q = s.quiz || {};
    d.quiz.total = Math.max(0, Math.floor(Number(q.total) || 0));
    d.quiz.correct = Math.max(0, Math.min(d.quiz.total, Math.floor(Number(q.correct) || 0)));
    if (s.read && typeof s.read === 'object' && !Array.isArray(s.read)) Object.keys(s.read).slice(0, 2000).forEach(k => {
      const n = Math.round(Number(s.read[k]) || 0);
      if (k.length < 80 && n > 0) d.read[k] = Math.min(100, n);
    });
    if (s.prac && typeof s.prac === 'object' && !Array.isArray(s.prac)) Object.keys(s.prac).slice(0, 3000).forEach(k => {
      const e = s.prac[k]; if (!e || typeof e !== 'object' || k.length >= 100) return;
      d.prac[k] = { ok: Math.max(0, Math.floor(Number(e.ok) || 0)), ng: Math.max(0, Math.floor(Number(e.ng) || 0)), l: e.l === 'ng' ? 'ng' : 'ok', d: isDate(e.d) ? e.d : '' };
    });
    if (s.daily && typeof s.daily === 'object' && !Array.isArray(s.daily)) Object.keys(s.daily).filter(isDate).sort().slice(-60).forEach(k => {
      const v = s.daily[k] || {}, lunch = normSlot(v.lunch), night = normSlot(v.night), pat = normSlot(v.pat);
      if (lunch || night || pat) d.daily[k] = { lunch, night, pat };
    });
    d.asks = normAsks(s.asks);
    d.pref = strList(s.pref, 100, 10);
    d.words = strList(s.words, 3000, 30);
    // v5（アプリ v84）
    d.fav = strList(s.fav, 2000, 100);
    d.rest = strList(s.rest, 2000, 100);
    if (s.srs && typeof s.srs === 'object' && !Array.isArray(s.srs)) Object.keys(s.srs).slice(0, 4000).forEach(k => {
      const e = s.srs[k]; if (!e || typeof e !== 'object' || k.length >= 100) return;
      d.srs[k] = { b: Math.max(0, Math.min(SRS_DAYS.length - 1, Math.floor(Number(e.b) || 0))), due: isDate(e.due) ? e.due : dateKey() };
    });
    if (s.notes && typeof s.notes === 'object' && !Array.isArray(s.notes)) Object.keys(s.notes).slice(0, 2000).forEach(k => {
      const v = s.notes[k]; if (typeof v === 'string' && v.trim() && k.length < 100) d.notes[k] = v.trim().slice(0, 300);
    });
    d.custom = normCustom(s.custom);
    // 📚 コース（v6）：{ 'u3.l1': { s: ★0〜3, d: '日付' } }。ない（古い データ）とき は 空
    if (s.course && typeof s.course === 'object' && !Array.isArray(s.course)) Object.keys(s.course).slice(0, 2000).forEach(k => {
      const e = s.course[k]; if (!e || typeof e !== 'object' || !/^(sp:)?[a-z0-9]{1,8}\.[a-z0-9]{1,8}$/.test(k)) return;
      d.course[k] = { s: Math.max(0, Math.min(3, Math.floor(Number(e.s) || 0))), d: isDate(e.d) ? e.d : '' };
    });
    return d;
  }
  // ➕ 追加カード（追加 ファイル から 読みこんだ カード）。[かな, ローマ字, 漢字(よみ)] の 形
  function normForm(f) {
    if (!Array.isArray(f) || typeof f[0] !== 'string' || !f[0].trim()) return null;
    return [f[0].trim().slice(0, 200), typeof f[1] === 'string' ? f[1].slice(0, 200) : '', typeof f[2] === 'string' && f[2] ? f[2].slice(0, 300) : f[0].trim().slice(0, 200)];
  }
  function normCustom(list) {
    const seen = new Set(), out = [];
    (Array.isArray(list) ? list : []).forEach(x => {
      if (!x || typeof x !== 'object' || typeof x.en !== 'string' || !x.en.trim()) return;
      const c = normForm(x.c), p = normForm(x.p); if (!c && !p) return;
      const id = String(x.id || ('u' + (c || p)[0])).slice(0, 60); if (seen.has(id)) return; seen.add(id);
      const o = { id, en: x.en.trim().slice(0, 200), c: c || p, p: p || c };
      const s = normForm(x.s); if (s) o.s = s;
      if (typeof x.tag === 'string' && x.tag) o.tag = x.tag.slice(0, 40);
      if (typeof x.note === 'string' && x.note) o.note = x.note.slice(0, 300);
      if (!c) o.only = 'p'; else if (!p) o.only = 'c';
      out.push(o);
    });
    return out.slice(0, 1000);
  }
  function getData() { try { return normalizeData(JSON.parse(safeGet(KEY_DATA))); } catch (e) { return defaultData(); } }
  function saveData(d) { if (RECOVERY_PENDING) return false; return safeSet(KEY_DATA, JSON.stringify(normalizeData(d))); }

  function touchToday(d) { d.history[dateKey()] = true; }
  // 📚 コース の 記録（v117）：レッスン を おえる と ★（0〜3）。前 より ★ が 多い とき だけ 上書き。勉強 した 日 にも なる
  function courseRec() { return getData().course; }
  function courseSave(key, stars) {
    const d = getData(), cur = d.course[key];
    if (!cur || stars > cur.s) d.course[key] = { s: Math.max(0, Math.min(3, stars)), d: dateKey() };
    touchToday(d); saveData(d);
  }
  function isLearned(id) { return getData().learned.includes(id); }
  function toggleIn(field, id) {
    const d = getData(), i = d[field].indexOf(id);
    if (i >= 0) d[field].splice(i, 1); else d[field].push(id);
    touchToday(d); saveData(d); updateStreakBadge();
    return i < 0;
  }
  function toggleLearned(id) { return toggleIn('learned', id); }
  function isKanjiLearned(k) { return getData().kanji.includes(k); }
  function toggleKanji(k) { return toggleIn('kanji', k); }
  // クイズの結果。間違えたら「間違いリスト」に入れ、正解したら1つ減らす
  function recordQuiz(qid, ok) {
    const d = getData();
    d.quiz.total += 1;
    if (ok) {
      d.quiz.correct += 1;
      const n = (d.wrong[qid] || 0) - 1;
      if (n > 0) d.wrong[qid] = n; else delete d.wrong[qid];
    } else {
      d.wrong[qid] = Math.min((d.wrong[qid] || 0) + 1, 5);
    }
    touchToday(d); saveData(d); updateStreakBadge();
  }
  // ✉️ 質問・おねがい
  function addAsk(type, text, ctx) {
    const d = getData();
    const a = { id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: Date.now(), type, text, ctx: ctx || '', done: false };
    d.asks = normAsks([a].concat(d.asks)); saveData(d);
    return a;
  }
  function updateAsk(id, fn) { const d = getData(); const a = d.asks.find(x => x.id === id); if (a) { fn(a); if (a.del) d.asks = d.asks.filter(x => x !== a); saveData(d); } }
  function toggleWord(id) { return toggleIn('words', id); }
  function togglePref(code) { const d = getData(), i = d.pref.indexOf(code); if (i >= 0) d.pref.splice(i, 1); else d.pref.push(code); touchToday(d); saveData(d); updateStreakBadge(); return i < 0; }
  // 音読の点数（いちばん良い点数だけ残す）
  function recordRead(key, score) {
    const d = getData();
    d.read[key] = Math.max(d.read[key] || 0, Math.round(score));
    touchToday(d); saveData(d); updateStreakBadge();
    return d.read[key];
  }
  // 練習カード1枚の結果
  function recordPrac(key, ok) {
    const d = getData(), e = d.prac[key] || { ok: 0, ng: 0, l: 'ok', d: '' };
    if (ok) e.ok++; else e.ng++;
    e.l = ok ? 'ok' : 'ng'; e.d = dateKey();
    d.prac[key] = e;
    srsStep(d, key, ok);
    touchToday(d); saveData(d); updateStreakBadge();
  }
  function addDays(n) { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() + n); return dateKey(x); }
  function srsStep(d, key, ok) {
    const cur = d.srs[key], b = ok ? Math.min(SRS_DAYS.length - 1, (cur ? cur.b : 0) + 1) : 0;
    d.srs[key] = { b, due: addDays(SRS_DAYS[b]) };
  }
  // ⏰ 今日 復習 する カード（お休み の カード は 出さない）。古い 順
  function dueKeys(filter) {
    const d = getData(), today = dateKey(), rest = new Set(d.rest);
    return Object.keys(d.srs).filter(k => d.srs[k].due <= today && !rest.has(k) && (!filter || filter(k))).sort((a, b) => d.srs[a].due < d.srs[b].due ? -1 : 1);
  }
  // ☆ お気に入り ／ 💤 お休み
  const isFav = key => getData().fav.includes(key);
  const isResting = key => getData().rest.includes(key);
  function toggleFav(key) { const d = getData(), i = d.fav.indexOf(key); if (i >= 0) d.fav.splice(i, 1); else d.fav.push(key); saveData(d); return i < 0; }
  function toggleRest(key) { const d = getData(), i = d.rest.indexOf(key); if (i >= 0) d.rest.splice(i, 1); else d.rest.push(key); saveData(d); return i < 0; }
  // ✏️ 自分 の メモ（カード の 裏 に 出る）
  const noteOfKey = key => getData().notes[key] || '';
  function setNote(key, text) { const d = getData(); const v = String(text || '').trim(); if (v) d.notes[key] = v.slice(0, 300); else delete d.notes[key]; saveData(d); }
  // ➕ 追加 ファイル（partial: true）の カード を 足す。もどり値 = 足した 数
  function addCustomCards(cards) {
    const d = getData(), have = new Set(d.custom.map(x => x.id)), inc = normCustom(cards).filter(x => !have.has(x.id));
    d.custom = d.custom.concat(inc); saveData(d); return inc.length;
  }
  // 日替わりの練習（ひる／よる）を保存。s を入れると「おわった」になる
  function saveDailySlot(date, slot, v) {
    const d = getData();
    d.daily[date] = d.daily[date] || { lunch: null, night: null, pat: null };
    d.daily[date][slot] = normSlot(v);
    if (v && v.s) touchToday(d);
    saveData(d); updateStreakBadge();
  }
  function markStudied() { const d = getData(); touchToday(d); saveData(d); updateStreakBadge(); }

  // 連続日数（今日まだなら昨日までの連続を数える）
  /* 🔥 れんぞく きろく ＋ 🧊 おやすみ チケット：1しゅうかん（月〜日）に 1日 だけ、やすんでも きろく が きれない。
     ほぞん は しない（history だけ から 毎回 計算 する ので、バックアップ の 形 は 変わらない）。
     2日 つづけて やすむ と きれる。やすみ の 日 は 日数 には 数えない */
  function weekKey(d) { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dateKey(x); }
  function streakInfo(history) {
    const d = new Date(); d.setHours(12, 0, 0, 0);
    if (!history[dateKey(d)]) d.setDate(d.getDate() - 1);   // きょう は まだ これから
    let n = 0; const rest = [], used = new Set();
    for (;;) {
      const k = dateKey(d);
      if (history[k]) { n++; d.setDate(d.getDate() - 1); continue; }
      const prev = new Date(d); prev.setDate(prev.getDate() - 1);
      const wk = weekKey(d);
      if (history[dateKey(prev)] && !used.has(wk)) { used.add(wk); rest.push(k); d.setDate(d.getDate() - 1); continue; }
      break;
    }
    if (!n) rest.length = 0;
    return { n, rest };
  }
  function calcStreak(history) { return streakInfo(history).n; }
  // この しゅう の チケット：つかった 日（なければ null）
  function restUsedThisWeek(history) { const wk = weekKey(new Date()); return streakInfo(history).rest.find(k => weekKey(new Date(k + 'T12:00:00')) === wk) || null; }
  function updateStreakBadge() {
    const el = document.getElementById('streakBadge');
    if (!el) return;
    const n = calcStreak(getData().history);
    el.textContent = n === 1 ? t('streak1') : t('streak', { n });
  }

  /* ---------- 読み上げ（日本語） ---------- */
  let cachedVoices = [];
  function loadVoices() { if ('speechSynthesis' in window) cachedVoices = window.speechSynthesis.getVoices() || []; }
  if ('speechSynthesis' in window) { loadVoices(); window.speechSynthesis.onvoiceschanged = loadVoices; }
  // 日本語の声の一覧（よさそうな順）。端末に入っている「拡張」「プレミアム」「Siri」「Google」の声を優先する
  function voiceScore(v) {
    const n = v.name || '';
    let sc = 0;
    if (/premium|プレミアム/i.test(n)) sc += 50;
    if (/enhanced|拡張|高品質/i.test(n)) sc += 40;
    if (/siri/i.test(n)) sc += 35;
    if (/google/i.test(n)) sc += 30;
    if (/neural|natural|online/i.test(n)) sc += 25;
    if (/o-?ren|kyoko|otoya|hattori/i.test(n)) sc += 5;
    if (v.localService === false) sc += 3;
    return sc;
  }
  function jaVoices() {
    if (!cachedVoices.length) loadVoices();
    return cachedVoices.filter(v => /^ja/i.test(String(v.lang).replace('_', '-'))).sort((a, b) => voiceScore(b) - voiceScore(a));
  }
  function jaVoice() {
    const list = jaVoices(), want = getPrefs().voiceName;
    return (want && list.find(v => v.name === want)) || list[0] || null;
  }
  function hasJaVoice() { return !!jaVoice(); }

  /* ---- 読み上げる文：ひらがなだけだと単語の切れ目が分からず、イントネーションがおかしくなりやすい。
     アプリ内の文は「漢字の書き方」を持っているので、それを読ませる（しぜん モード）。
     ただし、機械がまちがえやすい読み（紅葉＝もみじ、十分＝じゅうぶん など）は、ひらがなで読ませる */
  const FORCE_KANA = new Set(['紅葉|こうよう', '明日|あした', '本当|ほんと', '空|あ', '空|す', '方|かた', '生|なま', '間|ま', '入|はい',
    '何|なに', '何|なん', '七|しち', '十分|じゅっぷん', '竹林|たけばやし', '一番|いちばん', '今日|きょう', '一人|ひとり', '二人|ふたり', '上手|じょうず']);
  let kjMap = null;   // ひらがな（スペースなし）→ 漢字の書き方
  function addKj(kana, kj) { if (kana && kj && /\{/.test(kj)) kjMap[speechText(kana)] = kj; }
  function buildKjMap() {
    kjMap = {};
    const D = window.CJ_DATA, G = window.CJ_GRAMMAR, R = window.CJ_READ, E = window.CJ_EXAMPLES, W = window.CJ_WORDS, K = window.CJ_KANJI, P = window.CJ_PREF;
    if (D) {
      D.CARDS.forEach(c => { addKj(c.c[0], c.c[2]); addKj(c.p[0], c.p[2]); (c.r || []).forEach(r => { addKj(r[0], r[3]); if (r[4]) addKj(r[4][0], r[4][2]); }); });
      D.ENDINGS.forEach(e => e.ex.forEach(x => addKj(x[0], x[5])));
      D.COMPARE.forEach(c => c.rows.forEach(r => addKj(r[0], r[4])));
    }
    if (G) G.GRAMMAR.forEach(g => g.ex.forEach(e => { addKj(e[1], e[5]); addKj(e[3], e[6]); }));
    if (R) R.PASSAGES.forEach(p => p.lines.forEach(l => { addKj(l[1][0], l[1][2]); addKj(l[2][0], l[2][2]); }));
    if (E) E.EXAMPLES.forEach(e => { addKj(e[2][0], e[2][2]); addKj(e[3][0], e[3][2]); });
    if (W) W.WORDS.forEach(w => addKj(w.kana, w.kj));
    if (K) K.KANJI.forEach(k => k.words.forEach(w => addKj(reading(w[0]), w[0])));
    if (P) P.PREFS.forEach(x => { addKj(reading(x.kj), x.kj); addKj(reading(x.cap), x.cap); });
    if (window.CJ_PATTERNS && window.CJ_PATTERNS.items) window.CJ_PATTERNS.items.forEach(it => { addKj(it.c[0], it.c[2]); });
    // v124：📚 コース の ことば・文 も 漢字 で 読ませる（ひらがな だけ だと「きれいな はな」を「なわな」と 読む ことが ある）
    if (window.CJ_COURSE) window.CJ_COURSE.UNITS.forEach(u => u.lessons.forEach(l => {
      (l.w || []).forEach(w => addKj(w[0], w[2]));
      (l.s || []).forEach(x => addKj(reading(x.m), x.m));
    }));
  }
  function speakKj(kana, kj) { if (!kjMap) buildKjMap(); addKj(kana, kj); }   // v124：その 場 で 作った 文（ふつう の 言い方）も 漢字 で 読ませる
  function naturalText(kj) {
    return String(kj).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, b, r) => FORCE_KANA.has(b + '|' + r) ? r : b);
  }
  // 表示用のスペースと「〜」は読み上げでは取り除く
  function speechText(kana) { return String(kana || '').replace(/[\s　〜~]/g, ''); }
  function utterText(kana) {
    const plainKana = speechText(kana);
    if (getPrefs().voiceMode === 'kana') return plainKana;
    if (!kjMap) buildKjMap();
    const kj = kjMap[plainKana];
    return kj ? speechText(naturalText(kj)) : plainKana;
  }
  // onEnd: 読み終わったときに呼ぶ（「ぜんぶ きく」用）
  function ttsSpeak(kana, slow, onEnd) {
    if (!('speechSynthesis' in window) || !kana) return false;
    const synth = window.speechSynthesis;
    const go = () => {
      const u = new SpeechSynthesisUtterance(utterText(kana));
      u.lang = 'ja-JP';
      const base = Number(getPrefs().rate) || 0.9;
      u.rate = slow ? Math.max(0.4, base * 0.65) : base;
      const v = jaVoice(); if (v) u.voice = v;
      if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
      try { synth.resume(); } catch (e) {}
      synth.speak(u);
    };
    // 再生中に cancel → すぐ speak すると新しい音声が捨てられることがあるので少し待つ
    if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(go, 120); } else go();
    // はじめて読み上げたときに一度だけ：「機械の声なので、イントネーションは本物とちがうことがある」
    if (!getPrefs().voiceNoted) { setPref('voiceNoted', true); setTimeout(() => toast(t('voice.caution')), 400); }
    return true;
  }
  /* ---------- 録音 の こえ（録音した声） ----------
     声のファイル名：ひらがな（スペース・〜なし）から作る短い番号。v_xxxxxxxx.wav
     ① この スマホ で 録音した声（IndexedDB）→ ② サイトの voices フォルダ（voices/index.json に一覧・WAV も同じ場所）→ ③ 機械の声 の順に使う */
  const VOICE_DIR = 'voices/';   // GitHub の voices フォルダ に WAV と index.json を置く（いちばん上 だと 一覧 が 1000件 で きれる ため）
  function hashKey(str) { let h = 0x811c9dc5; for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
  function voiceId(kana) { return 'v_' + hashKey(speechText(kana)); }
  const siteVoices = new Set(), localVoices = {};   // localVoices: id → 再生用URL
  let voiceDb = null;
  function openVoiceDb() {
    return new Promise((res, rej) => {
      if (!('indexedDB' in window)) { rej(new Error('no idb')); return; }
      const r = indexedDB.open('cj_voice', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('clips', { keyPath: 'id' });
      r.onsuccess = () => { voiceDb = r.result; res(voiceDb); };
      r.onerror = () => rej(r.error);
    });
  }
  function idbAll() {
    return openVoiceDb().then(db => new Promise((res, rej) => {
      const q = db.transaction('clips').objectStore('clips').getAll();
      q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error);
    }));
  }
  function idbPut(rec) { return openVoiceDb().then(db => new Promise((res, rej) => { const tx = db.transaction('clips', 'readwrite'); tx.objectStore('clips').put(rec); tx.oncomplete = res; tx.onerror = () => rej(tx.error); })); }
  function idbDel(id) { return openVoiceDb().then(db => new Promise((res, rej) => { const tx = db.transaction('clips', 'readwrite'); tx.objectStore('clips').delete(id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); })); }
  const voicesReady = Promise.all([
    fetch(VOICE_DIR + 'index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.ids)) j.ids.forEach(id => siteVoices.add(String(id))); }).catch(() => {}),
    idbAll().then(list => list.forEach(rec => { if (rec && rec.blob) localVoices[rec.id] = URL.createObjectURL(rec.blob); })).catch(() => {})
  ]).then(() => { markVoiceButtons(); document.dispatchEvent(new CustomEvent('cj:voices')); });
  function voiceUrl(kana) { const id = voiceId(kana); return localVoices[id] || (siteVoices.has(id) ? VOICE_DIR + id + '.wav' : null); }
  const useYoh = () => getPrefs().voiceSrc !== 'tts';
  function hasVoice(kana) { if (!useYoh()) return ''; const id = voiceId(kana); return localVoices[id] ? 'local' : siteVoices.has(id) ? 'site' : ''; }
  function saveLocalVoice(kana, blob) {
    const id = voiceId(kana);
    return idbPut({ id, kana: speechText(kana), blob, t: Date.now() }).then(() => { if (localVoices[id]) URL.revokeObjectURL(localVoices[id]); localVoices[id] = URL.createObjectURL(blob); markVoiceButtons(); return id; });
  }
  function deleteLocalVoice(kana) {
    const id = voiceId(kana);
    return idbDel(id).then(() => { if (localVoices[id]) URL.revokeObjectURL(localVoices[id]); delete localVoices[id]; markVoiceButtons(); });
  }
  function localVoiceRecords() { return idbAll(); }
  function siteVoiceIds() { return Array.from(siteVoices); }
  // 🔊 ボタンに ●（録音 の こえ あり）の印をつける。あとから出てくるボタンにも つける
  function markVoiceButtons(root) {
    (root || document).querySelectorAll('[data-say]').forEach(b => {
      if (b.dataset.tts) { const h = !hasVoice(b.dataset.say); if (b.hidden !== h) b.hidden = h; return; }   // 🤖 は 録音 が ある とき だけ
      b.classList.toggle('has-voice', !!hasVoice(b.dataset.say));
    });
  }
  if ('MutationObserver' in window) new MutationObserver(() => markVoiceButtons()).observe(document.documentElement, { childList: true, subtree: true });
  // 声の再生は1つの audio を使い回す（iPhone は、最初にタップで鳴らした audio なら、あとから続けて鳴らせる）
  const player = typeof Audio !== 'undefined' ? new Audio() : null;
  if (player) { player.preload = 'auto'; try { player.preservesPitch = true; player.webkitPreservesPitch = true; } catch (e) {} }
  function speak(kana, slow, onEnd) {
    if (!kana) return false;
    const url = player && useYoh() && voiceUrl(kana);
    if (url) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      player.pause();
      player.onended = onEnd || null;
      player.onerror = () => { player.onerror = null; ttsSpeak(kana, slow, onEnd); };
      player.src = url;
      player.playbackRate = slow ? 0.75 : 1;
      const pr = player.play();
      if (pr && pr.catch) pr.catch(() => ttsSpeak(kana, slow, onEnd));
      return true;
    }
    return ttsSpeak(kana, slow, onEnd);
  }
  function stopSpeak() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); if (player) player.pause(); }
  function autoSpeak(kana) { if (getPrefs().autoSpeak !== false) speak(kana); }
  // iPhone の Safari は最初の読み上げが画面タップの中でないと音が出ないので、最初のタップで無音の読み上げをしておく
  (function unlockSpeech() {
    let done = false;
    const unlock = () => {
      if (done) return; done = true;
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); } catch (e) {}
      // 声の audio も、ここで一度 音なしで鳴らしておく（iPhone 用）
      try { if (player && !player.src) { player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; player.play().catch(() => {}); } } catch (e) {}
      ['touchend', 'click', 'keydown'].forEach(ev => document.removeEventListener(ev, unlock, true));
    };
    ['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, true));
  })();

  /* ---------- 音声認識（日本語の音読チェック） ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognitionSupported = !!SR;
  const RECOG_ERR = { 'not-allowed': 'err.mic', 'service-not-allowed': 'err.mic', 'no-speech': 'err.noSpeech', 'audio-capture': 'err.mic', 'network': 'err.network' };
  let activeRec = null;
  // opts: { onState(listening), onInterim(text), onFinal([候補...]), onError(メッセージ) }
  function listen(opts) {
    if (!recognitionSupported) return null;
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
    stopRec();     // 録音 と 同時 に 使わない
    stopSpeak();   // お手本の音声を拾わないように
    const rec = new SR();
    rec.lang = 'ja-JP'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 5;
    let alts = [], err = null;
    rec.onstart = () => opts.onState && opts.onState(true);
    rec.onresult = e => {
      const res = e.results[e.results.length - 1];
      alts = []; for (let k = 0; k < res.length; k++) alts.push(res[k].transcript);
      const all = Array.from(e.results).map(r => r[0].transcript).join('');
      opts.onInterim && opts.onInterim(all);
      if (e.results.length > 1) alts = [all].concat(alts);
    };
    rec.onerror = e => { err = e.error; };
    rec.onend = () => {
      activeRec = null;
      // 結果を先に渡してから「終わった」を知らせる（ページは onState(false) で描き直す）
      if (err && err !== 'aborted') opts.onError && opts.onError(t(RECOG_ERR[err] || 'err.recog'));
      else if (!err) { if (alts.length) opts.onFinal && opts.onFinal(alts); else opts.onError && opts.onError(t('err.noSpeech')); }
      opts.onState && opts.onState(false);
    };
    try { rec.start(); activeRec = rec; } catch (e) { opts.onError && opts.onError(t('err.recog')); return null; }
    return rec;
  }
  // 比べるための形にそろえる：カタカナ→ひらがな、スペース・記号を消す
  function normJa(s) {
    return String(s || '').normalize('NFKC').toLowerCase()
      .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
      .replace(/[\s、。，．,.!?！？〜~ー「」…・\-]/g, '');
  }
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  // 正解（ひらがな・漢字の書き方など複数）と聞き取り候補を1文字ずつ比べて、いちばん近い点数（0〜100）を返す
  /* 採点：答え の「表記（漢字まじり）」と「ひらがな読み」の 両方 と くらべて、高い方 を つかう。
     日本語 は スペース で 区切らない ので 文字ごと に くらべる（句読点・！？・スペース は 無視）。
     marks：答え の 1文字ずつ が 聞き取れた（true）か どうか（〇×表示 用） */
  function charMarks(a, b) {
    const n = a.length, m = b.length, D = [];
    for (let i = 0; i <= n; i++) { D.push(new Array(m + 1).fill(0)); D[i][0] = i; }
    for (let j = 0; j <= m; j++) D[0][j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    const marks = new Array(n).fill(false);
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (a[i - 1] === b[j - 1] && D[i][j] === D[i - 1][j - 1]) { marks[i - 1] = true; i--; j--; }
      else if (D[i][j] === D[i - 1][j - 1] + 1) { i--; j--; }
      else if (D[i][j] === D[i - 1][j] + 1) i--;
      else j--;
    }
    return Array.from(a).map((ch, k) => ({ ch, ok: marks[k] }));
  }
  /* 同じ 意味 なら 正解 に する ための そろえ方（v67）
     ① 漢字 → ひらがな：音声認識 は「少し」「すこし」の どちら で 返す か わからない ので、
        答え の {漢字|よみ}・CJ_JK（ふりがな表）・漢字 の ことば から 読み を 引いて ひらがな に そろえる
     ② 同じ 意味 の ことば を 1つ に そろえる（すこし → ちょっと など）。先頭 が そろえる 先 */
  const SAME_MEANING = [
    ['ちょっと', 'すこし', 'ちょい'],
    ['すごく', 'とても', 'めっちゃ', 'めちゃくちゃ', 'めちゃ'],
    ['わたし', 'わたくし', 'あたし'],
    ['ほんと', 'ほんとう'],
    ['ありがと', 'ありがとう'],
    ['すみません', 'すいません'],
    ['いっぱい', 'たくさん'],
    ['いま', 'いまから'],
  ];
  let kanaMap = null;   // [漢字 の 書き方, ひらがな] の リスト（ながい 順）
  function baseKanaMap() {
    if (kanaMap) return kanaMap;
    const m = {};
    const addMk = s => String(s || '').replace(/\{([^|}]+)\|([^}]+)\}/g, (_, k, r) => { if (k !== r) m[k] = r; return ''; });
    const JK = window.CJ_JK || {};
    Object.keys(JK).forEach(kana => { const kj = String(JK[kana]).replace(/\([^)]*\)/g, ''); if (kj && kj !== kana) m[kj] = kana; });
    const K = window.CJ_KANJI && window.CJ_KANJI.KANJI;
    if (K) K.forEach(k => (k.words || []).forEach(w => { const kj = plain(w[0]), r = reading(w[0]); if (kj !== r) m[kj] = r; addMk(w[0]); }));
    kanaMap = Object.keys(m).sort((a, b) => b.length - a.length).map(k => [k, m[k]]);
    return kanaMap;
  }
  function sameMeaning(s, extra) {
    let x = s;
    extra.forEach(([k, r]) => { x = x.split(k).join(r); });   // 答え 自身 の 読み を 先 に（いちばん 確か）
    baseKanaMap().forEach(([k, r]) => { if (x.indexOf(k) >= 0) x = x.split(k).join(r); });
    SAME_MEANING.forEach(g => { for (let i = 1; i < g.length; i++) x = x.split(g[i]).join(g[0]); });
    return x;
  }
  // 🔥 スラング で 言う と（slang-data.js が ある ページ だけ）。key = ふつう の 文 の かな（v75）
  function slangHtml(casualKana) {
    const S = window.CJ_SLANG || {}, M = window.CJ_SLANG_MORE || {}, list = [];
    const main = S[casualKana]; if (main) list.push([main[0], main[2], main[3] || '']);
    (M[casualKana] || []).forEach(x => list.push(x));
    if (!list.length) return '';
    return '<div class="sl-note">🔥 <b>' + esc(t('sl.label')) + '</b>' + list.map(x =>
      '<div class="sl-row"><span class="ja">' + jaHtml([x[0], '', x[1]]) + '</span>' + (x[2] ? ' <span class="muted">— ' + esc(x[2]) + '</span>' : '') + '</div>').join('') + '</div>';
  }
  // 🙇 ていねい だと（v79）：pf = その 文 の ていねい [かな, ローマ字, 漢字]。ほか の ていねい な 言い方 も（CJ_POLITE_MORE）
  function politeHtml(casualKana, pf) {
    const M = window.CJ_POLITE_MORE || {}, list = [];
    if (pf && pf[0] && pf[0] !== casualKana) list.push([pf[0], pf[2], '']);
    (M[casualKana] || []).forEach(x => { if (!list.some(y => y[0] === x[0])) list.push(x); });
    if (!list.length) return '';
    return '<div class="po-note">🙇 <b>' + esc(t('po.label')) + '</b>' + list.map(x =>
      '<div class="sl-row"><span class="ja">' + jaHtml([x[0], '', x[1]]) + '</span>' + (x[2] ? ' <span class="muted">— ' + esc(x[2]) + '</span>' : '') + '</div>').join('') + '</div>';
  }
  // 🎨 ニュアンス（nuance-data.js が ある ページ だけ）
  function nuanceOf(key) { const N = window.CJ_NUANCE; return (N && key && N[key]) || ''; }
  function nuanceHtml(key, small) {
    const s = nuanceOf(key); if (!s) return '';
    return '<div class="nu-note"' + (small ? ' style="font-size:0.78rem;"' : '') + '>🎨 <b>' + esc(t('nu.label')) + ':</b> ' + esc(s) + '</div>';
  }
  function scoreJa(targets, heardList) {
    // targets は {漢字|よみ} つき でも よい（読み を そろえる の に つかう）
    const extra = [];
    targets.forEach(tg => String(tg || '').replace(/\{([^|}]+)\|([^}]+)\}/g, (_, k, r) => { if (k !== r) extra.push([k, r]); return ''; }));
    extra.sort((a, b) => b[0].length - a[0].length);
    targets = targets.map(plain);
    let rawMax = -1;   // 読み・意味 を そろえない で の いちばん 高い 点
    let best = { score: -1, heard: heardList[0] || '', target: normJa(targets[0] || ''), marks: null };
    targets.forEach(tg => {
      const a = normJa(tg); if (!a) return;
      const a2 = normJa(sameMeaning(a, extra));
      heardList.forEach(h => {
        const b = normJa(h);
        const sc0 = Math.max(0, Math.round((1 - levenshtein(a, b) / Math.max(a.length, b.length)) * 100));
        if (sc0 > rawMax) rawMax = sc0;
        if (sc0 > best.score) best = { score: sc0, heard: h, target: a, marks: null, b };
        // 同じ 意味 に そろえて も くらべる（〇× は そろえた 形 で ぜんぶ 〇 に なる なら 答え の 文字 に 〇 を つける）
        const b2 = normJa(sameMeaning(b, extra));
        const sc = Math.max(0, Math.round((1 - levenshtein(a2, b2) / Math.max(a2.length, b2.length)) * 100));
        if (sc > best.score) best = { score: sc, heard: h, target: a, marks: null, b, same: sc === 100 && sc0 < 100 };
      });
    });
    if (best.score < 0) best.score = 0;
    if (rawMax >= 100) best.same = false;
    best.marks = best.same ? Array.from(best.target).map(ch => ({ ch, ok: true })) : charMarks(best.target, best.b || normJa(best.heard));
    return best;
  }

  /* 自分の声 を 録音 して 聞きくらべ（メモリ の 中 だけ。保存・バックアップ は しない）。
     音声認識 と 同時 に マイク を 使わない（Android で 取り合い に なる ため） */
  const recSupported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let mr = null, mrStream = null, mrTimer = 0;
  function abortListen() { if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; } }
  // v128：⏹ で とめる とき は stop（そこ まで の 声 を 結果 に する）。iPhone で abort が きかない ことが あるので、少し して も おわらなければ abort
  function stopListen() { const r = activeRec; if (!r) return; try { r.stop(); } catch (e) {} setTimeout(() => { if (activeRec === r) abortListen(); }, 1500); }
  async function startRec(opts) {
    if (!recSupported) return false;
    abortListen(); stopSpeak();
    try { mrStream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { opts.onError && opts.onError(t('err.mic')); return false; }
    const chunks = [];
    mr = new MediaRecorder(mrStream);
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      clearTimeout(mrTimer); mrTimer = 0;
      if (mrStream) mrStream.getTracks().forEach(tr => tr.stop()); mrStream = null; mr = null;
      const blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : 'audio/webm' });
      opts.onStop && opts.onStop(blob.size ? URL.createObjectURL(blob) : null);
    };
    mr.start();
    mrTimer = setTimeout(() => stopRec(), (opts.maxSec || 15) * 1000);   // 15秒 で 自動 で 止める
    opts.onStart && opts.onStart();
    return true;
  }
  function stopRec() { if (mr && mr.state !== 'inactive') { try { mr.stop(); } catch (e) {} } }
  const isRecording = () => !!(mr && mr.state === 'recording');
  let myAudio = null;
  // v134-p9：自分 の 録音 は 小さく 聞こえる ことが ある → 音量 を そろえて（最大 6倍、大きい 音 は 圧縮）再生。できない とき は ふつう の 再生
  let myCtx = null, mySrc = null;
  function playUrl(url) {
    stopSpeak(); if (myAudio) { try { myAudio.pause(); } catch (e) {} } if (mySrc) { try { mySrc.stop(); } catch (e) {} mySrc = null; }
    const AC = window.AudioContext || window.webkitAudioContext;
    const plain = () => { myAudio = new Audio(url); myAudio.play().catch(() => {}); };
    if (!AC) return plain();
    try { myCtx = myCtx || new AC(); if (myCtx.resume) myCtx.resume(); } catch (e) { return plain(); }
    fetch(url).then(r => r.arrayBuffer()).then(ab => new Promise((res, rej) => myCtx.decodeAudioData(ab, res, rej))).then(buf => {
      let sq = 0, n = 0; for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i += 4) { sq += d[i] * d[i]; n++; } }
      const rms = Math.sqrt(sq / Math.max(1, n)) + 1e-9, g = Math.min(6, Math.max(1, Math.pow(10, (-14 - 20 * Math.log10(rms)) / 20)));
      const src = myCtx.createBufferSource(), gain = myCtx.createGain(), comp = myCtx.createDynamicsCompressor();
      src.buffer = buf; gain.gain.value = g; comp.threshold.value = -10; comp.ratio.value = 12; comp.attack.value = 0.003; comp.release.value = 0.15;
      src.connect(gain); gain.connect(comp); comp.connect(myCtx.destination); src.start(); mySrc = src;
    }).catch(plain);
  }
  const PASS_SCORE = 75;

  /* ---------- 漢字の書き方（{漢字|よみ}） ---------- */
  function ruby(s) {
    return String(s || '').split(/(\{[^|}]+\|[^}]+\})/).map(part => {
      const m = /^\{([^|}]+)\|([^}]+)\}$/.exec(part);
      return m ? '<ruby>' + esc(m[1]) + '<rt>' + esc(m[2]) + '</rt></ruby>' : esc(part);
    }).join('');
  }
  function reading(s) { return String(s || '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$2'); }
  /* ---- 漢字 モード の 自動 変換（v75）----
     「漢字＋ふりがな」「漢字だけ」の とき、ページ の 中 の ひらがな の ことば（表・ヒント・説明 など）を
     CJ_JK（ふりがな表）で 漢字 に する。スペース・句読点 で 区切った ことば が 表 に ある とき だけ。
     ひらがな に もどす とき は data-orig の 元 の 文 に もどす */
  const KJ_SKIP = 'script,style,textarea,input,select,header,nav,.romaji,.wt,.wt-pop,ruby,rt,.cj-ui-ruby,.no-kj,[data-no-kj],[data-i18n],[contenteditable],.jl-seg,#langBtn';
  function kjMarkup(text) {
    const JK = window.CJ_JK || {};
    let changed = false;
    // すでに「漢字(よみ)」に なって いる ところ（画面 の 日本語 表示）は さわらない
    const out = String(text).split(/([一-鿿々〆ヵヶ]+[(（][ぁ-ゖー\s]+[)）])/).map((seg, si) => si % 2 ? seg : seg.split(/([ 　、。！？!?「」（）()・：:…—〜~→←＋/⇔↔,.']|[0-9０-９]+)/).map(w => {
      if (!w || w.length < 2 || !/[ぁ-ゖ]/.test(w)) return w;
      const v = JK[w]; if (!v || v === w) return w;
      changed = true;
      return v.replace(/([一-鿿々〆ヵヶ]+)\(([ぁ-ゖー]+)\)/g, '{$1|$2}');
    }).join('')).join('');
    return changed ? out : null;
  }
  function kjNode(node) {
    const text = node.textContent;
    if (!/[ぁ-ゖ]/.test(text)) return;
    if (/[一-鿿々][(（][ぁ-ゖー]+[)）]/.test(text)) return;   // 画面 の 日本語（もう 漢字(よみ) に なって いる）
    const el = node.parentElement; if (!el || el.closest(KJ_SKIP)) return;
    // v124：ルビ の すぐ あと・まえ の かな は ことば の つづき（{飲|の}みます の「みます」）なので 変えない
    const SEP = /[ 　、。！？!?「」（）()・：:…—〜~→←＋\/⇔↔,.']/;
    const isR = n => n && n.nodeType === 1 && (n.tagName === 'RUBY' || n.querySelector && n.querySelector('ruby'));
    let head = '', tail = '', mid = text;
    if (isR(node.previousSibling)) { const i = mid.search(SEP); head = i < 0 ? mid : mid.slice(0, i); mid = mid.slice(head.length); }
    if (mid && isR(node.nextSibling)) { let j = mid.length; while (j > 0 && !SEP.test(mid[j - 1])) j--; tail = mid.slice(j); mid = mid.slice(0, j); }
    const m0 = mid ? kjMarkup(esc(mid)) : null; if (!m0) return;
    const m = esc(head) + m0 + esc(tail);
    const span = document.createElement('span');
    span.className = 'kj-auto'; span.dataset.orig = text;
    // data-kj-ruby の 中（音 の 聞き分け など）は「漢字だけ」でも ふりがな を つける
    span.innerHTML = jaLevel() === 'kanji' && !el.closest('[data-kj-ruby]') ? plain(m) : m.replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
    node.replaceWith(span);
  }
  function kjScan(root) {
    if (jaLevel() === 'kana' || !root) return;
    if (root.nodeType === 3) return kjNode(root);
    if (root.nodeType !== 1 || root.closest(KJ_SKIP) || root.classList.contains('kj-auto')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    let n; while ((n = w.nextNode())) list.push(n);
    list.forEach(kjNode);
  }
  function kjReset() {
    document.querySelectorAll('.kj-auto').forEach(s => s.replaceWith(document.createTextNode(s.dataset.orig || s.textContent)));
    kjScan(document.querySelector('main') || document.body);
  }
  let kjObs = null;
  function kjStart() {
    const root = document.querySelector('main') || document.body; if (!root || kjObs) return;
    kjScan(root);
    kjObs = new MutationObserver(ms => { if (jaLevel() === 'kana') return; ms.forEach(m => m.addedNodes.forEach(nd => { if (nd.isConnected) kjScan(nd); })); });
    kjObs.observe(root, { childList: true, subtree: true });
    document.addEventListener('cj:kanji', () => setTimeout(kjReset, 0));
  }
  // UI の「漢字(よみ)」は文字列のまま保持し、表示時だけ本物のルビにする。
  // select、入力欄、読みを問う問題、すでにルビのある文は書き換えない。
  const UI_RUBY_SKIP = 'script,style,textarea,input,select,option,ruby,rt,rp,.cj-ui-ruby,.romaji,.cj-symbol,[contenteditable],.no-kj,[data-no-ruby]';
  const UI_YOMI = /([一-鿿々〆ヵヶ]+)\(([ぁ-ゖー]+)\)/g;
  function uiRubyPaint(span, level) {
    const base = span.dataset.base, reading = span.dataset.reading;
    if (span.dataset.level === level) return;
    span.dataset.level = level;
    if (level !== 'ruby') { span.textContent = level === 'kana' ? reading : base; return; }
    const rubyEl = document.createElement('ruby'), rt = document.createElement('rt');
    rubyEl.appendChild(document.createTextNode(base));
    rt.textContent = reading; rubyEl.appendChild(rt);
    span.replaceChildren(rubyEl);
  }
  function uiRubyNode(node, level) {
    const el = node.parentElement;
    if (!el || !node.isConnected || el.closest(UI_RUBY_SKIP)) return;
    const guard = el.closest('[data-no-kj]');
    if (guard && !el.closest('.pref-settings,.pref-picker,.study-pick-trigger') && !el.closest('.q-text,.feedback')) return;
    const value = node.data;
    if (!value || !value.includes('(')) return;
    const matches = Array.from(value.matchAll(UI_YOMI));
    if (!matches.length) return;
    const frag = document.createDocumentFragment(); let end = 0;
    for (const m of matches) {
      if (m.index > end) frag.appendChild(document.createTextNode(value.slice(end, m.index)));
      const span = document.createElement('span');
      span.className = 'cj-ui-ruby'; span.dataset.base = m[1]; span.dataset.reading = m[2];
      uiRubyPaint(span, level); frag.appendChild(span);
      end = m.index + m[0].length;
    }
    if (end < value.length) frag.appendChild(document.createTextNode(value.slice(end)));
    node.replaceWith(frag);
  }
  function uiRubyScan(root, level) {
    if (!root || !root.isConnected) return;
    if (root.nodeType === 3) return uiRubyNode(root, level);
    if (root.nodeType !== 1 || root.closest(UI_RUBY_SKIP)) return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    let n; while ((n = walk.nextNode())) nodes.push(n);
    nodes.forEach(n => uiRubyNode(n, level));
  }
  function uiRubyStart() {
    if (!document.body || !window.MutationObserver) return;
    const redraw = () => {
      if (lang() !== 'ja') return;
      const level = jaLevel();
      document.querySelectorAll('.cj-ui-ruby').forEach(s => uiRubyPaint(s, level));
      uiRubyScan(document.body, level);
    };
    redraw();
    const obs = new MutationObserver(records => {
      if (lang() !== 'ja') return;
      const level = jaLevel();
      records.forEach(r => {
        if (r.type === 'characterData') uiRubyNode(r.target, level);
        else r.addedNodes.forEach(n => uiRubyScan(n, level));
      });
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    document.addEventListener('cj:kanji', () => queueMicrotask(redraw));
    document.addEventListener('cj:lang', () => queueMicrotask(redraw));
  }
  function plain(s) { return String(s || '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$1'); }
  // 「かんじ で みる」：どのページでも同じ設定（readKanji）。オンなら漢字＋ふりがな、オフならひらがな
  /* 日本語 の 見せ方 を 3段階 で（どのページ でも 同じ 設定 jaLevel）：
     'kana' ひらがな ／ 'ruby' 漢字 ＋ ふりがな ／ 'kanji' 漢字 だけ。前 の readKanji（オン・オフ）も 読む */
  function jaLevel() { const l = getPrefs().jaLevel; if (['kana', 'ruby', 'kanji'].includes(l)) return l; return getPrefs().readKanji ? 'ruby' : 'kana'; }
  function showKanji() { return jaLevel() !== 'kana'; }
  function rubyL(s) { return jaLevel() === 'kanji' ? esc(plain(s)) : ruby(s); }     // 「漢字だけ」 なら ふりがな なし
  function jaHtml(f) { if (!f) return ''; const l = jaLevel(); return l === 'kana' || !f[2] ? esc(f[0]) : l === 'kanji' ? esc(plain(f[2])) : ruby(f[2]); }
  function levelSegHtml() {
    const l = jaLevel();
    return '<div class="seg3 seg3-sm jl-seg">' + ['kana', 'ruby', 'kanji'].map(v => '<button type="button" class="' + (v === l ? 'active' : '') + '" data-jl="' + v + '"><span>' + esc(t('jl.' + v)) + '</span></button>').join('') + '</div>';
  }
  // 前 の チェックボックス（data-kanji-toggle）を 3段階 の 切り替え に おきかえる
  function upgradeToggles(root) {
    (root || document).querySelectorAll('[data-kanji-toggle]').forEach(inp => {
      const lab = inp.closest('label') || inp;
      const d = document.createElement('div'); d.innerHTML = levelSegHtml();
      lab.replaceWith(d.firstChild);
    });
  }
  function syncLevelSegs() { const l = jaLevel(); document.querySelectorAll('.jl-seg [data-jl]').forEach(b => b.classList.toggle('active', b.dataset.jl === l)); }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-jl]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    setPref('jaLevel', b.dataset.jl); setPref('readKanji', b.dataset.jl !== 'kana');
    if (lang() === 'ja') setPref('jaStyle', b.dataset.jl === 'kana' ? 'kana' : 'kanji');
    syncLevelSegs();
    document.dispatchEvent(new CustomEvent('cj:kanji'));
    if (lang() === 'ja') { applyI18n(); updateStreakBadge(); }   // 画面 の ことば の (よみ) も つけ／はずし
  }, true);
  function syncKanjiToggles() { upgradeToggles(); syncLevelSegs(); }
  if (window.MutationObserver) new MutationObserver(() => { if (document.querySelector('[data-kanji-toggle]')) upgradeToggles(); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => upgradeToggles());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kjStart); else setTimeout(kjStart, 0);

  /* ---------- アプリの外で、ネイティブの使い方をさがす ---------- */
  // YouGlish（その言葉を話している動画の場面にとぶ）・Instagram（ハッシュタグ）。YouTube 検索 は v86 で 削除
  function extLinks(f) {
    const q = plain(f && f[2] ? f[2] : (f ? f[0] : '')).replace(/[\s　〜~]/g, '');
    if (!q) return '';
    const tag = q.replace(/[、。！？!?「」…・,.\s]/g, '');
    const a = (href, label, aria) => '<a class="ext-link" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + esc(aria) + '">' + label + '</a>';
    return '<span class="ext-links">' +
      a('https://youglish.com/pronounce/' + encodeURIComponent(q) + '/japanese', '🎧 YouGlish', 'YouGlish: ' + q) +
      (tag.length <= 20 ? a('https://www.instagram.com/explore/tags/' + encodeURIComponent(tag) + '/', '# Instagram', 'Instagram: ' + tag) : '') +
      '</span>';
  }
  // ✉️ 質問 する（ask.html に、いま見ているものを書いて開く）
  function askLink(ctx) { return '<a class="ask-link" href="ask.html?ctx=' + encodeURIComponent(String(ctx || '').slice(0, 200)) + '" aria-label="' + esc(t('ask.btn')) + '">✉️</a>'; }

  /* ---------- タップで ふつう ⇔ ていねい が切り替わるカード（ぶんぽう・かんじ・たんご・ガイド で共通） ----------
     it = { en, c: [ひらがな, ローマ字, 漢字], p: [...] }。isP = ていねい を表示中。extra = カードの下に足す HTML */
  // カード上の「ていねい／ふつう」の札とヒント。only がある文は 片方だけ（切り替えなし）
  /* 言い方 は 3段階：false＝ふつう ／ true＝ていねい ／ 's'＝スラング（友だち どうし、スラング が ある 文 だけ）
     タップ する と ふつう → スラング → ていねい → ふつう … と かわる */
  function regTop(only, isP, same, hasS) {
    if (isP === 's') return '<span class="reg slang">' + t('reg.slang') + '</span><span class="flip-who">' + esc(t('who.s')) + '</span><span class="flip-hint">' + esc(t('tap.short')) + '</span>';
    if (only) return '<span class="reg ' + (only === 'p' ? 'polite' : 'casual') + '">' + t(only === 'p' ? 'reg.polite' : 'reg.casual') + '</span>' +
      '<span class="flip-hint">' + esc(hasS && only === 'c' ? t('tap.toSlang') : t(only === 'p' ? 'tap.onlyP' : 'tap.onlyC')) + '</span>';
    // だれ に 言う？（ていねい ＝ しごと・おみせ・はじめての人、ふつう ＝ ともだち・かぞく）
    return '<span class="reg ' + (isP ? 'polite' : 'casual') + '">' + t(isP ? 'reg.polite' : 'reg.casual') + '</span>' +
      (same ? '' : '<span class="flip-who">' + esc(t(isP ? 'who.p' : 'who.c')) + '</span>') + '<span class="flip-hint">' + esc(t(same && !hasS ? 'tap.same' : 'tap.short')) + '</span>';
  }
  function regState(it, state) {
    if (it.only === 'p') return true;
    if (state === 's') return it.s ? 's' : false;
    if (it.only === 'c') return false;
    return !!state;
  }
  function regForm(it, state) { const s = regState(it, state); return s === 's' ? it.s : s ? it.p : it.c; }
  function nextReg(state, hasS, only) {
    if (only === 'p') return true;
    if (only === 'c') return hasS && state !== 's' ? 's' : false;
    if (state === 's') return true;
    if (state) return false;
    return hasS ? 's' : true;
  }
  function regCls(state) { return state === 's' ? 'is-s' : state ? 'is-p' : 'is-c'; }
  function flipHtml(id, it, isP, extra) {
    const st = regState(it, isP), f = regForm(it, st), same = it.c[0] === it.p[0];
    return '<div class="ex-row flip ' + regCls(st) + '" data-flip="' + esc(id) + '"' + (it.s ? ' data-hs="1"' : '') + (it.only ? ' data-only="' + it.only + '"' : '') + '><div style="flex:1; min-width:0;">' +
      '<div class="flip-top">' + regTop(it.only, st, same, !!it.s) + '</div>' +
      '<div class="k ja">' + jaTapHtml(f) + '</div><div class="romaji">' + esc(f[1]) + '</div>' +
      (st === 's' && it.sNote ? '<div class="slang-note">🔥 ' + esc(it.sNote) + '</div>' : '') +
      '<div class="e">' + esc(it.en) + '</div>' + (extra || '') + '</div>' + sayBtns(f[0]) + '</div>';
  }
  /* ---------- 🔁 答え の カード（v115）：どの 練習・クイズ でも 答え の あと に 出す 共通 の カード ----------
     ことば を タップ → 意味、カード を タップ → ふつう → スラング → ていねい。ページ ごと の しかけ は いらない */
  const ACARDS = {}; let acN = 0;
  function acHtml(id) {
    const a = ACARDS[id], it = a.it, st = a.st, f = regForm(it, st), same = it.c[0] === it.p[0], one = same && !it.s;
    return '<div class="flip a-card ' + regCls(st) + (one ? ' one' : '') + '" data-acard="' + id + '">' +
      '<div class="flip-top">' + regTop(it.only, st, same, !!it.s) + '</div>' +
      '<div class="k ja">' + jaTapHtml(f) + '</div><div class="romaji">' + esc(f[1]) + '</div>' +
      (st === 's' && it.sNote ? '<div class="slang-note">🔥 ' + esc(it.sNote) + '</div>' : '') +
      (it.en && a.en !== false ? '<div class="e">' + esc(it.en) + '</div>' : '') + sayBtns(f[0]) + '</div>';
  }
  // it = { en, c: [かな, ローマ字, 漢字], p: [...], s?: [...], sNote?, only? }。st = はじめ の 言い方（false ふつう ／ true ていねい ／ 's'）
  function answerCard(it, st, opt) {
    if (!it || !it.c) return '';
    if (!it.p) it = Object.assign({}, it, { p: it.c });
    const bk = window.CJ_BANK && it.key && window.CJ_BANK.byKey[it.key];   // スラング は バンク に ある とき だけ
    if (bk && !it.s && bk.s) it = Object.assign({}, it, { s: bk.s, sNote: bk.sNote });
    const id = 'ac' + (++acN); ACARDS[id] = { it, st: regState(it, st || false), en: opt && opt.en };
    return acHtml(id);
  }
  document.addEventListener('click', e => {
    const c = e.target.closest && e.target.closest('[data-acard]'); if (!c) return;
    if (e.target.closest('.wt, button, a, [data-say], .wt-pop')) return;
    const a = ACARDS[c.dataset.acard]; if (!a) return;
    const it = a.it; if (it.c[0] === it.p[0] && !it.s) return;
    a.st = nextReg(a.st, !!it.s, it.only);
    c.outerHTML = acHtml(c.dataset.acard);
    autoSpeak(regForm(it, a.st)[0]);
  });
  // カード（data-flip）を タップ した とき の 次 の 状態
  function nextFlip(el, state) { return nextReg(state, el.dataset.hs === '1', el.dataset.only); }

  /* ---------- 表示ヘルパー ---------- */
  // 🔊 と 🐢 のボタン（data-say に読む文を入れる。クリックは下の document のリスナーで処理）
  function sayBtns(kana) {
    const k = esc(kana);
    return '<span class="say-btns"><button class="icon-btn" data-say="' + k + '" aria-label="' + esc(t('say.play')) + '">🔊</button>' +
      '<button class="icon-btn" data-say="' + k + '" data-slow="1" aria-label="' + esc(t('say.slow')) + '">🐢</button>' +
      '<button class="icon-btn" data-say="' + k + '" data-tts="1" aria-label="' + esc(t('say.tts')) + '" title="' + esc(t('say.tts')) + '" hidden>🤖</button></span>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.stopPropagation();
    const ok = b.dataset.tts ? (stopSpeak(), ttsSpeak(b.dataset.say, b.dataset.slow === '1')) : speak(b.dataset.say, b.dataset.slow === '1');
    if (!ok) toast(t('toast.noSpeech'));
  });
  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- 今日 の 重点（ひる の 練習 の やり方）----------
     'speak' 🗣️ 話す（英語 → 日本語 で 言う）／ 'listen' 👂 聞く（音 だけ → 意味 を えらぶ）／ 'read' 📖 読む（日本語 を 読む → 意味 を えらぶ）
     えらばない 日 は 曜日 で 自動（かたよらない ように）。えらんだ 日 は prefs.focus に { 日付: モード }（端末ごと） */
  const FOCUS_AUTO = ['speak', 'speak', 'listen', 'read', 'speak', 'listen', 'read'];   // 日・月・火・水・木・金・土
  const FOCUS_ICON = { speak: '🗣️', listen: '👂', read: '📖' };
  function focusOf(date) {
    const m = (getPrefs().focus || {})[date];
    if (m && FOCUS_ICON[m]) return m;
    return FOCUS_AUTO[new Date(date + 'T00:00:00').getDay()];
  }
  function setFocus(date, mode) {
    const f = Object.assign({}, getPrefs().focus || {}); f[date] = mode;
    Object.keys(f).sort().slice(0, -30).forEach(k => delete f[k]);   // 30日分 だけ のこす
    setPref('focus', f);
  }
  // ひる の やり方 を 1つ えらぶ（3つ ぜんぶ やる もの では ない ので、1列 の 切り替え に する）
  function focusChips(date) {
    const cur = focusOf(date);
    return '<div class="focus-box"><div class="focus-lbl">☀️ ' + esc(t('focus.title')) + '</div><div class="seg3">' + ['speak', 'listen', 'read'].map(m =>
      '<button class="' + (m === cur ? 'active' : '') + '" data-focus="' + m + '">' + FOCUS_ICON[m] + '<span>' + esc(t('focus.' + m)) + '</span></button>').join('') + '</div></div>';
  }


  /* ---------- 🔁 型 の 記録 ----------
     { 型ID: { ok, mid, ng（⭕△❌ の 回数）, l（最後 の 結果 'ok'|'mid'|'ng'）, d（日付）, said, total（カード で 言えた 数 ／ ぜんぶ） } } */
  function getPtRec() { try { const o = JSON.parse(safeGet(KEY_PT)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function savePtRec(o) { if (RECOVERY_PENDING) return false; return safeSet(KEY_PT, JSON.stringify(o || {})); }
  function recordPattern(pid, res, said, total) {
    const all = getPtRec(), r = all[pid] || { ok: 0, mid: 0, ng: 0, l: '', d: '', said: 0, total: 0 };
    if (res) { r[res] = (r[res] || 0) + 1; r.l = res; }
    if (total) { r.said = (r.said || 0) + said; r.total = (r.total || 0) + total; }
    r.d = dateKey(); all[pid] = r; savePtRec(all);
    return r;
  }
  // 苦手：最後 が △❌、または 言えた 率 が 7割 未満
  function isWeakPattern(r) { if (!r) return false; return r.l === 'mid' || r.l === 'ng' || (r.total > 0 && r.said / r.total < 0.7); }

  /* ---------- バックアップ ---------- */
  function buildBackup() {
    const b = { app: BACKUP_APP_ID, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), data: getData(), patterns: getPtRec() };
    if (window.CJ_REC) b.rec = window.CJ_REC.forExport();   // 自分 の 30日 より 前 の イベント は 集計 して から 入れる
    return b;
  }
  function downloadBackup() {
    const blob = new Blob([JSON.stringify(buildBackup(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'casual-japanese-backup-' + dateKey().replace(/-/g, '') + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  // mode: 'merge'（今のデータと合わせる）/ 'replace'（バックアップで置き換える）
  function importBackup(text, mode) {
    let obj;
    try { obj = JSON.parse(text); } catch (e) { throw new Error(t('err.json')); }
    // ➕ 追加 ファイル（partial: true ＋ cards）：カード だけ 足して おわり（ほか の 記録 は さわらない）
    if (obj && obj.partial && Array.isArray(obj.cards)) { const n = addCustomCards(obj.cards); const d = getData(); d.added = n; return d; }
    if (!obj || obj.app !== BACKUP_APP_ID || typeof obj.data !== 'object') throw new Error(t('err.app'));
    if (Number(obj.version) > BACKUP_VERSION) throw new Error(t('err.newer'));
    const inc = normalizeData(obj.data);   // v1 のファイルには kanji / read が無いので空で読む
    let out;
    if (mode === 'replace') out = inc;
    else {
      const cur = getData();
      out = {
        v: DATA_VERSION,
        learned: Array.from(new Set(cur.learned.concat(inc.learned))),
        kanji: Array.from(new Set(cur.kanji.concat(inc.kanji))),
        wrong: Object.assign({}, cur.wrong),
        history: Object.assign({}, cur.history, inc.history),
        quiz: { correct: Math.max(cur.quiz.correct, inc.quiz.correct), total: Math.max(cur.quiz.total, inc.quiz.total) },
        read: Object.assign({}, cur.read)
      };   // prac・daily は下で合わせる
      Object.keys(inc.wrong).forEach(k => { out.wrong[k] = Math.max(out.wrong[k] || 0, inc.wrong[k]); });
      Object.keys(inc.read).forEach(k => { out.read[k] = Math.max(out.read[k] || 0, inc.read[k]); });
      out.prac = Object.assign({}, cur.prac);
      Object.keys(inc.prac).forEach(k => {
        const a = out.prac[k], b = inc.prac[k];
        if (!a) { out.prac[k] = b; return; }
        out.prac[k] = { ok: Math.max(a.ok, b.ok), ng: Math.max(a.ng, b.ng), l: b.d > a.d ? b.l : a.l, d: b.d > a.d ? b.d : a.d };
      });
      out.asks = normAsks(cur.asks.concat(inc.asks));
      out.pref = Array.from(new Set(cur.pref.concat(inc.pref)));
      out.words = Array.from(new Set(cur.words.concat(inc.words)));
      // v5（アプリ v84）：古い バックアップ には ない ので、そのとき は 今 の まま
      out.fav = Array.from(new Set(cur.fav.concat(inc.fav)));
      out.rest = Array.from(new Set(cur.rest.concat(inc.rest)));
      out.srs = Object.assign({}, inc.srs, cur.srs);
      Object.keys(inc.srs).forEach(k => { const a = cur.srs[k], b = inc.srs[k]; if (a && b.due > a.due) out.srs[k] = b; });
      out.notes = Object.assign({}, inc.notes, cur.notes);
      out.custom = normCustom(cur.custom.concat(inc.custom));
      out.course = Object.assign({}, cur.course);   // 📚 コース：★ の 多い ほう
      Object.keys(inc.course).forEach(k => { const x = out.course[k], y = inc.course[k]; if (!x || y.s > x.s) out.course[k] = y; });
      out.daily = Object.assign({}, inc.daily);
      Object.keys(cur.daily).forEach(k => {
        const a = cur.daily[k], b = out.daily[k];
        if (!b) { out.daily[k] = a; return; }
        ['lunch', 'night', 'pat'].forEach(sl => { if (!b[sl] || (a[sl] && a[sl].s && !b[sl].s)) b[sl] = a[sl]; });
      });
    }
    if (RECOVERY_PENDING) throw new Error(t('err.recover'));
    // 💾 3つ（cj_rec・cj_pt・cj_data）を ぜんぶ 作って から、順番 に 書く（v134-p1。途中 で 失敗 したら 元 に もどす）
    const writes = [];
    // 🧠 新しい 学習 記録：形式 8 の ファイル だけ。形式 7 まで の ファイル では いま の cj_rec を 残す（置きかえ でも 消さない）
    if (Number(obj.version) >= 8 && obj.rec && typeof obj.rec === 'object' && window.CJ_REC) {
      const R = window.CJ_REC;
      const nr = mode === 'replace' ? R.normalize(obj.rec) : R.merge(R.load(), obj.rec);
      writes.push([KEY_REC, JSON.stringify(nr)]);
    }
    // 型 の 記録（v5 から）。v4 以前 の ファイル には ない ので、今 の 記録 を そのまま 残す
    if (obj.patterns && typeof obj.patterns === 'object') {
      if (mode === 'replace') writes.push([KEY_PT, JSON.stringify(obj.patterns || {})]);
      else {
        const cur = getPtRec();
        Object.keys(obj.patterns).forEach(k => {
          const a = cur[k], b = obj.patterns[k]; if (!b) return;
          if (!a) { cur[k] = b; return; }
          const later = (b.d || '') > (a.d || '');
          cur[k] = { ok: Math.max(a.ok || 0, b.ok || 0), mid: Math.max(a.mid || 0, b.mid || 0), ng: Math.max(a.ng || 0, b.ng || 0),
            said: Math.max(a.said || 0, b.said || 0), total: Math.max(a.total || 0, b.total || 0), l: later ? b.l : a.l, d: later ? b.d : a.d };
        });
        writes.push([KEY_PT, JSON.stringify(cur)]);
      }
    }
    writes.push([KEY_DATA, JSON.stringify(normalizeData(out))]);
    txWrite(writes);
    updateStreakBadge();
    return normalizeData(out);
  }
  // まとめて 書く。① 前 の 中身 と 目じるし（cj_import_tx）を 書く → ② 順番 に 書く → ③ 目じるし を 消す
  // ② の 途中 で 失敗 したら、書いた キー を 前 の 中身 に もどす。もどせ なかったら 目じるし を 残し、次 に 開いた とき に もどす
  function txWrite(writes) {
    let ls; try { ls = window.localStorage; } catch (e) { throw new Error(t('err.save')); }
    const prev = {}; writes.forEach(w => { prev[w[0]] = safeGet(w[0]); });
    try { ls.setItem(KEY_TX, JSON.stringify({ ts: Date.now(), prev })); }
    catch (e) { throw new Error(t('err.space')); }   // まだ 何も 変えて いない
    const done = [];
    try { writes.forEach(w => { ls.setItem(w[0], w[1]); done.push(w[0]); }); }
    catch (e) {
      let ok = true;
      done.reverse().forEach(k => { try { if (prev[k] == null) ls.removeItem(k); else ls.setItem(k, prev[k]); } catch (e2) { ok = false; } });
      if (ok) { try { ls.removeItem(KEY_TX); } catch (e3) {} throw new Error(t('err.rolled')); }
      RECOVERY_PENDING = true; if (window.CJ_REC) window.CJ_REC.blocked = true;
      throw new Error(t('err.recover'));
    }
    try { ls.removeItem(KEY_TX); } catch (e) {}
  }
  // 🛟 起動 の とき：目じるし が 残って いたら、読みこむ 前 の 中身 に もどす
  function recoverImport() {
    const raw = safeGet(KEY_TX); if (raw == null) return 'none';
    let tx; try { tx = JSON.parse(raw); } catch (e) { tx = null; }
    if (!tx || !tx.prev || typeof tx.prev !== 'object') { try { localStorage.removeItem(KEY_TX); } catch (e) {} return 'none'; }
    let ok = true;
    Object.keys(tx.prev).forEach(k => {
      if ([KEY_DATA, KEY_PT, KEY_REC].indexOf(k) < 0) return;
      try { if (tx.prev[k] == null) localStorage.removeItem(k); else localStorage.setItem(k, tx.prev[k]); } catch (e) { ok = false; }
    });
    if (ok) { try { localStorage.removeItem(KEY_TX); } catch (e) {} RECOVERY_PENDING = false; if (window.CJ_REC) window.CJ_REC.blocked = false; return 'restored'; }
    RECOVERY_PENDING = true; if (window.CJ_REC) window.CJ_REC.blocked = true;
    return 'failed';
  }
  // もどせ なかった とき：学習 を 止めて、もう一度 ためす か、読みこむ 前 の 中身 を ダウンロード して もらう
  function showRecovery() {
    if (document.getElementById('cjRecovery')) return;
    const box = document.createElement('div');
    box.id = 'cjRecovery'; box.setAttribute('role', 'alertdialog'); box.setAttribute('data-no-kj', '');
    box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:1rem;';
    box.innerHTML = '<div class="card" style="max-width:420px;background:var(--dk-panel, #1f2a24);"><h2 style="margin-top:0">' + esc(t('rc.title')) + '</h2><p>' + esc(t('rc.body')) + '</p>' +
      '<button type="button" class="btn" id="cjRcRetry">' + esc(t('rc.retry')) + '</button><div style="height:.6rem"></div>' +
      '<button type="button" class="btn" id="cjRcSave" style="background:var(--t-bg-555555, #555555)">' + esc(t('rc.save')) + '</button><p id="cjRcMsg" style="margin-bottom:0"></p></div>';
    document.body.appendChild(box);
    document.getElementById('cjRcRetry').addEventListener('click', () => {
      if (recoverImport() === 'restored') { box.remove(); toast(t('rc.done')); setTimeout(() => location.reload(), 600); }
      else document.getElementById('cjRcMsg').textContent = t('rc.still');
    });
    document.getElementById('cjRcSave').addEventListener('click', () => {
      const raw = safeGet(KEY_TX) || '{}';
      const blob = new Blob([raw], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'casual-japanese-before-import-' + dateKey().replace(/-/g, '') + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* ---------- オフライン対応（Service Worker） ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').then(r => r.update && r.update()).catch(() => {}); });
    // 新しいバージョンに切りかわったら、1回だけ読み直して最新の画面にする
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloaded) return; reloaded = true; location.reload(); });
  }

  /* かんり モード：録音・バックアップ など かんりしゃ が いじる ところ は、この端末で モード を ON にした ときだけ 出す。
     ホームの いちばん下の version を 5回 タップ で ON／OFF（端末ごと。バックアップ には ふくめない） */
  const KEY_DEV = 'cj_dev';
  const isDev = () => safeGet(KEY_DEV) === '1';
  function setDev(on) { try { if (on) localStorage.setItem(KEY_DEV, '1'); else localStorage.removeItem(KEY_DEV); } catch (e) {} applyDev(); }
  function applyDev() { document.querySelectorAll('[data-dev]').forEach(el => { el.style.display = isDev() ? '' : 'none'; }); }
  applyDev(); document.addEventListener('DOMContentLoaded', applyDev);
  /* 📊 訪問数（GoatCounter）v108：公開サイト（github.io）だけ。かんり モード が ON の 端末（ようちゃん）は 数えない。
     個人 を 特定 する 情報 は 送らない（クッキー なし）。統計：https://yochan-jp.goatcounter.com */
  const GC_CODE = 'yochan-jp';
  (function loadCounter() {
    try {
      if (isDev() || !/\.github\.io$/.test(location.hostname) || document.getElementById('gcScript')) return;
      const s = document.createElement('script');
      s.id = 'gcScript'; s.async = true; s.src = 'https://gc.zgo.at/count.js';
      s.setAttribute('data-goatcounter', 'https://' + GC_CODE + '.goatcounter.com/count');
      (document.head || document.documentElement).appendChild(s);
    } catch (e) {}
  })();
  /* 音読み・訓読み の札。detail = true で「食 しょく＝音 ・ 事 じ＝音」の内訳 も出す */
  function rtHtml(kj, detail) {
    const K = window.CJ_KANJI; if (!K || !K.readType) return '';
    const ty = K.readType(kj); if (!ty) return '';
    let h = '<span class="rt rt-' + ty + '">' + esc(t('rt.' + ty)) + '</span>';
    if (detail) {
      const parts = K.readParts(kj) || [];
      h += '<div class="rt-parts">' + parts.map(p => '<span class="ja">' + esc(p.k) + ' ' + esc(p.y) + '</span> <span class="rt rt-' + p.type + '">' + esc(t('rt.s.' + p.type)) + '</span>').join('　') + '</div>';
    }
    return h;
  }
  /* ---------- 📚 レベル（JLPT N5〜N3 ／ CEFR A1〜B1）v89 ----------
     設定 の「レベル」で えらぶ（prefs.stLevel）。'all' ＝ レベル なし（いままで どおり ぜんぶ）。
     えらんだ レベル が 中心（7わり）＋ 下 の レベル も すこし（3わり）。上 の レベル は 出さない */
  const LEVELS = [
    { id: 'n5', jlpt: 'N5', cefr: 'A1', en: 'Beginner', ja: 'はじめて' },
    { id: 'n4', jlpt: 'N4', cefr: 'A2', en: 'Elementary', ja: 'しょきゅう' },
    { id: 'n3', jlpt: 'N3', cefr: 'B1', en: 'Intermediate', ja: 'ちゅうきゅう' }
  ];
  const LV_N = { n5: 1, n4: 2, n3: 3, n2: 4, n1: 5 };
  // v126：ページ だけ の レベル（クイズ で レベル を かえても ホーム の レベル は かわらない）。lvScope('quizLv') で その ページ だけ べつ の 設定 を つかう
  let LV_SCOPE = null;
  const lvScope = key => { LV_SCOPE = key || null; };
  const lvKey = () => LV_SCOPE && getPrefs()[LV_SCOPE] != null ? LV_SCOPE : 'stLevel';
  const studyLevel = () => { const v = getPrefs()[lvKey()]; return LV_N[v] && LV_N[v] <= 3 ? v : 'all'; };
  const lvNum = lv => LV_N[lv] || 1;
  const levelName = lv => { const L = LEVELS.find(x => x.id === lv); return L ? L.jlpt + ' / ' + L.cefr : t('lv.all'); };
  // その レベル で 出して いい か（えらんだ レベル 以下）
  function inLevel(lv) { const cur = studyLevel(); return cur === 'all' || lvNum(lv) <= lvNum(cur); }
  // ならびかえ：えらんだ レベル（P）と 下 の レベル（L）を P P L P P L P P P L … の じゅん に まぜる（だいたい 7：3）
  function levelMix(list, lvOf) {
    const cur = studyLevel(); if (cur === 'all') return list;
    const P = [], L = [];
    const mix = getPrefs().lvMix === true;   // 下 の レベル を まぜる か（設定。v96 から ふだん は まぜない ＝ えらんだ レベル だけ）
    list.forEach(x => { const n = lvNum(lvOf(x)); if (n === lvNum(cur)) P.push(x); else if (n < lvNum(cur)) L.push(x); });
    const out = []; let i = 0;
    if (!mix) return P;
    while (P.length || L.length) { const takeL = (i % 10 === 2 || i % 10 === 5 || i % 10 === 9); out.push((takeL ? L.shift() : P.shift()) || (takeL ? P.shift() : L.shift())); i++; }
    return out.filter(Boolean);
  }
  const levelLine = () => '<div class="lv-line">📚 ' + esc(t('lv.now', { l: levelName(studyLevel()) })) + ' · <a href="settings.html#levelSel">' + esc(t('lv.change')) + '</a></div>';
  // 📚 レベル を その場 で えらぶ プルダウン（ホーム 用。v93）。えらぶ と 'cj:level' を 出す
  function levelPickHtml() {
    const cur = studyLevel();
    return '<div class="lv-pick"><span class="lv-pick-h">📚 ' + esc(t('set.level').replace(/^\S+\s/, '')) + '</span><select class="pick" data-lv-pick aria-label="' + esc(t('set.level')) + '">' +
      '<option value="all"' + (cur === 'all' ? ' selected' : '') + '>' + esc(t('lv.all')) + '</option>' +
      LEVELS.map(L => '<option value="' + L.id + '"' + (cur === L.id ? ' selected' : '') + '>' + L.jlpt + ' / ' + L.cefr + ' — ' + esc(tx({ l: L.en, lJa: L.ja }, 'l')) + '</option>').join('') + '</select></div>' +
      (cur === 'all' ? '' : '<label class="lv-mix"><input type="checkbox" data-lv-mix' + (getPrefs().lvMix === true ? ' checked' : '') + '> ' + esc(t('lv.mix')) + '</label>');
  }
  document.addEventListener('change', e => {
    const s = e.target.closest && e.target.closest('[data-lv-pick]'), m = e.target.closest && e.target.closest('[data-lv-mix]');
    if (s) setPref(LV_SCOPE || 'stLevel', s.value); else if (m) setPref('lvMix', m.checked); else return;
    document.dispatchEvent(new CustomEvent('cj:level'));
  });
  /* ---------- 📈 レベル の すすみぐあい と 🌱 はじめの一歩（v116） ----------
     すすみぐあい ＝ その レベル の カード（言えた こと が ある ＝ prac の ok）＋ その レベル の 単語（おぼえた）。データ は ふやさない */
  function levelProgress(lv) {
    const tc = (window.CJ_LEVEL_CARDS || []).filter(s => s.lv === lv).reduce((n, s) => n + s.cards.length, 0);
    const d = getData(), seen = new Set();
    Object.keys(d.prac).forEach(k => { if (k.indexOf('lv:' + lv + ':') === 0 && d.prac[k].ok > 0) seen.add(k.split(':').slice(0, 3).join(':')); });
    const W = window.CJ_WORDS ? window.CJ_WORDS.WORDS.filter(w => w.lv === lv) : [], ws = new Set(d.words), dw = W.filter(w => ws.has(w.id)).length;
    const total = tc + W.length, done = Math.min(seen.size, tc) + dw;
    return { done, total, pct: total ? done / total : 0, cards: [Math.min(seen.size, tc), tc], words: [dw, W.length] };
  }
  const NEXT_LV = { n5: 'n4', n4: 'n3' }, LVUP_AT = 0.8;
  const startDone = () => (Array.isArray(getPrefs().startDone) ? getPrefs().startDone : []).filter(n => [1, 2, 3, 4].includes(n));
  const startActive = () => !getPrefs().startSkip && startDone().length < 4;
  // 「つぎ の レベル へ すすむ？」の おすすめ（じぶん で きめる。自動 では 上げない）。🌱 が おわって レベル なし なら N5 を すすめる
  function levelUpHtml(force) {   // force：きろく ページ では「あとで」に した あと も 出す
    const cur = studyLevel(), no = force ? [] : Array.isArray(getPrefs().lvUpNo) ? getPrefs().lvUpNo : [];
    let to = null, msg = '';
    if (cur === 'all') { if (startDone().length >= 4 && !no.includes('start')) { to = 'n5'; msg = t('lvup.start'); } }
    else if (NEXT_LV[cur] && !no.includes(cur) && levelProgress(cur).pct >= LVUP_AT) { to = NEXT_LV[cur]; msg = t('lvup.msg', { a: levelName(cur), p: Math.round(levelProgress(cur).pct * 100) }); }
    if (!to) return '';
    return '<div class="card lvup-card"><div class="lvup-t">🎉 ' + esc(msg) + '</div>' +
      '<button class="btn" data-lvup="' + to + '">' + esc(t('lvup.go', { b: levelName(to) })) + '</button>' +
      (force ? '' : '<button class="tiny-btn" data-lvup-no="' + (cur === 'all' ? 'start' : cur) + '" style="display:block; margin:0.5rem auto 0;">' + esc(t('lvup.later')) + '</button>') + '</div>';
  }
  document.addEventListener('click', e => {
    const up = e.target.closest && e.target.closest('[data-lvup]'), no = e.target.closest && e.target.closest('[data-lvup-no]'), sk = e.target.closest && e.target.closest('[data-start-skip]');
    if (up) { setPref('stLevel', up.dataset.lvup); toast(t('lvup.done', { b: levelName(up.dataset.lvup) })); }
    else if (no) { const l = Array.isArray(getPrefs().lvUpNo) ? getPrefs().lvUpNo : []; setPref('lvUpNo', l.concat(no.dataset.lvupNo)); }
    else if (sk) setPref('startSkip', true);
    else return;
    document.dispatchEvent(new CustomEvent('cj:level'));
  });
  const levelKey = () => studyLevel() + (studyLevel() !== 'all' && getPrefs().lvMix === true ? '+' : '');   // 今日 の カード を 作りなおす か の めじるし
  // ならびかえ（かくさない）：えらんだ レベル → 下 の レベル（近い じゅん）→ 上 の レベル。おなじ レベル の 中 は もと の じゅん（v97）
  function levelFirst(list, lvOf) {
    const cur = studyLevel(); if (cur === 'all') return list.slice();
    const c = lvNum(cur), rank = x => { const n = lvNum(lvOf(x)); return n === c ? 0 : n < c ? c - n : 10 + n; };
    return list.map((x, i) => [x, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(a => a[0]);
  }
  const levelLineIf = () => studyLevel() === 'all' ? '' : levelLine();
  const levelBadge = lv => LV_N[lv] ? '<span class="lv-badge lv-' + lv + '">' + (LEVELS.find(x => x.id === lv) || { jlpt: lv.toUpperCase() }).jlpt + '</span>' : '';

  /* 🆕 おしらせ（news-data.js）。'cj_news_seen' ＝ さいご に 見た いちばん 新しい id（端末 ごと。バックアップ には 入れない）v99 */
  const KEY_NEWS = 'cj_news_seen';
  const newsSeen = () => safeGet(KEY_NEWS) || '';
  function markNewsSeen() { const N = window.CJ_NEWS || []; if (N.length) try { localStorage.setItem(KEY_NEWS, N[0].id); } catch (e) {} }
  const newsUnseen = () => { const N = window.CJ_NEWS || []; if (!N.length) return []; const k = N.findIndex(n => n.id === newsSeen()); return k < 0 ? N.slice(0, 3) : N.slice(0, k); };

  /* 🌼 マスコット「ふぅ」（v109）：英語 アプリ の ふぅ を、日本語 アプリ では 緑 の 花 の かたち に した もの。絵 は SVG（画像 ファイル なし）
     CJ.fuu(表情, 大きさpx)：normal（ふつう）/ happy（うれしい）/ cheer（おうえん）/ oops（おしい）/ sleepy（ねむい）
     CJ.cheer(kind, text)：下 から 帯＋紙吹雪＋ふぅ を 出して 自動 で 消す。kind ＝ ok / combo（3回 つづけて）/ done（おわり）/ oops（おしい）
     データ は 何も ふやさない（表示 だけ）。動き を へらす 設定 では アニメーション なし（common.css） */
  const FUU_G = '#2E9E5B', FUU_INK = '#233B2C';
  const FUU_BODY = (() => {
    let p = '';
    [-90, -18, 54, 126, 198].forEach(a => { const r = a * Math.PI / 180; p += '<circle cx="' + (60 + 36 * Math.cos(r)).toFixed(1) + '" cy="' + (60 + 36 * Math.sin(r)).toFixed(1) + '" r="20" fill="#CDEFD7" stroke="' + FUU_G + '" stroke-width="4"/>'; });
    return p + '<circle cx="60" cy="60" r="32" fill="#fff" stroke="' + FUU_G + '" stroke-width="4"/>' +
      '<ellipse cx="38" cy="68" rx="6" ry="3.5" fill="#FFB8AC"/><ellipse cx="82" cy="68" rx="6" ry="3.5" fill="#FFB8AC"/>';
  })();
  const FUU_HEART = '<path d="M101 8 C97 2 89 4 90 10 C91 15 101 20 101 20 C101 20 111 15 112 10 C113 4 105 2 101 8 Z" fill="#FF7A8A"/>';
  const FUU_FACE = {
    normal: '<circle cx="49" cy="56" r="4.5" fill="' + FUU_INK + '"/><circle cx="71" cy="56" r="4.5" fill="' + FUU_INK + '"/><path d="M55 66 Q60 71 65 66" fill="none" stroke="' + FUU_INK + '" stroke-width="3" stroke-linecap="round"/>' + FUU_HEART,
    happy: '<path d="M43 58 Q49 50 55 58" fill="none" stroke="' + FUU_INK + '" stroke-width="3.5" stroke-linecap="round"/><path d="M65 58 Q71 50 77 58" fill="none" stroke="' + FUU_INK + '" stroke-width="3.5" stroke-linecap="round"/><path d="M53 65 Q60 77 67 65 Z" fill="#E5607F" stroke="' + FUU_INK + '" stroke-width="3" stroke-linejoin="round"/>' + FUU_HEART,
    cheer: '<circle cx="49" cy="55" r="5.5" fill="' + FUU_INK + '"/><circle cx="71" cy="55" r="5.5" fill="' + FUU_INK + '"/><circle cx="51" cy="53" r="1.8" fill="#fff"/><circle cx="73" cy="53" r="1.8" fill="#fff"/><path d="M54 65 Q60 73 66 65" fill="none" stroke="' + FUU_INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M104 2 L106 8 L112 10 L106 12 L104 18 L102 12 L96 10 L102 8 Z" fill="#FFC94A"/><path d="M14 4 L15.5 8.5 L20 10 L15.5 11.5 L14 16 L12.5 11.5 L8 10 L12.5 8.5 Z" fill="#FFC94A"/>',
    oops: '<circle cx="49" cy="57" r="4.5" fill="' + FUU_INK + '"/><circle cx="71" cy="57" r="4.5" fill="' + FUU_INK + '"/><path d="M42 50 L54 46 M78 50 L66 46" stroke="' + FUU_INK + '" stroke-width="3" stroke-linecap="round"/><path d="M55 70 Q60 65 65 70" fill="none" stroke="' + FUU_INK + '" stroke-width="3" stroke-linecap="round"/><path d="M104 60 Q108 68 104 72 Q100 68 104 60 Z" fill="#8EC5FF"/>',
    sleepy: '<path d="M43 57 L55 57 M65 57 L77 57" stroke="' + FUU_INK + '" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="60" cy="68" rx="3.5" ry="2.8" fill="' + FUU_INK + '"/><text x="96" y="22" font-size="16" font-weight="700" fill="#7FA38C" font-family="sans-serif">z</text><text x="106" y="11" font-size="12" font-weight="700" fill="#7FA38C" font-family="sans-serif">z</text>'
  };
  function fuu(expr, size) {
    const sz = size || 64;
    return '<svg class="fuu" viewBox="0 0 120 120" width="' + sz + '" height="' + sz + '" aria-hidden="true">' + FUU_BODY + (FUU_FACE[expr] || FUU_FACE.normal) + '</svg>';
  }
  let cheerTimer = 0;
  function cheer(kind, text) {
    try {
      kind = kind || 'ok';
      const cls = kind === 'read' ? 'ok' : kind === 'quiz' ? 'done' : kind;   // read・quiz は セリフ だけ ちがう
      const pick = k => { const a = String(t(k)).split('|'); return a[Math.floor(Math.random() * a.length)]; };
      const w = text || pick('fu.' + kind);
      let el = document.getElementById('fuuCheer');
      if (!el) { el = document.createElement('div'); el.id = 'fuuCheer'; el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
      const COL = ['#FFC94A', '#FF7A8A', '#2E9E5B', '#8EC5FF', '#B9E5C6'];
      const n = cls === 'oops' ? 0 : cls === 'ok' ? 6 : 14;
      let conf = '';
      for (let i = 0; i < n; i++) conf += '<i style="left:' + (8 + Math.random() * 84).toFixed(0) + '%;background:' + COL[i % COL.length] + ';animation-delay:' + (Math.random() * 0.2).toFixed(2) + 's"></i>';
      const face = cls === 'ok' ? 'happy' : cls === 'oops' ? 'oops' : 'cheer';
      el.className = 'fuu-cheer ' + cls;
      el.innerHTML = '<div class="fc-conf" aria-hidden="true">' + conf + '</div><div class="fc-bar">' + fuu(face, cls === 'ok' || cls === 'oops' ? 46 : 56) + '<b>' + esc(w) + '</b></div>';
      void el.offsetWidth; el.classList.add('show');
      clearTimeout(cheerTimer);
      cheerTimer = setTimeout(() => el.classList.remove('show'), cls === 'ok' || cls === 'oops' ? 1100 : 1800);
    } catch (e) {}
  }

  /* ---------- 🗺 きょう の みちのり（v110）：ひる → よる → ゴール を 点線 の 道 で つなぐ ----------
     nodes = [{ icon, label, sub, state: 'done' | 'next' | 'todo', href, aria }]。左右 ジグザグ、つぎ は 大きい ピンク＋「はじめる」 */
  function roadPath(nodes) {
    const ROW = 92, H = nodes.length * ROW, xs = nodes.map((n, i) => (i % 2 ? 66 : 34)), ys = nodes.map((n, i) => i * ROW + ROW / 2);
    let d = '';
    xs.forEach((x, i) => { if (!i) d += 'M' + x + ' ' + ys[i]; else { const my = (ys[i - 1] + ys[i]) / 2; d += ' C' + xs[i - 1] + ' ' + my + ' ' + x + ' ' + my + ' ' + x + ' ' + ys[i]; } });
    const check = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    return '<div class="mc-path" style="height:' + H + 'px"><svg class="mc-road" viewBox="0 0 100 ' + H + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '" vector-effect="non-scaling-stroke"/></svg>' +
      nodes.map((n, i) => {
        const st = n.state || 'todo', left = xs[i] < 50;
        const label = '<span class="mc-label"><b>' + esc(n.label) + '</b>' + (st === 'done' ? '<span class="mc-sub">' + esc(n.sub || t('path.done')) + '</span>' : (n.sub ? '<span class="mc-t">' + esc(n.sub) + '</span>' : '') + (st === 'next' ? '<span class="mc-go">' + esc(t('path.go')) + '</span>' : '')) + '</span>';
        return '<a href="' + esc(n.href || '#') + '" class="mc-node ' + st + (left ? ' l' : ' r') + '" style="left:' + xs[i] + '%;top:' + ys[i] + 'px" aria-label="' + esc(n.aria || n.label) + '">' +
          '<span class="mc-dot">' + (st === 'done' ? check : '<span class="mc-em">' + (n.icon || '•') + '</span>') + '</span>' + label + '</a>';
      }).join('') + '</div>';
  }
  // ひる・よる の ようす から みちのり の ノード を つくる（ホーム と きょう の れんしゅう で 共通）
  function dayPathNodes(day, isToday, hrefOf) {
    const lv = day.lunch, nv = day.night, pv = day.pat;
    const ld = !!(lv && lv.s), nd = !!((nv && nv.s) || (pv && pv.s));
    const ns = nv && nv.s ? nv.s : pv && pv.s ? pv.s : null;
    const split = s => { const m = /^(\p{Extended_Pictographic}\uFE0F?)\s*(.*)$/u.exec(s); return m ? [m[1], m[2]] : ['', s]; };
    const L = split(t('slot.lunch')), N = split(t('slot.night'));
    const order = [ld, nd], next = isToday ? order.indexOf(false) : -1;
    const st = i => order[i] ? 'done' : i === next ? 'next' : 'todo';
    return [
      { icon: L[0], label: L[1], sub: ld ? t('path.doneN', { s: lv.s[0], t: lv.s[1] }) : t('path.lunchSub'), state: st(0), href: hrefOf('lunch') },
      { icon: N[0], label: N[1], sub: nd ? t('path.doneN', { s: ns[0], t: ns[1] }) : t('path.nightSub'), state: st(1), href: hrefOf('night') },
      { icon: '🏁', label: t('path.goal'), sub: ld && nd ? t('path.goalDone') : t('path.goalSub'), state: ld && nd ? 'done' : 'todo', href: hrefOf('goal') }
    ];
  }

  /* ---------- 🌼 言えた／おしい の シート（v110）：⭕❌ の あと、下 から ふぅ を 大きく 出して「つぎ の カード へ」で すすむ ----------
     opts: { ok, combo, say(❌ の とき に 出す 答え), sub2(ローマ字 など), left, last, onNext } */
  let sheetOpen = null;
  function resultSheet(opts) {
    closeSheet(false);
    const ok = !!opts.ok, combo = opts.combo || 0, big = ok && combo >= 3 && combo % 3 === 0;
    const kind = !ok ? 'oops' : big ? 'combo' : 'ok';
    const pick = k => { const a = String(t(k)).split('|'); return a[Math.floor(Math.random() * a.length)]; };
    const title = big ? t('fs.streakT', { n: combo }) : pick(ok ? 'fu.ok' : 'fu.oops');
    const sub = !ok ? t('fs.again') : (big ? t('fs.keep') : combo >= 2 ? t('fs.streak', { n: combo }) : t('fs.good')) + (opts.left ? ' · ' + t('fs.left', { n: opts.left }) : '');
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COL = ['#FFC94A', '#FF7A8A', '#2E9E5B', '#8EC5FF', '#e0517a'];
    const n = !ok ? 0 : big ? 42 : 24;
    let conf = '';
    for (let i = 0; i < n; i++) conf += '<i style="left:' + Math.round(Math.random() * 96) + '%;top:' + (reduce ? Math.round(4 + Math.random() * 46) + '%' : '-24px') + ';background:' + COL[i % COL.length] +
      ';animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's;animation-duration:' + (1.3 + Math.random() * 0.9).toFixed(2) + 's;--r:' + Math.round(180 + Math.random() * 540) + 'deg;--x:' + Math.round(-60 + Math.random() * 120) + 'px;' + (i % 3 === 0 ? 'border-radius:50%;width:9px;height:9px;' : '') + '"></i>';
    const w = document.createElement('div');
    w.id = 'fuuSheet'; w.className = 'fuu-sheet ' + kind;
    w.innerHTML = (n ? '<div class="fs-conf" aria-hidden="true">' + conf + '</div>' : '') + '<div class="fs-back"></div>' +
      '<div class="fs-panel" role="dialog" aria-live="assertive" aria-label="' + esc(title) + '"><div class="fs-in">' +
      '<div class="fs-row">' + fuu(ok ? (big ? 'cheer' : 'happy') : 'oops', 78) + '<div class="fs-txt"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div></div>' +
      (!ok && opts.say ? '<div class="fs-ans"><span><span class="ja">' + esc(opts.say) + '</span>' + (opts.sub2 ? '<small class="romaji">' + esc(opts.sub2) + '</small>' : '') + '</span><button type="button" class="fs-say" aria-label="' + esc(t('fs.listen')) + '">🔊</button></div>' : '') +
      (opts.more && opts.more.length ? '<button type="button" class="fs-more">🔍 ' + esc(t('ex.btn')) + '</button>' : '') +
      '<button type="button" class="fs-next">' + esc(t(opts.last ? 'fs.result' : 'fs.next')) + '</button></div></div>';
    document.body.appendChild(w);
    const next = () => { if (sheetOpen !== w) return; closeSheet(true); opts.onNext && opts.onNext(); };
    w.querySelector('.fs-next').onclick = next;
    const sb = w.querySelector('.fs-say'); if (sb) sb.onclick = () => speak(opts.say);
    const mb = w.querySelector('.fs-more'); if (mb) mb.onclick = () => explain(opts.more, opts.moreTitle);
    w.onkeydown = e => { if (e.key === 'Escape') next(); };
    sheetOpen = w;
    void w.offsetWidth; w.classList.add('show');
    // v124：シート で 答え の 情報 が かくれない ように、下 に 余白 を 足して、答え の カード を シート の 上 まで スクロール
    const ph = w.querySelector('.fs-panel').offsetHeight;
    document.body.style.paddingBottom = (ph + 16) + 'px';
    const an = opts.anchor || Array.from(document.querySelectorAll('.co-after, .co-kjinfo, [data-acard], .ex-row')).filter(el => el.offsetParent && !el.closest('#fuuSheet')).pop();
    if (an) {
      const r = an.getBoundingClientRect(), room = innerHeight - ph - 12;
      const by = r.height > room - 70 ? r.top - 70 : r.bottom - room;
      if (by > 0) window.scrollBy({ top: by, behavior: reduce ? 'auto' : 'smooth' });
    }
    setTimeout(() => { const b = w.querySelector('.fs-next'); if (b && sheetOpen === w) b.focus({ preventScroll: true }); }, 60);
    if (reduce && n) setTimeout(() => { const c = w.querySelector('.fs-conf'); if (c) c.remove(); }, 1400);
  }
  /* 🔍 くわしく の 画面（v122。Duolingo の「Explain My Answer」の ように）：
     上 に ← と タイトル、その 下 に よこ ならび の タブ（🎨 ニュアンス・🔄 言いかえ・📖 文法・🗣️ 発音・🔁 型）、まん中 に なかみ、下 に「つづける」 */
  function explain(secs, title) {
    if (!secs || !secs.length) return;
    const old = document.getElementById('exView'); if (old) old.remove();
    const w = document.createElement('div');
    w.id = 'exView'; w.className = 'ex-view'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    let cur = 0;
    const draw = () => {
      w.innerHTML = '<div class="ex-in"><div class="ex-head"><button type="button" class="ex-back" aria-label="' + esc(t('ex.close')) + '">←</button><b>🔍 ' + esc(title || t('ex.title')) + '</b></div>' +
        // v123：タブ は 絵文字 ＋ 小さい 名前 を 同じ 幅 で ならべる（よこ に スクロール しなくて いい）。左右 に スワイプ でも きりかわる
        '<div class="ex-chips" role="tablist" style="--n:' + secs.length + '">' + secs.map((s, i) => { const m = /^(\S+)\s+(.*)$/.exec(s.head) || [0, '🔍', s.head];
          return '<button type="button" role="tab" class="ex-chip' + (i === cur ? ' on' : '') + '" data-ex="' + i + '" aria-selected="' + (i === cur) + '" aria-label="' + esc(m[2]) + '"><span class="ex-ic">' + m[1] + '</span><small>' + esc(m[2]) + '</small></button>'; }).join('') + '</div>' +
        '<div class="ex-card mo-' + secs[cur].id + '">' + secs[cur].body + '</div>' +
        '<button type="button" class="btn ex-done">' + esc(t('ex.close')) + '</button></div>';
      w.querySelectorAll('[data-ex]').forEach(b => { b.onclick = () => { cur = +b.dataset.ex; draw(); }; });
      w.querySelector('.ex-back').onclick = close; w.querySelector('.ex-done').onclick = close;
      if (window.CJ && CJ.wordTap) CJ.wordTap(w);
      const card = w.querySelector('.ex-card'); let x0 = null;
      card.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      card.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 60) { const n = Math.max(0, Math.min(secs.length - 1, cur + (dx < 0 ? 1 : -1))); if (n !== cur) { cur = n; draw(); } } });
    };
    const close = () => { w.classList.remove('show'); setTimeout(() => w.remove(), 180); };
    w.onkeydown = e => { if (e.key === 'Escape') close(); };
    draw(); document.body.appendChild(w); void w.offsetWidth; w.classList.add('show');
    setTimeout(() => { const b = w.querySelector('.ex-chip.on'); if (b) b.focus({ preventScroll: true }); }, 60);
  }
  function closeSheet(anim) {
    const w = sheetOpen || document.getElementById('fuuSheet'); sheetOpen = null; if (!w) return;
    w.classList.remove('show'); if (anim) setTimeout(() => w.remove(), 200); else w.remove();
    document.body.style.paddingBottom = '';
  }
  // 問題 の あいだ の 上 の 段：✕ ＋ すすみぐあい ＋ 3/10
  function drillTop(i, n, quitAttr) {
    const pct = n ? Math.round(i / n * 100) : 0;
    return '<div class="dr-top"><button type="button" class="dr-x" ' + quitAttr + ' aria-label="' + esc(t('pr.quit').replace(/^✕\s*/, '')) + '">✕</button>' +
      '<div class="dr-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + i + '"><i style="width:' + pct + '%"></i></div>' +
      '<span class="dr-count">' + (i + 1) + '/' + n + '</span></div>';
  }
  function drillFocus(on) { document.body.classList.toggle('drill-focus', !!on); if (!on) closeSheet(false); }

  /* 姉妹アプリ共通の立体アイコン ＋ 日本語学習専用12種。
     教材や正誤、進捗の星、ふぅ、各ボタンの動作には触れない。
     画像の読込が成功したときだけ絵文字を隠す。 */
  const UI_SHEETS = {
    core: ['pattern','instant','listen','grammar','preposition','stats','trophy','fire'],
    extra: ['settings','mic','write','review','roadmap','cards','search','goal','calendar','diary','message','conversation','translate','roleplay','timer','star'],
    tools: ['books','add','palette','puzzle','shuffle','rescue','chunk','simplify','question','article','japanese','checklist','thought','speaker','play','pin'],
    japanese: ['culture','kanji','kana','particles','manners','holidays','events','japan-map','vocabulary','register','guide','caution']
  };
  const UI_KIND = Object.create(null);
  Object.entries(UI_SHEETS).forEach(([sheet, names]) => names.forEach(name => { UI_KIND[name] = sheet; }));
  const UI_EMOJI = {
    '📚':'books','📖':'grammar','📘':'books','🎧':'listen','👂':'listen','🗣':'mic','🎙':'mic','🎤':'mic','📝':'vocabulary',
    '✍':'kanji','🈶':'kanji','🔤':'kana','🔡':'kana','🧷':'particles','🧩':'puzzle','✏':'write','🧱':'chunk',
    '💬':'conversation','🗨':'conversation','👥':'conversation','🔄':'register','🔁':'pattern','🔀':'shuffle',
    '🎯':'goal','❓':'question','❔':'question','🎨':'palette','🔥':'fire','⭐':'star','🌟':'star','📊':'stats','📈':'stats','🏆':'trophy',
    '🗺':'roadmap','🗾':'japan-map','🏠':'roadmap','⚙':'settings','🍵':'culture','🙇':'manners','🎌':'holidays',
    '🎉':'events','💡':'guide','⚠':'caution','🌐':'translate','🃏':'cards','📜':'article','📅':'calendar','🗓':'calendar',
    '🔍':'search','🔎':'search','✉':'message','💾':'diary','▶':'play','🔊':'speaker','🔉':'speaker','⚡':'instant','🆕':'article',
    '➕':'add','⏱':'timer','⏰':'timer'
  };
  const UI_KEYS = Object.keys(UI_EMOJI).sort((a,b) => b.length-a.length);
  const UI_PAGES = {
    'index.html':'roadmap','course.html':'books','speak.html':'mic','practice.html':'fire','cards.html':'cards',
    'switch.html':'register','pattern.html':'pattern','read.html':'article','listen.html':'listen','words.html':'vocabulary',
    'kanji.html':'kanji','mywords.html':'conversation','grammar.html':'grammar','endings.html':'register','guide.html':'guide',
    'basics.html':'chunk','manners.html':'manners','holidays.html':'holidays','events.html':'events','map.html':'japan-map',
    'strong.html':'caution','settings.html':'settings','stats.html':'trophy','news.html':'article','help.html':'books','ask.html':'message','record.html':'mic'
  };
  const UI_QUIZ = {who:'conversation',lvmean:'books',fill:'write',nuance:'palette',endings:'register',particles:'particles',sounds:'listen',kanji:'kanji',onkun:'kana',words:'vocabulary',mistakes:'goal'};
  const UI_TABS = {course:'books',speak:'mic',listen:'listen',gram:'grammar',free:'goal',cult:'culture'};
  const UI_I18N = {'gr.title':'grammar','wd.title':'vocabulary','gd.title':'guide','end.title':'register','set.title':'settings','sa.stats':'stats','sa.ach':'trophy','sa.can':'goal','map.title':'japan-map','bk.title':'diary'};
  const UI_SELECT = [
    '.hub-tab>span','.hub-tic','.hub-title','.hub-sub','.hub-btn','.hub-btn2',
    '.drawer-panel .di','.drawer-link>[data-i18n]','#streakBadge','#langBtn',
    '.sa-tabs button','.sa-medal>span','.sa-bar-h>span','.sk-day i','.can-score',
    'main h2[data-i18n]','#topBox h2','#stTop h2','.st-head h1','#saLevel h2','#modeTitle',
    '.ex-ic','.ex-head>b','.st-ic','.co-ins-ic','.co-play','.co-mplay',
    'button[data-say]','button[data-wsay]','button[data-ssay]','button[data-a="play"]',
    '.mn-tabs button>span','.home-news1 a>span'
  ].join(',');
  function uiLinkIcon(link) {
    if (!link) return null;
    const href = link.getAttribute('href') || '';
    const page = href.split(/[?#]/)[0];
    if (page === 'quiz.html') return UI_QUIZ[new URLSearchParams(href.split('?')[1] || '').get('mode')] || 'question';
    return UI_PAGES[page] || null;
  }
  function decorateUiIcon(el) {
    if (!el.matches(UI_SELECT) || el.closest('.cj-symbol,.fuu,.wt-pop,[contenteditable]')) return;
    const first = Array.from(el.childNodes).find(n => n.nodeType === 1 || (n.nodeType === 3 && n.data.trim()));
    if (!first || first.nodeType !== 3) return;
    const raw = first.data, s = raw.trimStart();
    let prefix = UI_KEYS.find(k => s.startsWith(k) && (!s.slice(k.length).replace(/^\uFE0F/, '') || /^\s/.test(s.slice(k.length).replace(/^\uFE0F/, ''))));
    if (!prefix) return;
    let name = UI_EMOJI[prefix];
    if (s[prefix.length] === '\uFE0F') prefix += '\uFE0F';
    if (el.matches('.hub-tic,.drawer-panel .di,.drawer-link>[data-i18n]')) {
      name = uiLinkIcon(el.closest('a[href]')) || name;
    }
    if (el.matches('.hub-tab>span')) name = UI_TABS[el.parentElement.dataset.tab] || (el.parentElement.matches('.hub-gear') ? 'settings' : name);
    if (el.matches('.hub-title')) name = UI_TABS[el.closest('[data-pane]')?.dataset.pane] || name;
    if (el.matches('.mn-tabs button>span')) {
      const key = el.parentElement.dataset.tab;
      // カテゴリごとの絵文字は意味を保つ。専用素材のある分類だけを差し替える。
      const cat = {manners:'manners',traditions:'culture',economy:'stats'};
      if (!cat[key]) return;
      name = cat[key];
    }
    if (el.matches('#topBox h2') && location.pathname.endsWith('/manners.html')) name = 'culture';
    if (el.dataset.i18n && UI_I18N[el.dataset.i18n]) name = UI_I18N[el.dataset.i18n];
    if (el.matches('#modeTitle') && UI_QUIZ[new URLSearchParams(location.search).get('mode')]) name = UI_QUIZ[new URLSearchParams(location.search).get('mode')];
    if (!UI_KIND[name]) return;
    const icon = document.createElement('span');
    icon.className = 'cj-symbol cj-symbol-' + name;
    icon.dataset.sheet = UI_KIND[name];
    icon.setAttribute('data-no-kj','');
    const fallback = document.createElement('span');
    fallback.className = 'cj-symbol-fallback';
    fallback.textContent = prefix;
    icon.appendChild(fallback);
    // 元のラベルと絵文字をテキストとして残すので、読み上げとイベント処理を保てる。
    // 既存の日本語翻訳の付け直しにも対応する。
    const leading = raw.length - s.length, tail = s.slice(prefix.length), after = first.nextSibling;
    first.data = raw.slice(0, leading);
    el.insertBefore(icon, after);
    if (tail) el.insertBefore(document.createTextNode(tail), after);
    if (!first.data) first.remove();
  }
  function initUiIcons() {
    Object.keys(UI_SHEETS).forEach(sheet => {
      const img = new Image();
      img.onload = () => document.documentElement.classList.add('cj-icons-' + sheet);
      img.src = 'ui-icons-' + sheet + '.webp';
    });
    function scan(root) {
      if (!root || root.nodeType !== 1 || root.closest('.cj-symbol')) return;
      decorateUiIcon(root);
      root.querySelectorAll(UI_SELECT).forEach(decorateUiIcon);
    }
    scan(document.body);
    if (!window.MutationObserver) return;
    const observer = new MutationObserver(records => {
      const roots = new Set();
      records.forEach(r => {
        const el = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        if (el?.matches(UI_SELECT)) roots.add(el);
        r.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.closest('.cj-symbol')) roots.add(n); });
      });
      roots.forEach(scan);
    });
    observer.observe(document.body, {childList:true,subtree:true,characterData:true});
  }

  // 学習の選択欄：元の select と change 処理は残し、表示だけアプリ内の選択 UI にする。
  function initStudyPickers() {
    if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
    const page = location.pathname.split('/').pop();
    const pageFields = {
      'cards.html': {filterSel:'pick.category'}, 'read.html': {pSel:'pick.conversation'},
      'words.html': {catSel:'pick.category'}, 'kanji.html': {catSel:'pick.kanji'},
      'quiz.html': {modeSel:'q.type'}, 'practice.html': {frG:'pr.genre',frF:'pr.filter',frN:'pr.count'},
      'endings.html': {jumpSel:'end.jump'}, 'ask.html': {typeSel:'ask.type'},
      'record.html': {groupSel:'pick.category'}, 'stats.html': {}
    };
    const fields = pageFields[page]; if (!fields) return;
    const dialog = document.createElement('dialog');
    dialog.className = 'pref-picker study-picker';
    dialog.setAttribute('aria-labelledby','studyPickerTitle'); dialog.setAttribute('data-no-kj','');
    dialog.innerHTML = '<div class="pref-picker-inner"><div class="pref-picker-head"><button type="button" class="pref-picker-back" aria-label="'+esc(t('prefs.back'))+'">←</button><h2 id="studyPickerTitle"></h2></div><div class="pref-picker-body"><input class="pref-search" type="search" hidden autocomplete="off"><div class="pref-options"></div></div></div>';
    document.body.appendChild(dialog);
    const back = dialog.querySelector('.pref-picker-back'), title = dialog.querySelector('h2');
    const search = dialog.querySelector('input'), list = dialog.querySelector('.pref-options');
    const buttons = new WeakMap();
    let active = null, trigger = null;
    function label(sel) { return t(sel.hasAttribute('data-lv-pick') ? 'set.level' : fields[sel.id]); }
    function refresh(sel) {
      const b = buttons.get(sel); if (!b || !sel.isConnected) return;
      const text = sel.selectedOptions[0]?.textContent || label(sel);
      const copy = b.querySelector('.pref-copy');
      if (copy.dataset.label !== text) { copy.dataset.label = text; copy.textContent = text; }
      b.disabled = sel.disabled || !sel.options.length;
      b.setAttribute('aria-label',label(sel)+': '+text);
    }
    function draw() {
      if (!active || !active.isConnected) return;
      const q = search.value.trim().toLocaleLowerCase();
      const selectedIndex = active.selectedIndex;
      const options = Array.from(active.options).map((o,i)=>({o,i})).filter(({o}) => {
        const value = o.textContent.toLocaleLowerCase();
        return !q || [value,value.replace(UI_YOMI,'$1'),value.replace(UI_YOMI,'$2')].some(v=>v.includes(q));
      });
      list.innerHTML = options.length ? options.map(({o,i}) => {
        const selected=i===selectedIndex;
        return '<button type="button" class="pref-option'+(selected?' selected':'')+'" data-choice="'+i+'" aria-pressed="'+selected+'" '+(o.disabled?'disabled':'')+'><span class="pref-copy"><span class="pref-label">'+esc(o.textContent)+'</span></span><span class="pref-check" aria-hidden="true">'+(selected?'✓':'')+'</span></button>';
      }).join('') : '<p class="pref-empty">'+esc(t('pick.none'))+'</p>';
    }
    function open(sel, b) {
      if (dialog.open || !sel.options.length || sel.disabled) return;
      active=sel; trigger=b;
      title.textContent=label(sel); back.setAttribute('aria-label',t('prefs.back'));
      search.value=''; search.placeholder=lang()==='ja'&&jaLevel()==='ruby'?'けんさく':t('pick.search'); search.setAttribute('aria-label',t('pick.search')); search.hidden=sel.options.length<=10;
      dialog.classList.toggle('pref-page',sel.options.length>5);
      draw(); dialog.showModal(); document.body.classList.add('pref-modal-open');
      back.focus({preventScroll:true});
      const chosen=list.querySelector('.selected'); if(chosen && !search.hidden) chosen.scrollIntoView({block:'nearest'});
    }
    function close() {
      if (dialog.open) dialog.close();
      document.body.classList.remove('pref-modal-open');
      if(trigger?.isConnected) trigger.focus({preventScroll:true});
      trigger=null;active=null;
    }
    back.addEventListener('click',close);
    dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
    dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
    search.addEventListener('input',draw);
    list.addEventListener('click',e=>{
      const b=e.target.closest('[data-choice]');if(!b || !active) return;
      const sel=active,i=Number(b.dataset.choice),o=sel.options[i];
      if(!o||o.disabled)return;
      const changed=i!==sel.selectedIndex;
      close();
      if(changed){sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));}
      refresh(sel);
    });
    function enhance(sel) {
      if(!sel || sel.multiple || !sel.matches('select.pick'))return;
      if(!buttons.has(sel)){
        const b=document.createElement('button');
        b.type='button';b.className='pick study-pick-trigger';b.setAttribute('aria-haspopup','dialog');b.setAttribute('data-no-kj','');
        b.innerHTML='<span class="pref-copy"></span><span class="pref-chevron" aria-hidden="true"></span>';
        b.style.cssText=sel.style.cssText;
        b.addEventListener('click',e=>{e.preventDefault();open(sel,b);});
        sel.insertAdjacentElement('afterend',b);
        buttons.set(sel,b);sel.classList.add('study-native-pick');
        sel.addEventListener('change',()=>queueMicrotask(()=>refresh(sel)));
      }
      refresh(sel);
    }
    function sync() {
      Object.keys(fields).forEach(id=>enhance(document.getElementById(id)));
      document.querySelectorAll('select.pick[data-lv-pick]').forEach(enhance);
    }
    // 各ページの render が option を作り直したり select を入れ替えたりしても追従する。
    let queued=false;
    const observer=new MutationObserver(records=>{
      if(!records.some(r=>r.target instanceof Element && !r.target.closest('.study-picker,.study-pick-trigger') && (r.target.closest('select.pick') || Array.from(r.addedNodes).some(n=>n.nodeType===1 && (n.matches('select.pick')||n.querySelector('select.pick')))))) return;
      if(!queued){queued=true;queueMicrotask(()=>{queued=false;sync();if(active){if(active.isConnected)draw();else close();}});}
    });
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','selected']});
    document.addEventListener('cj:lang',()=>queueMicrotask(sync));
    document.addEventListener('cj:kanji',()=>queueMicrotask(sync));
    sync();
  }

  window.CJ = {
    speakKj,
    fuu, cheer, roadPath, dayPathNodes, resultSheet, closeSheet, drillTop, drillFocus,
    newsSeen, markNewsSeen, newsUnseen, jaMarkup, tapText,
    jaLevel, rubyL, levelSegHtml,
    LEVELS, studyLevel, lvScope, lvNum, levelName, inLevel, levelMix, levelBadge, levelLine, levelLineIf, levelFirst, levelPickHtml, levelKey,
    focusOf, setFocus, focusChips, FOCUS_ICON,
    jaText, jaStyle, dailyN, quizN,
    getPtRec, recordPattern, isWeakPattern,
    rtHtml,
    isDev, setDev, applyDev, ttsSpeak,
    esc, dateKey, shuffle, getData, saveData, isLearned, toggleLearned, isKanjiLearned, toggleKanji, recordQuiz, recordRead, markStudied,
    calcStreak, streakInfo, restUsedThisWeek, weekKey, updateStreakBadge, getPrefs, setPref, applyPrefs, drillSecs, lang, t, tx, applyI18n, setLang, recordPrac, saveDailySlot,
    nuanceOf, nuanceHtml, slangHtml, politeHtml, dueKeys, isFav, isResting, toggleFav, toggleRest, noteOfKey, setNote, addCustomCards, SRS_DAYS, navCatsHtml, navOneOpen, speak, stopSpeak, autoSpeak, voiceId, voiceUrl, hasVoice, saveLocalVoice, deleteLocalVoice, localVoiceRecords, siteVoiceIds, voicesReady, markVoiceButtons, VOICE_DIR, hasJaVoice, jaVoices, jaVoice, utterText, speechText, recognitionSupported, listen, abortListen, stopListen, sentRuby, normJa, scoreJa, PASS_SCORE, recSupported, startRec, stopRec, isRecording, playUrl,
    jaTapHtml, jaTapMarkup, wordTap, wtLookup, deinflect, toRomaji, wtClose,
    courseRec, courseSave, explain, sayBtns, answerCard, levelProgress, levelUpHtml, startDone, startActive, regTop, regState, regForm, nextReg, nextFlip, regCls, toast, downloadBackup, importBackup, pushView, popView, inView, onBack, setLeaveGuard, goBack, goHome, headerProgress, isHome: () => IS_HOME, buildBackup, recoverImport, isRecovering: () => RECOVERY_PENDING, ruby, reading, plain, showKanji, jaHtml, syncKanjiToggles, extLinks, askLink, flipHtml,
    addAsk, updateAsk, ASK_TYPES, togglePref, toggleWord, APP_VERSION
  };

  // common.js は各ページの <body> の最後で読むので、この時点でヘッダーなどはもうある。
  // ページ本体の <script> より前に言葉を入れておく（表示のちらつき防止）
  const REC_STATE = recoverImport();
  if (window.CJ_REC) window.CJ_REC.onNotice = kind => toast(t('rn.' + kind));
  if (IS_HOME) { addMenu(); addLangButton(); } else subHeader();   // v134-p4：アプリ名・🔥・☰ は ホーム だけ
  applyPrefs(); applyI18n(); applyDev(); updateStreakBadge(); syncKanjiToggles(); initUiIcons(); initStudyPickers(); uiRubyStart();
  if (REC_STATE === 'restored') setTimeout(() => toast(t('rc.auto')), 300);
  if (REC_STATE === 'failed') showRecovery();
})();
