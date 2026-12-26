# 🧪 v134-p8：p7 の 実機 NG の 再発 防止（絵 の 位置・会話 の 指示 と ヒント・結果 の 数・戻る・並べる・英語 モード）
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p8.test.py
# 確かめられない こと：Android の Chrome の「タップ なし の 履歴 を とばす」動き そのもの（自動 の ブラウザ では 起きない）、実機、本物 の 音声
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:600] if info is not None else ''))

FAKE_SPEAK = "CJ.speak=(k,s,onEnd)=>{ setTimeout(()=>onEnd&&onEnd(),5); return true; }; 0;"
SPY = "window.__rec=[]; const _r=CJ_REC.record; CJ_REC.record=function(i,s,r,f){const x=_r.apply(this,arguments); window.__rec.push([i,s,r,f||0]); return x;}; 0;"
RECTS = "()=>[...document.querySelectorAll('main .co-opt, main .co-pair, main .co-mword, main .co-bigpic, main .co-imgbox, main [data-quit]')].map(e=>{const r=e.getBoundingClientRect(); return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];})"

async def fresh(b, prefs=None, nosw=False):
  # nosw：service worker を 止める（絵 の 読みこみ を おそく・失敗 に する ため。SW の 中 の 取りに行き は ページ の route で 止められない）
  ctx = await b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block') if nosw else await b.new_context(viewport={'width': 390, 'height': 844})
  pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
  await pg.evaluate("p=>{localStorage.clear(); localStorage.setItem('cj_prefs',JSON.stringify(Object.assign({lang:'ja',jaStyle:'kana',jaLevel:'kana',langPicked:true},p||{})));}", prefs)
  dlg = []; mode = ['dismiss']
  async def on_dlg(d):
    dlg.append(d.message); await (d.accept() if mode[0] == 'accept' else d.dismiss())
  pg.on('dialog', lambda d: asyncio.ensure_future(on_dlg(d)))
  return ctx, pg, errs, dlg, mode

async def play(pg, stop_at=None, self_r='quick'):
  n = 0
  for _ in range(30):
    st = await pg.evaluate("()=>({end:!!document.querySelector('.co-end'), card:!!document.querySelector('.qk-card'), play:!!document.querySelector('[data-qk-play]'), tile:!!document.querySelector('[data-qk-tile]'), self:!!document.querySelector('[data-qk-self]')})")
    if st['end'] or not st['card'] or (stop_at is not None and n >= stop_at): break
    if st['play']: await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()")
    if st['tile']: await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); document.querySelector('[data-qk-check]').click(); }")
    elif st['self']: await pg.evaluate("r=>document.querySelector('[data-qk-self=\"'+r+'\"]').click()", self_r)
    else: await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()")
    await pg.wait_for_timeout(120); await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(120)
    n += 1
  return n

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    print('■ I-1 コース の 絵：読みこみ が おそい・失敗・キャッシュ でも 画面 が 動かない（絵 と 代わり の 絵文字 は 同じ 四角）')
    lessons = ['u8|l1', 'u8|l2', 'u7|l1', 'u12|l1', 'u13|l1', 'u19|l1']
    sizes = {}
    for net in ['normal', 'slow', 'fail', 'slowfail']:   # slowfail：しばらく 待って から 読めない（前 は ここ で 画面 が 動いた）
      ctx, pg, errs, dlg, mode = await fresh(b, nosw=(net != 'normal'))
      if net == 'slow':
        async def slow(route): await asyncio.sleep(1.2); await route.continue_()
        await pg.route('**/pics/**', slow)
      if net == 'fail': await pg.route('**/pics/**', lambda r: asyncio.ensure_future(r.abort()))
      if net == 'slowfail':
        async def slowfail(route): await asyncio.sleep(1.0); await route.abort()
        await pg.route('**/pics/**', slowfail)
      await pg.goto(BASE + 'course.html'); await pg.wait_for_timeout(700)
      await pg.evaluate("()=>{CJ_COURSE.UNITS.forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3)); CJ.courseSave(u.id+'.t',3)})}")
      moved = []; nbox = 0; boxes = []
      for ls in lessons:
        await pg.goto('about:blank'); await pg.goto(BASE + 'course.html#go=' + ls); await pg.wait_for_timeout(500)
        if not await pg.evaluate("()=>!!document.querySelector('.co-q')"): moved.append([ls, 'no start']); continue
        for step in range(4):
          if await pg.evaluate("()=>!!document.querySelector('[data-goq]')"): await pg.click('[data-goq]')
          await pg.wait_for_timeout(30)
          a = await pg.evaluate(RECTS)
          await pg.wait_for_timeout(1700)
          c = await pg.evaluate(RECTS)
          nbox += await pg.evaluate("()=>document.querySelectorAll('main .co-imgbox').length")
          boxes += await pg.evaluate("()=>[...document.querySelectorAll('main .co-imgbox')].map(e=>{const r=e.getBoundingClientRect(); return (e.closest('.co-bigpic')?'big':e.closest('.co-pair')?'pair':e.closest('.co-pic.big')?'pbig':'s')+':'+Math.round(r.width)+'x'+Math.round(r.height)+(e.classList.contains('err')?':e':'');})")
          if a != c: moved.append([ls, step, a[:3], c[:3]])
          # 次 の 問題 へ（選ぶ 問題 なら 1つ 選んで 次 へ。ほか の 形 は そこ で やめる）
          if not await pg.evaluate("()=>{ const o=document.querySelector('main button[data-opt]'); if(!o) return false; o.click(); return true; }"): break
          await pg.wait_for_timeout(150)
          await pg.evaluate("()=>{ const n=document.querySelector('[data-next]'); n&&n.click(); const f=document.querySelector('.fs-next'); f&&f.click(); }"); await pg.wait_for_timeout(150)
      kinds = {}
      for x in boxes:
        k = x.split(':')[0]; kinds.setdefault(k, set()).add(x.split(':')[1])
      sizes[net] = {k: sorted(v) for k, v in kinds.items()}
      ok(net + '：絵 の ある 問題 で、出た すぐ と 1.7秒 後 で 位置 が 同じ（' + str(nbox) + ' 個 の 絵）', nbox >= 6 and not moved, moved[:3])
      if net in ('fail', 'slowfail'): ok(net + '：読めない 絵 は 同じ 四角 の 中 の 絵文字 に なる', all(x.endswith(':e') for x in boxes) and len(boxes) > 0, boxes[:5])
      ok(net + '：エラー 0', not errs, errs[:3])
      await ctx.close()
    ok('絵 の 四角 の 大きさ は 読みこみ の ぐあい で かわらない（ふつう・おそい・失敗・おそく 失敗 で 同じ）', sizes['normal'] == sizes['slow'] == sizes['fail'] == sizes['slowfail'], sizes)

    print('\n■ T-1 会話 の 話す 問題：指示 と 手本 を 分ける、手本 は はじめ から 出さない、答えたあと に 出す')
    ctx, pg, errs, dlg, mode = await fresh(b, {'lang': 'en'})
    await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(700); await pg.evaluate(SPY + FAKE_SPEAK)
    bad = []
    for sc in await pg.evaluate("()=>CJ_TALK.SCENES.map(s=>s.id)"):
      await pg.evaluate("s=>{ window.__rec=[]; QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(CJ_TALK.SCENES.find(x=>x.id===s), true).filter(q=>q.type==='say'), onEnd:()=>{}}); }", sc)
      for i in range(2):
        await pg.wait_for_timeout(120)
        r = await pg.evaluate("""()=>{ const q=QK.cur, h=document.querySelector('.qk-hint');
          return { prompt:document.querySelector('.qk-prompt').innerText, chips:[...document.querySelectorAll('.qk-chip')].map(c=>c.innerText), hint:h?h.hidden:null, models:!!document.querySelector('.qk-models'), m:q.model }; }""")
        leak = any(m.replace(' ', '') in r['prompt'].replace(' ', '') for m in r['m'])
        if i == 1: await pg.evaluate("()=>document.querySelector('[data-qk-hint]').click()")
        await pg.evaluate("()=>document.querySelector('[data-qk-self=\"think\"]').click()"); await pg.wait_for_timeout(120)
        after = await pg.evaluate("()=>({models:!!document.querySelector('.qk-models'), txt:(document.querySelector('.qk-models')||{}).innerText||''})")
        if not (len(r['chips']) == 2 and r['hint'] is True and not r['models'] and not leak and after['models']): bad.append([sc, i, r, after])
        await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }")
      recs = await pg.evaluate("()=>window.__rec")
      if not (len(recs) == 2 and recs[0][3] == 0 and recs[1][3] != 0): bad.append([sc, 'flags', recs])
    ok('6場面 × 話す 2問：相手・ていねいさ の 目じるし、ヒント は 閉じて いる（はじめて でも）、指示 に 手本 なし、答えたあと「しぜん な 言い方」', not bad, bad[:2])
    ok('ヒント を 開かない → 旗 なし、開いた → HINT の 旗（Can-do の きまり は 前 と 同じ）', not [x for x in bad if x[1] == 'flags'])
    await pg.evaluate("()=>QK.stop()")
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ T-2 結果 の 数：表 の 数 が 実際 の 答え と 合う（6場面 × 通常・まちがい・途中 で やめる・再挑戦）')
    ctx, pg, errs, dlg, mode = await fresh(b, {'lang': 'en'})
    await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(700); await pg.evaluate(FAKE_SPEAK)
    bad = []
    for sc in await pg.evaluate("()=>CJ_TALK.SCENES.map(s=>s.id)"):
      for case in ['normal', 'wrong', 'retry']:
        await pg.evaluate("s=>{ QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(CJ_TALK.SCENES.find(x=>x.id===s), false), onEnd:()=>{}}); }", sc)
        await pg.wait_for_timeout(80)
        for i in range(4):
          st = await pg.evaluate("()=>({play:!!document.querySelector('[data-qk-play]'), self:!!document.querySelector('[data-qk-self]')})")
          if st['play']: await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()")
          if st['self']: await pg.evaluate("w=>document.querySelector('[data-qk-self=\"'+(w?'not':'quick')+'\"]').click()", case == 'wrong')
          else: await pg.evaluate("w=>{ const q=QK.cur; const good=q.ok||[q.ans]; let k=q.ans; if(w){ for(let j=0;j<q.opts.length;j++) if(!good.includes(j)){k=j;break;} } document.querySelector('[data-qk-o=\"'+k+'\"]').click(); }", case != 'normal')
          await pg.wait_for_timeout(100); await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(100)
        if case == 'retry':
          await pg.click('[data-qk-retry]'); await pg.wait_for_timeout(120); await play(pg)
        r = await pg.evaluate("""()=>{ const e=document.querySelector('.co-end'); if(!e) return null; const s=JSON.parse(e.dataset.qkSum);
          const rows=[...e.querySelectorAll('.qk-sumt tr')].map(tr=>tr.innerText.replace(/\\s+/g,' ')); return {s, rows, big:(e.querySelector('.score-big')||{}).innerText}; }""")
        if not r: bad.append([sc, case, 'no end']); continue
        s = r['s']; exp_all = 2 if case == 'retry' else 4
        good = (r['rows'][0].endswith('%d / %d' % (s['all'], exp_all)) and s['all'] == exp_all and s['n'] + s['self'] == s['all']
          and r['big'].replace(' ', '') == '%d/%d' % (s['ok'] + s['selfGood'], s['all']))   # v134-p9：大きい 数 は できた ／ 答えた
        if case == 'normal': good = good and s['ok'] == 2 and s['selfGood'] == 2
        if case == 'wrong': good = good and s['ok'] == 0 and s['selfGood'] == 0
        if case == 'retry': good = good and s['retry'] and s['n'] == 2
        if not good: bad.append([sc, case, r])
    ok('18通り：「こたえた もんだい a / n」・選ぶ・話す・台本 の 数 が 実際 と 合う、再挑戦 は まちがえた 2問', not bad, bad[:2])
    await pg.evaluate("()=>QK.stop()")
    await ctx.close()

    print('\n■ B-1 会話 の 戻る：確認 の とき に 履歴 を 足さない（Android の とばし を 防ぐ）、入口 ごと の 戻り先')
    for entry in ['home', 'direct', 'reload']:
      ctx, pg, errs, dlg, mode = await fresh(b)
      if entry == 'home':
        await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ location.href='talk.html'; }"); await pg.wait_for_timeout(900)
        await pg.click('[data-sc="cd:cafe-friend-2"]'); await pg.wait_for_timeout(300)
      else:
        await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(300)
        await pg.goto(BASE + 'talk.html#scene=cd%3Acafe-friend-2'); await pg.wait_for_timeout(800)
      await pg.evaluate(FAKE_SPEAK); await pg.click('[data-go]'); await pg.wait_for_timeout(250)
      await play(pg, stop_at=2)
      if entry == 'reload':
        await pg.reload(); await pg.wait_for_timeout(900); await pg.evaluate(FAKE_SPEAK)
        r = await pg.evaluate("()=>({run:!!document.querySelector('.qk-card'), scene:!!document.querySelector('[data-go]'), hash:location.hash})")
        ok('reload：練習 の 途中 で 読みこみ 直し → 場面 の 画面（練習 は 出さない）', not r['run'] and r['scene'], r)
        await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg, stop_at=2)
      h0 = await pg.evaluate("()=>history.length")
      dlg.clear(); mode[0] = 'dismiss'; await pg.go_back(); await pg.wait_for_timeout(500)
      r1 = await pg.evaluate("()=>({len:history.length, run:!!document.querySelector('.qk-card'), hash:location.hash, st:history.state&&history.state.v})")
      await pg.go_back(); await pg.wait_for_timeout(500)
      r2 = await pg.evaluate("()=>({len:history.length, run:!!document.querySelector('.qk-card'), hash:location.hash})")
      ok(entry + '：途中 で 戻る →「やめない」を 2回 → 練習 の まま、履歴 の 数 は 増えない（' + str(h0) + '）', len(dlg) == 2 and r1['run'] and r2['run'] and r1['len'] == h0 and r2['len'] == h0 and r1['hash'] == '#run', [dlg, r1, r2, h0])
      mode[0] = 'accept'; await pg.go_back(); await pg.wait_for_timeout(600)
      r3 = await pg.evaluate("()=>({path:location.pathname, scene:!!document.querySelector('[data-go]'), run:!!document.querySelector('.qk-card')})")
      ok(entry + '：「やめる」→ 場面 の 画面（ホーム まで 行かない）', len(dlg) == 3 and r3['path'].endswith('talk.html') and r3['scene'] and not r3['run'], [dlg, r3])
      await pg.go_back(); await pg.wait_for_timeout(700)
      r4 = await pg.evaluate("()=>({path:location.pathname, list:document.querySelectorAll('[data-sc]').length})")
      if entry == 'home': ok('home：もう一度 戻る → 場面 の 一覧', r4['path'].endswith('talk.html') and r4['list'] == 6, r4)
      else: ok(entry + '：場面 に じか に 来た → もう一度 戻る → 前 の ページ（会話 の 中 で 止まらない）', not r4['path'].endswith('talk.html') or r4['list'] == 6, r4)
      ok(entry + '：エラー 0', not errs, errs[:3])
      await ctx.close()
    ctx, pg, errs, dlg, mode = await fresh(b)
    await pg.goto(BASE + 'talk.html#scene=cd%3Acafe-pay'); await pg.wait_for_timeout(800); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg)
    dlg.clear(); await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({scene:!!document.querySelector('[data-go]'), end:!!document.querySelector('.co-end')})")
    ok('終わった あと の 戻る → 確認 なし で 場面', not dlg and r['scene'] and not r['end'], [dlg, r])
    # JLPT も 同じ
    await pg.goto(BASE + 'jlpt.html'); await pg.wait_for_timeout(700); await pg.evaluate(FAKE_SPEAK)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-sec]'); b&&b.click(); }"); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{ const q=QK.cur; const s=document.querySelector('[data-qk-script]'); s&&s.click(); document.querySelector('[data-qk-o=\"'+q.ans+'\"]').click(); }"); await pg.wait_for_timeout(150)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    h0 = await pg.evaluate("()=>history.length"); dlg.clear(); mode[0] = 'dismiss'; await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({len:history.length, run:!!document.querySelector('.qk-card')})")
    ok('JLPT：途中 で 戻る →「やめない」→ 練習 の まま、履歴 は 増えない', len(dlg) == 1 and r['run'] and r['len'] == h0, [dlg, r, h0])
    # コース（共通 の 画面 スタック）も 同じ
    await pg.goto(BASE + 'course.html'); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{CJ_COURSE.UNITS.slice(0,CJ_COURSE.UNITS.findIndex(u=>u.id==='u9')).forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3)); CJ.courseSave(u.id+'.t',3)})}")
    await pg.goto(BASE + 'course.html'); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>document.querySelector('[data-start=\"u9|l1\"]').click()"); await pg.wait_for_timeout(400)
    for _ in range(6):
      if await pg.evaluate("()=>!!document.querySelector('[data-goq]')"): await pg.click('[data-goq]'); await pg.wait_for_timeout(150)
      if await pg.evaluate("()=>{ const o=document.querySelector('main button[data-opt]'); if(!o) return false; o.click(); return true; }"): break
    await pg.wait_for_timeout(200)
    h0 = await pg.evaluate("()=>history.length"); dlg.clear(); mode[0] = 'dismiss'; await pg.go_back(); await pg.wait_for_timeout(500)
    await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({len:history.length, q:!!document.querySelector('.co-q')})")
    ok('コース：途中 で 戻る →「やめない」2回 → レッスン の まま、履歴 は 増えない', len(dlg) == 2 and r['q'] and r['len'] == h0, [dlg, r, h0])
    mode[0] = 'accept'; await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({q:!!document.querySelector('.co-q'), path:location.pathname})")
    ok('コース：「やめる」→ ユニット の 地図', not r['q'] and r['path'].endswith('course.html'), r)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ R-1 関連 表現：並べる 問題 の 入口、片 を 1つ ずつ もどす、全部 消す、同じ 字 の 片、2回 押し')
    ctx, pg, errs, dlg, mode = await fresh(b, {'lang': 'en'})
    await pg.goto(BASE + 'talk.html#rel'); await pg.wait_for_timeout(700); await pg.evaluate(SPY + FAKE_SPEAK)
    btn = await pg.evaluate("()=>{ const b=document.querySelector('[data-tilego]'); return b ? b.innerText : null; }")
    ok('関連 表現 の タブ に「ぶん を ならべる」の 入口（3問）', btn is not None and '3' in btn, btn)
    await pg.click('[data-tilego]'); await pg.wait_for_timeout(300)
    types = []
    for i in range(3):
      types.append(await pg.evaluate("()=>QK.cur.type"))
      if i == 0:
        await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].slice(0,2).forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); }"); await pg.wait_for_timeout(80)
        r0 = await pg.evaluate("()=>({built:QK.cur.orders[0].slice(0,2), n:document.querySelectorAll('[data-qk-unb]').length})")
        await pg.evaluate("()=>document.querySelector('[data-qk-unb=\"0\"]').click()"); await pg.wait_for_timeout(80)
        r1 = await pg.evaluate("()=>{ const q=QK.cur; return { n:document.querySelectorAll('[data-qk-unb]').length, back:!document.querySelector('[data-qk-tile=\"'+q.orders[0][0]+'\"]').disabled, still:document.querySelector('[data-qk-tile=\"'+q.orders[0][1]+'\"]').disabled }; }")
        ok('作った 片 を 押す → その 片 だけ もどる（ほか の 片 は そのまま）', r0['n'] == 2 and r1 == {'n': 1, 'back': True, 'still': True}, [r0, r1])
        await pg.click('[data-qk-clear]'); await pg.wait_for_timeout(80)
        ok('「消す」で 全部 もどる', await pg.evaluate("()=>document.querySelectorAll('[data-qk-unb]').length===0 && [...document.querySelectorAll('[data-qk-tile]')].every(b=>!b.disabled)"))
      await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); const c=document.querySelector('[data-qk-check]'); c.click(); c.click(); }")
      await pg.wait_for_timeout(120)
      if i == 0: ok('答えた あと は 片 を もどせない', await pg.evaluate("()=>[...document.querySelectorAll('[data-qk-unb]')].every(b=>b.disabled)"))
      await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(120)
    recs = await pg.evaluate("()=>window.__rec")
    ok('3問 とも 並べる 問題、✔ を 2回 押して も 記録 は 1問 1つ', types == ['tiles'] * 3 and len(recs) == 3, [types, recs])
    # 同じ 字 の 片
    await pg.evaluate("""()=>{ QK.run({box:document.getElementById('tkBox'), list:[{ id:'r:test-dup', type:'tiles', tgt:'c000011', sk:'c:build', prompt:['x','x'], en:'x', pieces:['ねこ','の','の','ほん'], orders:[[0,1,3,2]] }], onEnd:()=>{} }); }""")
    await pg.wait_for_timeout(100)
    await pg.evaluate("()=>{ ['0','1','2'].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); document.querySelector('[data-qk-unb=\"1\"]').click(); }"); await pg.wait_for_timeout(80)
    r = await pg.evaluate("()=>({b1:document.querySelector('[data-qk-tile=\"1\"]').disabled, b2:document.querySelector('[data-qk-tile=\"2\"]').disabled, n:document.querySelectorAll('[data-qk-unb]').length})")
    ok('同じ 字（の・の）の 片：押した 方 の 片（番号）だけ もどる', r == {'b1': False, 'b2': True, 'n': 2}, r)
    await pg.evaluate("()=>QK.stop()")
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ E-1 英語 モード：場面 の 題・説明 の 漢字 の ふりがな、3つ の 表示 × 4つ の 色')
    for pref in [{'lang': 'en'}, {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana'}, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji'}]:
      for theme in ['night', 'pink', 'matcha', 'sky']:
        ctx, pg, errs, dlg, mode = await fresh(b, dict(pref, theme=theme, themePicked=True))
        await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(600)
        r = await pg.evaluate("()=>[...document.querySelectorAll('[data-sc]')].map(b=>({i:b.querySelector('span').innerText.trim(), t:b.querySelector('b').innerText.trim()}))")
        ok(pref.get('jaLevel', 'en') + '・' + theme + '：6場面 すべて に アイコン と 題', len(r) == 6 and all(x['i'] and x['t'] for x in r), r)
        if theme == 'night':
          await pg.click('[data-sc="cd:cafe-here-2"]'); await pg.wait_for_timeout(300)
          h = await pg.evaluate("()=>document.querySelector('#tkBox h2').innerText")
          ok(pref.get('jaLevel', 'en') + '：場面 の 画面 の 題', len(h) > 3, h)
        await ctx.close()
    ctx, pg, errs, dlg, mode = await fresh(b, {'lang': 'en'})
    await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(600); await pg.evaluate(FAKE_SPEAK)
    await pg.evaluate("()=>{ QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(CJ_TALK.SCENES.find(x=>x.id==='cd:cafe-here-2'), false).slice(1,2), onEnd:()=>{}}); }")
    await pg.wait_for_timeout(100); await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()"); await pg.wait_for_timeout(150)
    w = await pg.evaluate("()=>{ const e=document.querySelector('.qk-why'); return e ? e.innerHTML : ''; }")
    ok('英語 の 説明 の 中 の 漢字（店内）に ふりがな', '<ruby>店内<rt>てんない</rt></ruby>' in w, w[:200])
    await pg.evaluate("()=>QK.stop()")
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()
    await b.close()
  print(f'\np8.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
