// 🧪 T-1：問題 データ の 点検（jlpt-data-n5.js・talk-data.js）。実行：node tests/qdata.test.js
//   新しい 問題 を 足した とき だけ：node tests/qdata.test.js --add-new（台帳 に まだ ない id の 署名 を 足す。今 ある 署名 は 書きかえない）
const path = require('path'), fs = require('fs'), vm = require('vm');
const { ok, done } = require('./_util');
const ROOT = path.join(__dirname, '..');
const ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
['level-data.js', 'course-data.js', 'course-data2.js', 'words-data.js', 'kanji-data.js', 'pattern-data.js', 'lex.js', 'lex-n5.js', 'lex-kanji.js', 'lex-grammar.js', 'lex-ids.js', 'rec.js', 'jlpt-data-n5.js', 'jlpt-data-n5-food.js', 'talk-data.js', 'talk-data-food.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\bconst (CJ_[A-Z_]+)\s*=/g, 'window.$1 ='), ctx, { filename: f }));
const W = ctx.window, LC = W.CJ_LEX_CORE, J = W.CJ_JLPT, T = W.CJ_TALK, R = W.CJ_REC, LED = W.CJ_LEX.ledger;
const lexIds = new Set(LC.all().map(x => x.id));
const plain = s => String(s).replace(/\[\[|\]\]/g, '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$1').replace(/[\s。、？！]/g, '');
const kana = s => String(s).replace(/\[\[|\]\]/g, '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$2').replace(/[\s。、？！]/g, '');
const sigQ = q => { const a = ['fmt', 'type', 'stem', 'pre', 'post', 'passage', 'table', 'pieces', 'order', 'alts', 'star', 'opts', 'optsTx', 'ans', 'ok', 'orders', 'audio', 'cue', 'model', 'tgt', 'sk'].map(k => q[k] === undefined ? null : q[k]);
  if (q.grades) a.push(q.grades, q.notes);   // ニュアンス（v134-p3）。前 から ある 問題 の 署名 は 変わらない
  return LC.hash(JSON.stringify(a)); };
const sigSc = sc => LC.hash(JSON.stringify([sc.dlg, sc.know, sc.resp, sc.say, sc.use]));
/* v135-p1：テーマ（☕ カフェ・🍽️ 食べもの …）を ぜんぶ 点検 する。J.Q・T.SCENES など は カフェ（前 と 同じ）。
   ALL_SC・JQ・REL・STEPS は 全 テーマ。テーマ ごと の 数 の 点検 は 下 の「テーマ」の ところ */
const JTH = J.THEMES, TTH = T.THEMES;
const ALL_SC = TTH.reduce((a, x) => a.concat(x.SCENES), []);
const SCID = new Set(ALL_SC.map(s => s.id));
const stepsOf = x => x.SCENES.reduce((a, s) => a.concat(x.sceneSteps(s, false)), []);
const JQ = JTH.reduce((a, x) => a.concat(x.Q), []), REL = TTH.reduce((a, x) => a.concat(x.REL, x.NQ), []), STEPS = TTH.reduce((a, x) => a.concat(stepsOf(x)), []);
const ALLQ = JQ.concat(REL);

console.log('■ id と 台帳');
const ids = ALLQ.map(q => q.id).concat(ALL_SC.map(s => s.id));
ok('問題・場面 の id の 形（cj_rec の 項目 id と 同じ きまり）', ids.every(id => R.ID_RE.test(id)), ids.filter(id => !R.ID_RE.test(id)));
ok('id の 重複 なし', new Set(ids).size === ids.length);
const Q = LED.Q || {};
if (process.argv.includes('--add-new')) {
  let n = 0; ALLQ.forEach(q => { if (!(q.id in Q)) { Q[q.id] = sigQ(q); n++; } }); ALL_SC.forEach(s => { if (!(s.id in Q)) { Q[s.id] = sigSc(s); n++; } });
  LED.Q = Q; const p = path.join(ROOT, 'lex-ids.js'), src = fs.readFileSync(p, 'utf8');
  fs.writeFileSync(p, src.slice(0, src.indexOf('X.ledger = ') + 'X.ledger = '.length) + JSON.stringify(LED, null, 1) + ';\n})();\n'); console.log('  台帳 に 足した：' + n);
}
const changed = ALLQ.filter(q => Q[q.id] !== sigQ(q)).map(q => q.id).concat(ALL_SC.filter(s => Q[s.id] !== sigSc(s)).map(s => s.id));
ok('台帳（lex-ids.js の Q）と 中身 が 同じ（変えた なら 新しい id に。--add-new で 新しい id だけ 足せる）', !changed.length, changed);
ok('索引 の id（w・c・k・g）と 問題 の id が かさならない', ids.every(id => !lexIds.has(id)));

console.log('\n■ ねらい（tgt）と 能力（sk）');
ok('JLPT は 形式 → 能力 の 表 どおり', JQ.every(q => q.sk === J.SK[q.fmt]));
ok('JLPT の 能力 は j: だけ、会話 は c: だけ', JQ.every(q => q.sk.indexOf('j:') === 0) && REL.concat(STEPS).every(q => q.sk.indexOf('c:') === 0));
ok('能力 キー は rec.js に ある もの', ALLQ.concat(STEPS).every(q => R.SKILLS.includes(q.sk)), ALLQ.concat(STEPS).filter(q => !R.SKILLS.includes(q.sk)).map(q => q.id));
const badTgt = ALLQ.filter(q => !(lexIds.has(q.tgt) || q.tgt === q.id)).map(q => q.id + '→' + q.tgt);
ok('tgt は 索引 に ある 教材 か、問題 そのもの（読解・聴解・文章 の 文法）', !badTgt.length, badTgt);
ok('場面 の 4問 は 場面 の id を tgt に（know/recall/speak/use）', STEPS.every(q => SCID.has(q.tgt)) && ALL_SC.every(s => ['c:know', 'c:recall', 'c:speak', 'c:use'].every(k => STEPS.some(q => q.tgt === s.id && q.sk === k))));
const keys = arr => arr.map(q => q.tgt + '|' + q.sk), dupK = a => keys(a).filter((k, i, x) => x.indexOf(k) !== i);
ok('JLPT の中 で tgt|sk が 重ならない（同じ 回答 を 二重 に 数えない）', !dupK(JQ).length, dupK(JQ));
ok('会話（関連 表現 ＋ 場面）の 中 で tgt|sk が 重ならない', !dupK(REL.concat(STEPS)).length, dupK(REL.concat(STEPS)));
ok('JLPT の 練習 で u9 の 問題 に「食べる」を ねらい に しない（P3-DESIGN §2）', !J.Q.some(q => q.tgt === 'w000024'));

console.log('\n■ 選択肢');
const choice = ALLQ.concat(STEPS).filter(q => q.type === 'choice' || q.type === 'star');
const optsOf = q => q.type === 'star' ? q.pieces : q.opts;
ok('正解 の 番号 が 選択肢 の 中', choice.every(q => q.ans >= 0 && q.ans < optsOf(q).length && (!q.ok || (q.ok.includes(q.ans) && q.ok.every(i => i >= 0 && i < optsOf(q).length)))));
const dupO = choice.filter(q => { const a = optsOf(q).map(plain), b = optsOf(q).map(kana); return new Set(a).size !== a.length || new Set(b).size !== b.length; }).map(q => q.id);
ok('同じ 選択肢 が 2つ ない（漢字・かな どちら で 見ても）', !dupO.length, dupO);
ok('optsTx（意味 を 選ぶ）は 英語 も ひらがな も 重ならない', STEPS.filter(q => q.optsTx).every(q => new Set(q.optsTx.map(o => o[0])).size === q.optsTx.length && new Set(q.optsTx.map(o => o[1])).size === q.optsTx.length));
ok('JLPT の 選択肢 は 3つ か 4つ', JQ.every(q => [3, 4].includes(optsOf(q).length)));
ok('聴解 で 音声 で 選択肢 を 聞く もの は 3つ（1〜3）', JQ.filter(q => q.audio && q.audio.optAudio).every(q => q.opts.length === 3));
ok('漢字読み：ねらい の 語 は [[ ]] で、ふりがな の 印 を つけない', JQ.filter(q => q.fmt === 'yomi').every(q => /\[\[[^\]{]+\]\]/.test(q.stem) && q.opts.every(o => !/[一-龯]/.test(o))));
ok('表記：ねらい の 語 は かな、選択肢 は 漢字 を ふくむ（ふりがな の 印 なし）', JQ.filter(q => q.fmt === 'hyoki').every(q => /\[\[[ぁ-んァ-ヶー]+\]\]/.test(q.stem) && q.opts.every(o => /[一-龯]/.test(o) && !/\{/.test(o))));
ok('漢字読み・表記 の 問題文 に 答え の 読み・字 が 出て いない', JQ.filter(q => q.fmt === 'yomi' || q.fmt === 'hyoki').every(q => { const body = String(q.stem).replace(/\[\[[^\]]*\]\]/, ''); return q.fmt === 'yomi' ? !kana(body).includes(kana(q.opts[q.ans])) : !plain(body).includes(plain(q.opts[q.ans])); }));

console.log('\n■ 文 の 組み立て（★）');
const stars = JQ.filter(q => q.type === 'star');
ok('★ の 問題 は 4片', stars.every(q => q.pieces.length === 4 && q.order.length === 4 && new Set(q.order).size === 4));
ok('★ に 入る もの は、自然 な どの 並び（order と alts）でも 同じ（答え が 1つ に きまる）', stars.every(q => [q.order].concat(q.alts || []).every(o => o[q.star] === q.order[q.star])));
// 自然 な 別 の 並び の 点検 は 人 が した（docs/P3B-REPORT.md）。ここ では、この 2問 の 並びかえ 24通り の うち 正しい の は order だけ と 書いた こと を 確かめる
ok('star-1・star-2 は 別解 なし と 記録（alts が 空）', stars.every(q => Array.isArray(q.alts) && q.alts.length === 0));
const tiles = REL.filter(q => q.type === 'tiles');
ok('ならべる 問題 は 正しい 並び が 1つ 以上、片 の 番号 が ぜんぶ ある', tiles.every(q => q.orders.length >= 1 && q.orders.every(o => o.length === q.pieces.length && new Set(o).size === q.pieces.length)));

console.log('\n■ 表示 の 文');
const strs = []; (function walk(x) { if (typeof x === 'string') strs.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(walk); })([JQ, REL, ALL_SC, TTH.map(x => [x.TASK, x.NUANCE, x.title, x.desc]), JTH.map(x => [x.t, x.note])]);
const allText = strs.join('\n');
ok('{漢字|よみ} の 印 が こわれて いない', strs.every(x => !/[{}]/.test(x.replace(/\{([^|{}]+)\|([^{}]+)\}/g, ''))), strs.filter(x => /[{}]/.test(x.replace(/\{([^|{}]+)\|([^{}]+)\}/g, ''))).slice(0, 3));
ok('個人 の 名前 は 一般 の もの だけ（アンナ・ゆい）、「マルちゃん」は 出さない', !/マルちゃん|まるちゃん|恋人/.test(allText));
ok('英語 と 日本語 の 説明 が そろって いる（why・prompt は [英, 日]）', ALLQ.concat(STEPS).every(q => (!q.why || (Array.isArray(q.why) && q.why.length === 2)) && (!q.prompt || q.prompt.length === 2)));
JTH.forEach(x => ok('JLPT（' + x.id + '）の 問題 は 20〜30問（各 形式 1〜3問）', x.Q.length >= 20 && x.Q.length <= 30 && Object.keys(J.FMT).every(f => { const n = x.Q.filter(q => q.fmt === f).length; return n >= 1 && n <= 3; })));
TTH.forEach(x => { ok('場面（' + x.id + '）は 6つ', x.SCENES.length === 6); ok('関連 表現（' + x.id + '）は 1回 8問 出せる 数（8〜12問）', x.REL.length >= 8 && x.REL.length <= 12); });

console.log('\n■ ニュアンス（v134-p3）');
const NQ_ALL = TTH.reduce((a, x) => a.concat(x.NQ), []);
ok('ニュアンス の 問題 は カフェ 6つ（食べもの 5つ）、選択肢 ごと に 評価（◎○△✕）と 説明 [英, 日] が ある', T.NQ.length === 6 && T.theme('food').NQ.length === 5 && NQ_ALL.every(q => q.grades.length === q.opts.length && q.notes.length === q.opts.length && q.notes.every(n => n.length === 2) && q.grades.every(g => ['best', 'ok', 'meh', 'no'].includes(g))));
ok('どの ニュアンス 問題 にも ◎ が 1つ 以上、場面 に あわない（✕）か 少し 不自然（△）も ある', NQ_ALL.every(q => q.grades.includes('best') && q.grades.some(g => g === 'no' || g === 'meh')));
ok('自然 な 言い方 が 2つ 以上 ある 問題 が ある（不当 に 不正解 に しない ため ◎・○ は どれ も 正解）', T.NQ.filter(q => q.grades.filter(g => g === 'best' || g === 'ok').length >= 2).length >= 4);
ok('場面（だれ に・どこ で）の 説明 が ある', NQ_ALL.every(q => q.prompt && q.prompt[0].length > 15));

console.log('\n■ 並べる 問題 の 答え 漏れ（v134-p3）');
const tl = TTH.reduce((a, x) => a.concat(x.REL), []).filter(q => q.type === 'tiles');
const leak = tl.filter(q => { const ans = q.orders[0].map(k => q.pieces[k]); const k1 = ans.map(kana).join(''), k2 = ans.map(plain).join(''); return q.prompt.some(p => { const x = kana(p), y = plain(p); return x.includes(k1) || y.includes(k2); }); }).map(q => q.id);
ok('並べる 問題 の 指示 に 日本語 の 答え（つないだ 文）が 入って いない（英語 の 意味・場面 で 出す）', !leak.length, leak);
ok('並べる 問題 は 英語 の 意味（en）を 持つ', tl.every(q => q.en));
console.log('\n■ v134-p4：ニュアンス の 見直し・廃止 した id');
const RQ = LED.RETIRED_Q || [];
ok('廃止 した 問題・場面 の id は 今 の データ で 使わない、台帳 に 署名 が 残って いる（使い回し を 防ぐ）', RQ.length >= 7 && RQ.every(r => !ids.includes(r.id) && r.id in Q && ids.includes(r.by) || (r.by && !ids.includes(r.id) && r.id in Q)));
const nq = id => T.NQ.find(q => q.id === id), gOf = (id, txt) => { const q = nq(id); return q.grades[q.opts.findIndex(o => plain(o).includes(txt))]; };
ok('アイスを ください・お会計を ください は 通じる 自然 な 依頼 として 正解（○）', gOf('n:which-2', 'アイスをください') === 'ok' && gOf('n:bill-2', 'お会計をください') === 'ok');
ok('友だち へ の ていねい語（抹茶ラテに します）を 不正解 に しない', ['best', 'ok'].includes(gOf('n:friend-2', '抹茶ラテにします')));
ok('店員 へ の くだけた 言い方 を ✕ に しない（アイスに する・もう一回 いい？）', gOf('n:which-2', 'アイスにする') !== 'no' && gOf('n:again-2', 'もう一回いい') !== 'no');
ok('聞き返し：声 が 小さい 場面 では「もう一度」が ◎、「ゆっくり」は ◎ に しない（条件 を 区別）', gOf('n:again-2', 'もう一度') === 'best' && gOf('n:again-2', 'ゆっくり') !== 'best' && /小さく|quietly/.test(JSON.stringify(nq('n:again-2').prompt)));
const rude = NQ_ALL.reduce((a, q) => a.concat(q.notes.map(n => n[0] + n[1])), []).filter(x => /失礼|しつれい|rude/.test(x));
ok('説明 で「失礼」と 一律 に 決めつけない', !rude.length, rude);
ok('英訳 What are you drinking? を 使わない（選ぶ 文脈 なら What are you having?）', !/What are you drinking/.test(JSON.stringify([JQ, REL, ALL_SC])));
console.log('\n■ v134-p5：同じ 力 の 対応 表（CJ_TALK.SAME）');
const SAME = T.SAME || {}, WHY = JSON.parse(fs.readFileSync(path.join(ROOT, 'qkit.js'), 'utf8').match(/SAME_WHY = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
const curIds = new Set(ids), sk = id => { const sc = ALL_SC.find(x => x.id === id); return sc ? T.sceneSteps(sc, false).map(q => q.sk).sort().join(',') : null; };
const sameBad = Object.keys(SAME).filter(k => { const e = SAME[k], r = RQ.find(x => x.id === e.of);
  return (!curIds.has(k) && !Object.keys(SAME).some(k2 => SAME[k2].of === k)) || curIds.has(e.of) || e.of === k || !r || r.by !== k || !WHY.includes(e.why) || k.split(':')[0] !== e.of.split(':')[0] || !e.v; });
ok('対応 表：新しい id は いま 使って いる、古い id は 使って いない・台帳 の RETIRED_Q に あって by が 新しい id、why は 表示 だけ の 直し、種類（cd: など）が 同じ', Object.keys(SAME).length >= 1 && !sameBad.length, sameBad);
const lin = id => { const out = [id], seen = new Set(out); let c = id; while (SAME[c] && WHY.includes(SAME[c].why) && !seen.has(SAME[c].of)) { c = SAME[c].of; seen.add(c); out.push(c); } return out; };
ok('対応 表 は 輪 に ならない（どの id も さかのぼる と 止まる）', Object.keys(SAME).every(k => lin(k).length <= Object.keys(SAME).length + 1));
ok('評価（◎○△✕）や 正解 を 変えた ニュアンス の id、練習 を 移した id は つながない', ['n:which-2', 'n:friend-2', 'n:bill-2', 'n:again-2', 'n:friend', 'n:water'].every(k => !SAME[k]));
ok('つないだ 場面 は 今 も 同じ 技能（知る・思い出す・話す・使う）を 持つ', Object.keys(SAME).filter(k => k.startsWith('cd:') && curIds.has(k)).every(k => sk(k) === 'c:know,c:recall,c:speak,c:use'), Object.keys(SAME).map(sk));
console.log('\n■ v134-p7：教材 の 再点検 で 見つけた 間違い の 再発 防止');
const hereQ = ALL_SC.reduce((a, sc) => a.concat([sc.say, sc.use].filter(x => x && x.cue && /お{召|め}し{上|あ}がり/.test(x.cue.s) && /もって かえ|to go/.test(JSON.stringify(x.prompt)))), []);
ok('「ここ で 食べますか」に「持ち帰り」と こたえる 手本 は「はい」で 始めない', hereQ.length >= 1 && hereQ.every(x => x.model.every(m => !/^はい/.test(m))), hereQ.map(x => x.model));
const rc2 = JQ.find(q => q.id === 'q:n5c-rc-2b');
ok('読解（ゆいさん の 手紙）：しごと が 終わる 時間 が 会う 時間 より あと（理由 が 合う）', rc2 && /2{時\|じ}まで しごと/.test(rc2.passage) && !/1{時\|じ}まで/.test(rc2.passage));
console.log('\n■ v134-p8：場面 の 表示 と 話す 問題 の 指示');
const scBad = TTH.reduce((a, x) => a.concat(x.SCENES.filter(sc => !(sc.icon && Array.isArray(sc.t) && sc.t[0] && sc.t[1] && Array.isArray(sc.sit) && sc.sit[0] && sc[x.sp]))), []);
ok('全 テーマ の 場面 すべて に アイコン・題（英語・日本語）・状況・スピーキング へ の リンク が ある（コメント で 消えて いない）', !scBad.length, scBad.map(x => x.id));
const TK = TTH.reduce((a, x) => Object.assign(a, x.TASK), {});
const tkBad = ALL_SC.filter(sc => { const k = TK[sc.id]; return !k || !['staff', 'friend'].includes(k.to) || !['polite', 'casual'].includes(k.tone) || ['say', 'use'].some(w => !(k[w] && k[w][0] && k[w][1])); });
ok('全 テーマ の 場面 すべて の 話す 問題 に 指示（相手・ていねいさ・英語・日本語）が ある', !tkBad.length, tkBad.map(x => x.id));
ok('相手 と ていねいさ が 合う（店員 ＝ ていねい、ともだち ＝ くだけた）', ALL_SC.every(sc => (TK[sc.id].to === 'staff') === (TK[sc.id].tone === 'polite')));
const leakT = []; ALL_SC.forEach(sc => ['say', 'use'].forEach(w => { const p = kana(TK[sc.id][w][1]); sc[w].model.forEach(m => { const mm = kana(m); if (mm.length >= 4 && p.includes(mm)) leakT.push([sc.id, w, m]); }); }));
ok('指示 に 手本 の 文 が そのまま 入って いない（答え を 先 に 見せない）', !leakT.length, leakT);
const st = TTH.reduce((a, x) => a.concat(x.SCENES.reduce((b, sc) => b.concat(x.sceneSteps(sc, true)), [])), []).filter(q => q.type === 'say');
ok('はじめて でも ヒント（手本）は 閉じて いる', st.length === ALL_SC.length * 2 && st.every(q => !q.hintOpen));
console.log('\n■ v135-p1：🍽️ 食べもの（u8・s4）の テーマ と ☕ カフェ の 小修正');
const FT = T.theme('food'), FJ = J.theme('food');
ok('テーマ：カフェ が さいしょ、食べもの が ある。知らない テーマ は カフェ', TTH[0].id === 'cafe' && JTH[0].id === 'cafe' && FT.id === 'food' && FJ.id === 'food' && T.theme('xxx') === TTH[0] && J.theme(null) === JTH[0]);
ok('カフェ の 前 の 形（CJ_TALK.SCENES・CJ_JLPT.Q）は カフェ の まま', T.SCENES === TTH[0].SCENES && J.Q === JTH[0].Q && T.REL === TTH[0].REL);
const FMTN = { yomi: 2, hyoki: 2, ctx: 2, para: 2, gram: 2, star: 2, text: 2, rc: 2, info: 2, 'lc-task': 1, 'lc-point': 1, 'lc-say': 1, 'lc-resp': 1 };
ok('食べもの の JLPT は 22問（N5-NEXT §3 の 形式 ごと の 数）', FJ.Q.length === 22 && Object.keys(FMTN).every(f => FJ.Q.filter(q => q.fmt === f).length === FMTN[f]), Object.keys(FMTN).map(f => f + ':' + FJ.Q.filter(q => q.fmt === f).length));
ok('食べもの の 問題 id は q:n5f-…、u8・food の 印', FJ.Q.every(q => /^q:n5f-/.test(q.id) && q.unit === 'u8' && q.scene === 'food' && q.prompt && q.sk));
ok('食べもの の 場面 は cd:food-… の 6つ、s4 の レッスン に つながる', FT.SCENES.length === 6 && FT.SCENES.every(sc => /^cd:food-/.test(sc.id) && /^l[1-3]$/.test(sc.s4)));
const rt = k => FT.REL.filter(q => q.type === k).length;
ok('食べもの の 関連 表現 は 10問（選ぶ 3・並べる 3・言う 4）、ニュアンス 5問', FT.REL.length === 10 && rt('choice') === 3 && rt('tiles') === 3 && rt('say') === 4 && FT.NQ.length === 5);
const lexOf = id => LC.byId(id);
const fTgt = FJ.Q.concat(FT.REL, FT.NQ).filter(q => q.tgt !== q.id).map(q => q.tgt);
ok('食べもの の ねらい の 教材 は 索引 に あり、食べもの の 場面 か 共通 の 語', fTgt.every(id => { const x = lexOf(id); return x && (x.scene || []).includes('food'); }), fTgt.filter(id => !((lexOf(id) || {}).scene || []).includes('food')));
ok('アレルギー：「苦手」と「食べられない」を 分けて 説明、安全 は 保証 しない と 書く', /食べられません|たべられない/.test(JSON.stringify(FT.SCENES.find(x => x.id === 'cd:food-cant').resp.why)) && /cannot check|たしかめられません/.test(JSON.stringify(FT.REL.find(q => q.id === 'r:food-tamago').why)));
ok('食べもの の 場面 の 音声（知る）は、その せりふ を 言う 人 の 声', FT.SCENES.every(sc => { const st = FT.sceneSteps(sc, false)[0]; const l = sc.dlg.find(d => d.s === sc.know.line); return !l || st.audio.lines[0].who === l.who; }));
const cur = new Set(ids), RQIDS = new Set(RQ.map(r => r.id));
ok('カフェ の 小修正：前 の id は 使わず 台帳 の RETIRED_Q に、新しい id を 使う', [['q:n5c-para-1', 'q:n5c-para-1b'], ['q:n5c-lc-resp-1', 'q:n5c-lc-resp-1b'], ['q:n5c-hyoki-1', 'q:n5c-hyoki-1b'], ['q:n5c-hyoki-2', 'q:n5c-hyoki-2b'], ['r:coffee-nomu', 'r:coffee-nomu-2'], ['cd:cafe-friend-2', 'cd:cafe-friend-3'], ['cd:cafe-pref', 'cd:cafe-pref-2']].every(([o, n]) => !cur.has(o) && RQIDS.has(o) && cur.has(n)));
const jq = id => J.Q.find(q => q.id === id);
ok('A-1：言い換え に「店内」を 使わない（しずか＝うるさくない）', !/店内/.test(JSON.stringify(jq('q:n5c-para-1b'))) && /うるさくない/.test(jq('q:n5c-para-1b').opts[0]));
ok('A-2：即時応答 の 採点 音声 に「お召し上がり」を 使わない', !/召/.test(JSON.stringify(jq('q:n5c-lc-resp-1b').audio)));
ok('A-3：★ の 説明 は「ふつう の 語順」', /ふつう の 語順/.test(jq('q:n5c-star-1').why[1]));
ok('A-4：表記 の 選択肢 は 形・読み の まちがい（飲 の にた 形 ／ 水 の にた 形）', jq('q:n5c-hyoki-1b').opts.some(o => /飯/.test(o)) && jq('q:n5c-hyoki-2b').opts.includes('氷'));
ok('A-5：牛乳 の 説明 は「ミルク とも 言います」（頻度 を 言いきらない）', /ミルク とも/.test(jq('q:n5c-para-2').why[1]) && !/おおい/.test(jq('q:n5c-para-2').why[1]));
const fr3 = T.SCENES.find(x => x.id === 'cd:cafe-friend-3');
ok('A-6：友だち の 手本 に「名前 ＋ は？」「何に する？」、こんど は の 手本 は ホット の 条件 どおり', fr3.say.model.some(m => /ゆいは？/.test(m)) && fr3.say.model.some(m => /{何\|なに}に する？/.test(m)) && fr3.use.model.every(m => /ホット|あたたかい/.test(m)));
ok('同じ 力：cd:cafe-friend-3 → cd:cafe-friend-2 → cd:cafe-friend（3世代）、cd:cafe-pref-2 → cd:cafe-pref', JSON.stringify(lin('cd:cafe-friend-3')) === JSON.stringify(['cd:cafe-friend-3', 'cd:cafe-friend-2', 'cd:cafe-friend']) && JSON.stringify(lin('cd:cafe-pref-2')) === JSON.stringify(['cd:cafe-pref-2', 'cd:cafe-pref']));
ok('A-7：持ち帰り の 並べる 問題 の 指示 に 短い 形 と ていねい な 形 の 両方', /店内\|てんない} です か/.test(T.REL.find(q => q.id === 'r:mochikaeri').prompt[1]) && /お{召\|め}し{上\|あ}がり/.test(T.REL.find(q => q.id === 'r:mochikaeri').prompt[1]));
ok('A-8：水 の 手本 は「一杯」と「お水 ください」、「ひとつ」は 使わない', (m => m.some(x => /一杯/.test(x)) && m.some(x => /お{水\|みず} ください/.test(x)) && !m.some(x => /ひと|一つ/.test(x)))(T.REL.find(q => q.id === 'r:mizu-ippai').model));
ok('A-9：n:again-2 の 評価 は そのまま、店員 には「もう一度 お願いします」が あんしん と 説明', gOf('n:again-2', 'もう一度') === 'best' && /あんしん/.test(nq('n:again-2').why[1]));
ok('追加：r:coffee-nomu-2 は のど が かわいた 文脈、cd:cafe-pref-2 の 説明 は ミルクだけ と 砂糖なし を 区別', /のど/.test(T.REL.find(q => q.id === 'r:coffee-nomu-2').stem) && /つたわりません/.test(T.SCENES.find(x => x.id === 'cd:cafe-pref-2').resp.why[1]));
done('qdata.test.js');
