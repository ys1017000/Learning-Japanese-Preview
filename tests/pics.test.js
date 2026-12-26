// 🖼️ ことばの絵（v134-p6）：コース の ことば と pics-data.js と pics/ の ファイル が あって いる か
//   node tests/pics.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const w = {}; w.window = w; w.document = { addEventListener() {}, querySelector() { return null; } }; w.localStorage = { getItem() { return null; }, setItem() {} }; w.console = console;
vm.createContext(w);
['level-data.js', 'kanji-data.js', 'course-data.js', 'course-data2.js', 'course-data3.js', 'course-data4.js', 'course-data5.js', 'pics-data.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), w, { filename: f }));
let ok = 0, ng = 0;
const t = (name, bad) => { if (!bad || !bad.length) { ok++; console.log('  OK ' + name); } else { ng++; console.log('  NG ' + name + '：' + bad.slice(0, 10).join(' / ')); } };
const words = [];
w.CJ_COURSE.UNITS.forEach(u => (u.lessons || []).forEach(l => (l.w || l.words || []).forEach(x => { if (Array.isArray(x)) words.push([x[0], x[3], u.id]); })));
const files = fs.readdirSync(path.join(root, 'pics')), set = new Set(files);
const P = w.CJ_PICS, J = w.CJ_PICS_JA, used = Object.values(P).concat(Object.values(J));
console.log('■ ことばの絵');
t('コース の ことば ' + words.length + '件 ぜんぶ に 絵 が ある', words.filter(x => !(J[x[0] + '|' + x[1]] || P[x[1]])).map(x => x.join(':')));
t('対応表 の ファイル が ぜんぶ ある', used.filter(f => !set.has(f + '.webp')));
t('使って いない 画像 が ない（' + files.length + '枚）', files.filter(f => !used.includes(f.replace(/\.webp$/, ''))));
t('ファイル名 は 英小文字・数字・_ だけ', files.filter(f => !/^[a-z0-9_]+\.webp$/.test(f)));
t('中身 は WebP、1枚 30KB 以下', files.filter(f => { const b = fs.readFileSync(path.join(root, 'pics', f)); return b.toString('latin1', 8, 12) !== 'WEBP' || b.length > 30720; }));
t('「かな|英語」の 上書き は コース に ある ことば', Object.keys(J).filter(k => !words.some(x => x[0] + '|' + x[1] === k)));
t('sw.js：pics-data.js を 先 に 保存、pics/ は 保存 して あれば それ を 使う', [/'pics-data\.js'/, /includes\('\/pics\/'\)/].filter(r => !r.test(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'))).map(String));
console.log('\n' + ok + ' OK / ' + ng + ' NG'); process.exit(ng ? 1 : 0);
