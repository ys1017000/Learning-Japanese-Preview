// 🧠 rec.js（アプリ の 実際 の コード）の テスト。実行：node tests/rec.test.js
const path = require('path');
const { ok, done, fakeStorage, perms } = require('./_util');
const setLS = v => Object.defineProperty(globalThis, 'localStorage', { value: v, configurable: true, writable: true });
setLS(fakeStorage());
const R = require(path.join(__dirname, '..', 'rec.js'));
const D = (n) => R.addDays('2027-01-01', n);
let ts = 1;
const ans = (rec, dev, day, item, skill, res, flags) => R.apply(rec, dev, ts++, day, item, skill, res, flags || 0, 0);

console.log('■ 間隔 反復（§2-6）');
{
  const r = R.empty();
  let x = ans(r, 'aaaa1111', D(0), 'w000001', 'c:recall', 'ok');
  ok('はじめて の 正解 → b=0、期限 は 翌日', x.counted && x.item.b === 0 && x.item.due === D(1));
  x = ans(r, 'aaaa1111', D(0), 'w000001', 'c:recall', 'ng');
  ok('同じ 日 の 2回目 は 数えない（b・期限 そのまま）', !x.counted && r.items['w000001|c:recall'].b === 0 && (x.ev[5] & R.F.SAMEDAY));
  x = ans(r, 'aaaa1111', D(1), 'w000001', 'c:recall', 'ok');
  ok('期限 の 日 に 正解 → b=1、期限 ＋3日', x.counted && x.item.b === 1 && x.item.due === D(4));
  x = ans(r, 'aaaa1111', D(2), 'w000001', 'c:recall', 'ng');
  ok('期限 前 の 練習 は 数えない（旗 EARLY）', !x.counted && r.items['w000001|c:recall'].b === 1 && (x.ev[5] & R.F.EARLY));
  x = ans(r, 'aaaa1111', D(4), 'w000001', 'c:recall', 'ok', R.F.HINT);
  ok('ヒント あり の 正解 → b そのまま、期限 は 翌日', x.counted && x.item.b === 1 && x.item.due === D(5));
  x = ans(r, 'aaaa1111', D(5), 'w000001', 'c:recall', 'ng');
  ok('ng → b を 2つ 下げる（−1 より 下 に しない）', x.counted && x.item.b === -1 && x.item.due === D(6));
  x = ans(r, 'aaaa1111', D(6), 'w000001', 'c:speak', 'think');
  ok('think（はじめて）→ b=0、期限 ＋1日', x.counted && x.item.b === 0 && x.item.due === D(7));
  x = ans(r, 'aaaa1111', D(7), 'w000001', 'c:speak', 'alt');
  ok('alt → b そのまま、期限 は 翌日', x.counted && x.item.b === 0 && x.item.due === D(8));
  x = ans(r, 'aaaa1111', D(8), 'w000001', 'c:speak', 'not');
  ok('not → ng と 同じ', x.counted && x.item.b === -1);
  x = ans(r, 'aaaa1111', D(9), 'w000002', 'j:read', 'ok', R.F.EXAM);
  ok('試験 モード は 期限 を 動かさない（記録 は 残る）', !x.counted && !r.items['w000002|j:read'] && r.ev.some(e => e[2] === 'w000002'));
  x = ans(r, 'aaaa1111', D(3), 'w000001', 'c:recall', 'ok');
  ok('端末 の 時計 が もどった 日 は 数えない（旗 CLOCK）', !x.counted && (x.ev[5] & R.F.CLOCK));
  const r2 = R.empty(); let b = -1, d = D(0);
  for (let i = 0; i < 9; i++) { const y = ans(r2, 'aaaa1111', d, 'w000003', 'c:recall', 'quick'); b = y.item.b; d = y.item.due; }
  ok('正解 を 続けて も b の 最大 は 6（180日）', b === 6 && R.I[6] === 180);
  ok('期限 前・同じ 日 の 練習 も 履歴（ev）に 残る', r.ev.length === 11);
}

console.log('\n■ 会話 と JLPT の 能力 は 別 の キー');
{
  const r = R.empty(); ans(r, 'aaaa1111', D(0), 'w000001', 'c:recall', 'ok'); ans(r, 'aaaa1111', D(0), 'w000001', 'j:read', 'ng');
  ok('同じ 項目 でも c: と j: で 別 の 状態', r.items['w000001|c:recall'].b === 0 && r.items['w000001|j:read'].b === -1);
}

console.log('\n■ 集計（自分 の 端末 だけ）と 統合');
function simulate() {
  // 3台 が 60日 の 間、別々 に 学習。ときどき 書き出し（バックアップ）を 取る
  const devs = ['aaaa1111', 'bbbb2222', 'cccc3333'];
  const st = {}, snaps = {}, made = {};
  devs.forEach((d, i) => { st[d] = R.empty(); snaps[d] = []; made[d] = 0; });
  for (let day = 0; day < 60; day++) {
    devs.forEach((d, i) => {
      if ((day + i) % 3 === 0) return;                 // 毎日 は 使わない
      for (let k = 0; k < 1 + (day % 4); k++) {
        const item = 'w' + String(1 + ((day * 7 + k * 3 + i) % 12)).padStart(6, '0');
        const skill = ['c:recall', 'c:speak', 'j:read'][(k + i) % 3];
        R.fold(st[d], d, D(day)); ans(st[d], d, D(day), item, skill, (day + k) % 5 ? 'ok' : 'ng'); made[d]++;
      }
      if (day % 10 === i) snaps[d].push(JSON.parse(JSON.stringify(st[d])));
    });
  }
  devs.forEach(d => R.fold(st[d], d, D(60)));
  return { devs, st, snaps, made };
}
{
  const { devs, st, snaps, made } = simulate();
  const expect = Object.values(made).reduce((a, b) => a + b, 0);
  const sum = t => Object.values(t).reduce((a, v) => a + v[0], 0);
  // ある 端末 で 数え 直した 合計
  devs.forEach(d => ok('端末 ' + d.slice(0, 4) + '：集計 と イベント の 合計 が 回答 の 数 と 同じ', sum(R.totals(st[d])) === made[d], [sum(R.totals(st[d])), made[d]]));
  // 3台 を どの 順 で 合わせても 同じ
  const results = perms(devs).map(p => R.canon(p.reduce((acc, d) => R.merge(acc, st[d]), R.empty())));
  ok('3台 の 統合：6通り の 順番 で すべて 同じ 結果', new Set(results).size === 1);
  const all = R.merge(R.merge(st[devs[0]], st[devs[1]]), st[devs[2]]);
  ok('3台 の 統合：記録 の 欠け も 重複 も ない（合計 ＝ 回答 の 数 ' + expect + '）', sum(R.totals(all)) === expect, sum(R.totals(all)));
  // 古い バックアップ を 混ぜて も 増えない・減らない（順番 も 関係 ない）
  const old = [].concat(...devs.map(d => snaps[d]));
  let mixed = all; old.forEach(s => { mixed = R.merge(mixed, s); });
  ok('古い バックアップ ' + old.length + '個 を あと から 合わせて も 合計 が 同じ（再加算 しない）', sum(R.totals(mixed)) === expect, sum(R.totals(mixed)));
  let mixed2 = R.empty(); old.slice().reverse().concat(devs.map(d => st[d])).forEach(s => { mixed2 = R.merge(mixed2, s); });
  ok('古い もの から 先 に 合わせて も 同じ 結果', R.canon(mixed2) === R.canon(mixed));
  ok('同じ もの を 2回 合わせて も 同じ（べき等）', R.canon(R.merge(all, all)) === R.canon(all) && R.canon(R.merge(all, st[devs[1]])) === R.canon(all));
  // 端末 A が B の 古い 記録 を もらった あと、B の 新しい 記録 を もらう（集計 の あと でも 欠けない）
  const A = R.merge(st[devs[0]], snaps[devs[1]][0]); R.fold(A, devs[0], D(70));
  const A2 = R.merge(A, st[devs[1]]);
  ok('ほか の 端末 の 記録 は 自分 で 集計 しない ので、あと から 新しい 記録 が 来て も 欠けない', sum(R.totals(A2)) === made[devs[0]] + made[devs[1]], [sum(R.totals(A2)), made[devs[0]] + made[devs[1]]]);
}

console.log('\n■ 同じ 日 の 競合・同じ 時刻・時計 の ずれ');
{
  const a = R.empty(), b = R.empty();
  R.apply(a, 'aaaa1111', 5000, D(0), 'w000009', 'c:speak', 'quick', 0, 0);
  R.apply(b, 'bbbb2222', 4000, D(0), 'w000009', 'c:speak', 'not', 0, 0);
  const ab = R.merge(a, b), ba = R.merge(b, a);
  ok('同じ 日 に 2台 で 答えた → その 日 先 に 答えた ほう（ft が 早い）を 残す', ab.items['w000009|c:speak'].ft === 4000 && R.canon(ab) === R.canon(ba));
  const c = R.empty(), d = R.empty();
  R.apply(c, 'aaaa1111', 7000, D(0), 'w000010', 'c:recall', 'ok', 0, 0);
  R.apply(d, 'bbbb2222', 7000, D(0), 'w000010', 'c:recall', 'ng', 0, 0);
  ok('同じ 時刻（ミリ秒 まで 同じ）でも、どちら の 順 でも 同じ 結果', R.canon(R.merge(c, d)) === R.canon(R.merge(d, c)) && R.merge(c, d).ev.length === 2);
  const e = R.empty(), f = R.empty();
  R.apply(e, 'aaaa1111', 1000, D(0), 'w000011', 'c:recall', 'ok', 0, 0);
  R.apply(f, 'bbbb2222', 999999, R.addDays(D(0), 400), 'w000011', 'c:recall', 'ok', 0, 0);   // 時計 が 1年 以上 進んだ 端末
  const ef = R.merge(e, f);
  ok('時計 が 進んだ 端末 と 合わせても こわれず、両方 の 記録 が 残る', ef.ev.length === 2 && R.canon(ef) === R.canon(R.merge(f, e)));
}

console.log('\n■ 形 の 確認（normalize）');
{
  const bad = { v: 1, items: { 'BAD|c:recall': { b: 1, due: D(0), last: D(0) }, 'w000001|x:zzz': { b: 1, due: D(0), last: D(0) }, 'w000001|c:recall': { b: 9, due: D(0), last: D(0) } },
    ev: [['xx-1-0', D(0), 'w000001', 'c:recall', 'ok', 0], ['aaaa1111-1-0', 'bad', 'w000001', 'c:recall', 'ok', 0]], future: { keep: 1 } };
  const n = R.normalize(bad);
  ok('おかしな 項目・イベント は 捨てる', !Object.keys(n.items).length && !n.ev.length);
  ok('知らない 上位 の 欄 は 消さない（あと の 版 の ため）', n.future && n.future.keep === 1);
}

console.log('\n■ 保存（localStorage の まね）・容量・端末 id');
{
  setLS(fakeStorage()); R._reset();
  localStorage.setItem('cj_data', '{"v":6,"learned":["c1"]}');
  const r1 = R.record('w000001', 'c:recall', 'ok');
  const dev = JSON.parse(localStorage.getItem('cj_prefs')).recDev;
  ok('はじめて 記録 する と 端末 id を cj_prefs に 作る', /^[a-z0-9]{8}$/.test(dev) && r1.saved);
  ok('cj_rec の 中 に 自分 の 端末 id を 持たない', !('dev' in JSON.parse(localStorage.getItem('cj_rec'))));
  const r2 = R.record('w000001', 'c:recall', 'ok');
  ok('同じ 日 の 2回目 も 保存 され、履歴 に 残る', r2.saved && !r2.counted && JSON.parse(localStorage.getItem('cj_rec')).ev.length === 2);
  localStorage._fail(['cj_rec']); let noticed = null; R.onNotice = k => { noticed = k; };
  const before = localStorage.getItem('cj_rec');
  const r3 = R.record('w000002', 'c:recall', 'ok');
  ok('容量 オーバー：cj_rec は 前 の まま、cj_data に さわらない、お知らせ が 出る', !r3.saved && localStorage.getItem('cj_rec') === before && localStorage.getItem('cj_data') === '{"v":6,"learned":["c1"]}' && noticed === 'save');
  localStorage._fail([]);
  const r4 = R.record('w000003', 'c:recall', 'ok');
  const saved = JSON.parse(localStorage.getItem('cj_rec'));
  ok('次 の 保存 で、さっき 保存 できなかった 分 も いっしょ に 保存 される', r4.saved && saved.ev.length === 4 && saved.items['w000002|c:recall']);
  R.blocked = true; const r5 = R.record('w000004', 'c:recall', 'ok'); R.blocked = false;
  ok('復旧 中（blocked）は 記録 しない', r5.blocked && !JSON.parse(localStorage.getItem('cj_rec')).items['w000004|c:recall']);
  // 上限：items 8,000 件
  const big = R.empty(); for (let i = 0; i < R.LIMIT_ITEMS; i++) big.items['w' + String(i).padStart(6, '0') + '|c:recall'] = { b: 0, due: D(1), last: D(0), ft: 1 };
  const y = R.apply(big, 'aaaa1111', 9, D(0), 'w999999', 'c:recall', 'ok', 0, 0);
  ok('items が 8,000件 → 新しい 項目 は 作らない（今 の 項目 は 消さない）、履歴 には 残す', y.full && !y.counted && Object.keys(big.items).length === R.LIMIT_ITEMS && big.ev.length === 1);
}

console.log('\n■ 大きさ の 上限');
{
  setLS(fakeStorage()); R._reset(); R.record('w000001', 'c:recall', 'ok');
  const dev = R.device(), today = R.dateKey();
  // 自分 の 古い イベント を 多め に 入れる（20日 前・3日 前）→ 7日 より 前 は 集計 に まわる
  const r = R.load();
  for (let i = 0; i < R.LIMIT_EV + 50; i++) r.ev.push([dev + '-' + (1000 + i).toString(36) + '-0', R.addDays(today, i % 2 ? -20 : -3), 'w000002', 'c:recall', 'ok', 0]);
  const before = R.totals(r)['c:recall'][0];
  const sv = R.save(r); const after = JSON.parse(localStorage.getItem('cj_rec'));
  ok('イベント が 多すぎる → 7日 より 前 の 分 を 集計 に して 保存（合計 は 同じ）', sv.ok && after.ev.length < R.LIMIT_EV && R.totals(after)['c:recall'][0] === before, [after.ev.length, R.totals(after)['c:recall'][0], before]);
  // ほか の 端末 の 記録 だけ で 大きすぎる（自分 では 減らせない）→ 保存 を ことわり、前 の まま
  const big = R.load(); const keep = localStorage.getItem('cj_rec'); let noticed = null; R.onNotice = k => { noticed = k; };
  localStorage.removeItem('cj_rec_notice');
  for (let i = 0; i < 40000; i++) big.ev.push(['zzzz9999-' + i.toString(36) + '-0', today, 'w' + String(i % 999999).padStart(6, '0'), 'c:recall', 'ok', 0]);
  const sv2 = R.save(big);
  ok('1.8MB を こえる → 保存 しない、前 の cj_rec の まま、お知らせ（size）', !sv2.ok && sv2.reason === 'size' && localStorage.getItem('cj_rec') === keep && noticed === 'size');
  R._reset();
}
done('rec.test.js');
