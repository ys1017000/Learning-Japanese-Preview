// テスト 用 の 小さな 道具（アプリ の コード では ない）
let fails = 0, passes = 0;
function ok(name, cond, info) { if (cond) { passes++; console.log('  OK  ' + name); } else { fails++; console.log('  NG  ' + name + (info !== undefined ? '  ' + JSON.stringify(info).slice(0, 300) : '')); } }
function done(title) { console.log('\n' + title + '：' + passes + ' OK / ' + fails + ' NG'); process.exitCode = fails ? 1 : 0; return fails; }
// localStorage の まね（容量 の 上限 を 決めて、こえたら QuotaExceededError）
function fakeStorage(limitChars) {
  const m = new Map(); let failKeys = new Set();
  const size = () => { let n = 0; m.forEach((v, k) => { n += k.length + v.length; }); return n; };
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { v = String(v); if (failKeys.has(k)) { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; }
      const old = m.has(k) ? k.length + m.get(k).length : 0; if (limitChars && size() - old + k.length + v.length > limitChars) { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; } m.set(k, v); },
    removeItem: k => { m.delete(k); }, clear: () => m.clear(), key: i => Array.from(m.keys())[i] || null,
    get length() { return m.size; }, _fail(keys) { failKeys = new Set(keys || []); }, _size: size
  };
}
function perms(a) { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x].concat(p)))); return out; }
module.exports = { ok, done, fakeStorage, perms };
