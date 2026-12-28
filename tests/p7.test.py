# 🧪 v134-p7：Can-do の「同じ 力」の 対応 表（何代 でも・二重 に 数えない・いちばん よい 評価・古い 記録 は そのまま）
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p7.test.py
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:600] if info is not None else ''))

FAKE_SPEAK = "CJ.speak=(k,s,onEnd)=>{ setTimeout(()=>onEnd&&onEnd(),5); return true; }; 0;"
# 記録 を つくる：[id, 技能, 結果, 旗]
REC = "(a)=>{ a.forEach(x=>CJ_REC.record(x[0], x[1], x[2], x[3]||0)); return true; }"
CLEAR = "()=>{ localStorage.removeItem('cj_rec'); CJ_REC._reset(); return true; }"

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={'width': 390, 'height': 844})
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{localStorage.clear(); localStorage.setItem('cj_prefs', JSON.stringify({lang:'ja',jaStyle:'kana',jaLevel:'kana',langPicked:true}));}")
    await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(800); await pg.evaluate(FAKE_SPEAK)
    H = await pg.evaluate("()=>CJ_REC.F.HINT"); EX = await pg.evaluate("()=>CJ_REC.F.EXAM")
    async def cd(i): return await pg.evaluate("i=>QK.cando(i)", i)
    async def reset(): await pg.evaluate(CLEAR)

    print('■ CD-1 今 の 対応 表：友だち の 場面（英訳 だけ 直した）')
    ok('cd:cafe-friend-2 は cd:cafe-friend に つながる', await pg.evaluate("()=>JSON.stringify(QK.lineage('cd:cafe-friend-2'))") == '["cd:cafe-friend-2","cd:cafe-friend"]')
    ok('v135-p1：cd:cafe-friend-3 は cd:cafe-friend-2 → cd:cafe-friend（3世代）、cd:cafe-pref-2 は cd:cafe-pref', await pg.evaluate("()=>JSON.stringify([QK.lineage('cd:cafe-friend-3'), QK.lineage('cd:cafe-pref-2')])") == '[["cd:cafe-friend-3","cd:cafe-friend-2","cd:cafe-friend"],["cd:cafe-pref-2","cd:cafe-pref"]]')
    ok('cd:cafe-here-2（手本 の 直し）は cd:cafe-here に つながる', await pg.evaluate("()=>JSON.stringify(QK.lineage('cd:cafe-here-2'))") == '["cd:cafe-here-2","cd:cafe-here"]')
    ok('表 に ない 場面 は つながない（自分 だけ）', await pg.evaluate("()=>CJ_TALK.SCENES.filter(s=>!CJ_TALK.SAME[s.id]).length===3 && CJ_TALK.SCENES.filter(s=>!CJ_TALK.SAME[s.id]).every(s=>QK.lineage(s.id).length===1)"))
    await reset()
    await pg.evaluate(REC, [['cd:cafe-friend', 'c:use', 'quick']])
    ok('前 の 版 で「別 の 場面 でも できた」→ 今 の 版 でも「別 の 場面 でも できた」', await cd('cd:cafe-friend-3') == 'use')
    ok('ほか の 場面 に は うつらない', await cd('cd:cafe-order') == 'none')
    await pg.reload(); await pg.wait_for_timeout(700); await pg.evaluate(FAKE_SPEAK)
    lab = await pg.evaluate("()=>{ const b=document.querySelector('[data-sc=\"cd:cafe-friend-3\"]'); return b ? b.innerText : ''; }")
    want = await pg.evaluate("()=>CJ.t('tk.cd.use')")
    ok('場面 の 一覧 の 表示 も 引きつぐ（' + lab.replace('\n', ' ')[:40] + '）', want in lab, [lab, want])
    # はじめて か どうか（ヒント を 開いて おく か）
    await pg.click('[data-sc="cd:cafe-friend-3"]'); await pg.wait_for_timeout(250); await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    hint = await pg.evaluate("()=>{ const s=CJ_TALK.sceneSteps(CJ_TALK.SCENES.find(x=>x.id==='cd:cafe-friend-3'), QK.evSame('cd:cafe-friend-3').length===0).find(q=>q.sk==='c:speak'); return s.hintOpen; }")
    ok('前 の 版 を やった 人 は「はじめて」に しない（ヒント を 開かない）', hint is False, hint)
    await pg.evaluate("()=>QK.stop()")
    await reset()
    hint = await pg.evaluate("()=>QK.evSame('cd:cafe-friend-3').length===0")
    ok('どちら の 版 も やって いない → はじめて（ヒント を 開く）', hint is True)

    print('\n■ CD-2 何代 も の 対応（a → b → c）と、とちゅう で 力 が 変わった とき')
    await pg.evaluate("""()=>QK.addSame({
      'cd:t-c': {of:'cd:t-b', v:'x', why:'en'}, 'cd:t-b': {of:'cd:t-a', v:'x', why:'typo'},
      'cd:t-e': {of:'cd:t-d', v:'x', why:'grades'},
      'cd:t-h': {of:'cd:t-g', v:'x', why:'en'}, 'cd:t-g': {of:'cd:t-f', v:'x', why:'answer'},
      'cd:t-p': {of:'cd:t-q', v:'x', why:'en'}, 'cd:t-q': {of:'cd:t-p', v:'x', why:'en'} })""")
    ok('3代：c → b → a と さかのぼる', await pg.evaluate("()=>JSON.stringify(QK.lineage('cd:t-c'))") == '["cd:t-c","cd:t-b","cd:t-a"]')
    await reset(); await pg.evaluate(REC, [['cd:t-a', 'c:use', 'quick']])
    ok('いちばん 古い a で できた → c も「できた」、まん中 の b も', await cd('cd:t-c') == 'use' and await cd('cd:t-b') == 'use')
    ok('古い 方 から 新しい 方 へ だけ 引きつぐ（a は c の 記録 を 見ない）', await pg.evaluate("()=>JSON.stringify(QK.lineage('cd:t-a'))") == '["cd:t-a"]')
    await reset(); await pg.evaluate(REC, [['cd:t-c', 'c:use', 'quick']])
    ok('新しい c で できた → 古い a は「まだ」のまま', await cd('cd:t-a') == 'none')
    await reset(); await pg.evaluate(REC, [['cd:t-d', 'c:use', 'quick']])
    ok('力 が 変わった（why が 表示 だけ で ない）→ つながない（「まだ」）', await cd('cd:t-e') == 'none' and await pg.evaluate("()=>QK.lineage('cd:t-e').length") == 1)
    await reset(); await pg.evaluate(REC, [['cd:t-f', 'c:use', 'quick'], ['cd:t-g', 'c:speak', 'quick']])
    ok('h → g は 表示 だけ、g → f は 力 が 変わった：h は g まで（f の「別 の 場面」は 入らず「自分 で できた」）', await cd('cd:t-h') == 'self' and await pg.evaluate("()=>JSON.stringify(QK.lineage('cd:t-h'))") == '["cd:t-h","cd:t-g"]')
    ok('輪 に なって いても 止まる', await pg.evaluate("()=>QK.lineage('cd:t-p').length") == 2 and await cd('cd:t-p') == 'none')

    print('\n■ CD-3 評価 の 優先：30日 の 中 で いちばん よい もの（古い 版 か 新しい 版 か で 決めない）')
    cases = [
      ('古い 版 で 別 の 場面 も できた ＋ 新しい 版 で 言えなかった → 別 の 場面 でも できた', [['cd:t-a', 'c:use', 'quick'], ['cd:t-c', 'c:speak', 'not']], 'use'),
      ('古い 版 で ヒント ＋ 新しい 版 で 自分 で できた → 自分 で できた', [['cd:t-a', 'c:speak', 'quick', H], ['cd:t-c', 'c:speak', 'think']], 'self'),
      ('新しい 版 で ヒント ＋ 古い 版 で 自分 で できた → 自分 で できた', [['cd:t-c', 'c:speak', 'quick', H], ['cd:t-a', 'c:speak', 'alt']], 'self'),
      ('どちら も 聞く・選ぶ だけ → やってみた', [['cd:t-a', 'c:know', 'ok'], ['cd:t-c', 'c:recall', 'ok']], 'tried'),
      ('古い 版 の 試験 モード の 回答 は 入れない', [['cd:t-a', 'c:use', 'quick', EX]], 'none'),
    ]
    for name, recs, want in cases:
      await reset(); await pg.evaluate(REC, recs); got = await cd('cd:t-c')
      ok(name, got == want, [got, want])
    same = []
    for name, recs, want in cases:
      await reset(); await pg.evaluate(REC, [['cd:t-z', r[1], r[2]] + r[3:] for r in recs]); same.append(await cd('cd:t-z') == want)
    ok('…上 の 5つ を 1つ の id（つながり なし）で やって も 同じ 結果', all(same), same)

    print('\n■ CD-4 二重 に 数えない・古い 記録 は 書きかえない')
    await reset()
    await pg.evaluate(REC, [['cd:t-a', 'c:speak', 'quick'], ['cd:t-b', 'c:speak', 'think'], ['cd:t-c', 'c:use', 'quick'], ['cd:t-c', 'c:know', 'ok']])
    r = await pg.evaluate("()=>({same:QK.evSame('cd:t-c').length, all:CJ_REC.load().ev.length, sp:QK.evSame('cd:t-c','c:speak').length, st:QK.stats(['c:speak','c:use','c:know'])})")
    ok('つながる 回答 は 1つ ずつ（4つ の 記録 → 4つ、技能 で しぼる と 2つ）', r['same'] == 4 == r['all'] and r['sp'] == 2, r)
    ok('正答率 など の 集計（技能 ごと）は 対応 表 で 増えない（客観 1、自己評価 3）', r['st'] == {'n': 1, 'ok': 1, 'self': 3}, r['st'])
    before = await pg.evaluate("()=>localStorage.getItem('cj_rec')")
    await pg.evaluate("()=>{ for (let i=0;i<5;i++){ QK.cando('cd:t-c'); QK.cando('cd:cafe-friend-2'); QK.evSame('cd:t-c'); } }")
    after = await pg.evaluate("()=>localStorage.getItem('cj_rec')")
    ok('Can-do を 何回 出して も cj_rec は 1文字 も 変わらない', before == after)
    items = await pg.evaluate("()=>Object.keys(CJ_REC.load().items).sort()")
    ok('記録 は それぞれ の id の まま（古い id の 項目 を 新しい id に 移さない）', items == ['cd:t-a|c:speak', 'cd:t-b|c:speak', 'cd:t-c|c:know', 'cd:t-c|c:use'], items)

    print('\n■ CD-5 30日 より 前 の 記録（集計 ずみ）')
    await reset()
    await pg.evaluate(REC, [['cd:cafe-friend', 'c:speak', 'quick']])
    await pg.evaluate("()=>{ const r=CJ_REC.load(); r.ev=r.ev.filter(e=>e[2]!=='cd:cafe-friend'); CJ_REC.save(r); return true; }")
    ok('前 の 版 に 集計 だけ が 残る、今 の 版 は 何も ない →「わかりません」（推定 しない）', await cd('cd:cafe-friend-2') == 'old')
    await pg.evaluate(REC, [['cd:cafe-friend-2', 'c:know', 'ok']])
    ok('今 の 版 で 30日 以内 に 答えた → その 回答 から（やってみた）', await cd('cd:cafe-friend-2') == 'tried')

    print('\n■ CD-6 バックアップ 8 で ほか の 端末 へ：同じ Can-do')
    await reset(); await pg.evaluate(REC, [['cd:cafe-friend', 'c:use', 'quick']])
    bk = await pg.evaluate("()=>CJ.buildBackup()")
    ctx2 = await b.new_context(viewport={'width': 390, 'height': 844}); pg2 = await ctx2.new_page()
    await pg2.goto(BASE + 'index.html'); await pg2.wait_for_timeout(3000)
    await pg2.goto(BASE + 'talk.html'); await pg2.wait_for_timeout(800)
    r = await pg2.evaluate("bk=>{ CJ.importBackup(JSON.stringify(bk), 'replace'); CJ_REC._reset(); return QK.cando('cd:cafe-friend-2'); }", bk)
    ok('読みこんだ 端末 でも「別 の 場面 でも できた」', r == 'use', r)
    await ctx2.close()
    ok('ページ の エラー 0', not errs, errs[:3])
    await b.close()
  print(f'\np7.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
