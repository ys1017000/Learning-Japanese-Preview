// 📇 索引（lex*.js）の テスト。アプリ の 実際 の データ（course-data*.js など）を 読んで 確かめる。実行：node tests/lex.test.js
const path = require('path'), fs = require('fs'), vm = require('vm');
const { ok, done } = require('./_util');
const ROOT = path.join(__dirname, '..');
function loadAll(over) {
  const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
  ['course-data.js', 'course-data2.js', 'course-data3.js', 'course-data4.js', 'course-data5.js', 'words-data.js', 'level-data.js', 'kanji-data.js', 'pattern-data.js',
   'lex.js', 'lex-n5.js', 'lex-kanji.js', 'lex-grammar.js', 'lex-ids.js'].forEach(f => {
    let src = fs.readFileSync(path.join(ROOT, f), 'utf8'); if (over && over[f]) src = over[f](src);
    vm.runInContext(src.replace(/\bconst (CJ_[A-Z_]+)\s*=/g, 'window.$1 ='), ctx, { filename: f });
  });
  return ctx.window;
}
const W = loadAll(), L = W.CJ_LEX_CORE;
console.log('■ いま の データ');
const errs = L.check();
ok('索引 の 検査 で 問題 0件', errs.length === 0, errs.slice(0, 5));
const items = L.all();
ok('N5 の 1テーマ（u9 飲み物・カフェ）の 単語 が すべて 索引 に ある', L.unmapped(['u9']).length === 0, L.unmapped(['u9']));
ok('v135-p1：N5 の 2テーマ め（u8 食べもの）の 40語 も すべて 索引 に ある', L.unmapped(['u8']).length === 0, L.unmapped(['u8']));
ok('項目 数：語・表現 ' + W.CJ_LEX.n5.length + '／漢字 ' + W.CJ_LEX.kanji.length + '／文法 ' + W.CJ_LEX.grammar.length, W.CJ_LEX.n5.length >= 30 && W.CJ_LEX.kanji.length >= 10 && W.CJ_LEX.grammar.length >= 2);
ok('JLPT の レベル と 会話 の 重要度・時期 は 別 の 欄（lv と talkImp・talkWhen）', W.CJ_LEX.n5.every(x => 'lv' in x && 'talkImp' in x && 'talkWhen' in x && x.talkSrc === 'draft'));
ok('保留 の レベル（null）は 根拠 が unchecked か low', items.filter(x => x.lv === null).every(x => x.lvConf === 'unchecked' || x.lvConf === 'low'));
ok('漢字 の id は 字 の コード（k:u＋16進）', W.CJ_LEX.kanji.every(k => k.id === 'k:u' + k.ch.codePointAt(0).toString(16)));
ok('id に レベル が 入って いない', items.every(x => !/n[1-5]/.test(x.id.replace(/^k:u[0-9a-f]+$/, ''))));
ok('forCourseWord で コース の 単語 から 索引 を 引ける', L.forCourseWord('u9', 'l1', W.CJ_COURSE.UNITS.find(u => u.id === 'u9').lessons[0].w[0][0]).length === 1);

console.log('\n■ こわした データ を 見つける');
const tamper = (name, f, fn, expect) => { const W2 = loadAll({ [f]: fn }); const e = W2.CJ_LEX_CORE.check(); ok(name, e.some(m => m.indexOf(expect) >= 0), e.slice(0, 3)); };
tamper('id の 重複', 'lex-n5.js', s => s.replace('"id": "w000002"', '"id": "w000001"'), 'id の 重複');
tamper('意味（gloss）を 変えた のに id が 同じ', 'lex-n5.js', s => s.replace('"gloss": "drink"', '"gloss": "beverage, drink"'), 'sig が 中身 と 合わない');
tamper('sig も 直した が、台帳 の 語義 と ちがう', 'lex-n5.js', s => { const LC = require(path.join(ROOT, 'lex.js')); return s.replace(/"gloss": "drink"(,.*?)"sig": "[0-9a-f]{8}"/, (m, mid) => '"gloss": "beverage"' + mid + '"sig": "' + LC.sigOf({ kana: 'のみもの', pos: 'noun', gloss: 'beverage' }) + '"'); }, '台帳 の sig と ちがう');
tamper('廃止 した id を もう一度 使う', 'lex-ids.js', s => s.replace(/"RETIRED"\s*:\s*\[\]/, '"RETIRED": [{ id: "w000001", why: "test" }]'), '廃止 した id');
tamper('NEXT より 大きい 番号', 'lex-ids.js', s => s.replace(/"w"\s*:\s*\d+/, '"w": 2'), 'NEXT より 大きい');
tamper('参照先 の コース の 単語 を 変えた（英語 を 変更）', 'course-data2.js', s => s.replace("ぎゅうにゅう / gyuunyuu / {牛乳|ぎゅうにゅう} / milk", "ぎゅうにゅう / gyuunyuu / {牛乳|ぎゅうにゅう} / cow milk"), '参照先 の 中身 が 変わった');
tamper('参照先 が なくなった', 'course-data2.js', s => s.replace("ぎゅうにゅう / gyuunyuu / {牛乳|ぎゅうにゅう} / milk", "ぎゅうにゅうx / gyuunyuu / {牛乳|ぎゅうにゅう} / milk"), '参照 が 0件');
tamper('rel の 先 が ない', 'lex-n5.js', s => s.replace('"k": [ "k:u98f2"', '"k": [ "k:u0000"'), 'rel の 先');
done('lex.test.js');
