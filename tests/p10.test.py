# 🧪 v135-p1：🍽️ 食べもの（u8・s4）の テーマ と ☕ カフェ の 小修正（N5-NEXT §5–6）
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p10.test.py
# 確かめられない こと：本物 の 声・マイク・iPhone／Android の 実機（にせ の 読み上げ で 動かす）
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
LANGS = [('en', {'lang': 'en', 'langPicked': True}), ('kana', {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana', 'langPicked': True}), ('kanji', {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji', 'langPicked': True})]

async def fresh(b, prefs=None, vw=390, vh=844, sw=True):
  ctx = await (b.new_context(viewport={'width': vw, 'height': vh}) if sw else b.new_context(viewport={'width': vw, 'height': vh}, service_workers='block'))
  pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000 if sw else 600)
  await pg.evaluate("p=>{localStorage.clear(); localStorage.setItem('cj_prefs',JSON.stringify(p||{lang:'en',langPicked:true}));}", prefs)
  dlg = []; mode = ['dismiss']
  async def on_dlg(d):
    dlg.append(d.message); await (d.accept() if mode[0] == 'accept' else d.dismiss())
  pg.on('dialog', lambda d: asyncio.ensure_future(on_dlg(d)))
  return ctx, pg, errs, dlg, mode

async def go(pg, url, wait=700):
  await pg.goto('about:blank'); await pg.goto(BASE + url); await pg.wait_for_timeout(wait)

async def play(pg, stop_at=None, self_r='quick', hint_at=None):
  n = 0
  for _ in range(40):
    st = await pg.evaluate("()=>({end:!!document.querySelector('.co-end'), card:!!document.querySelector('.qk-card'), play:!!document.querySelector('[data-qk-play]'), tile:!!document.querySelector('[data-qk-tile]'), self:!!document.querySelector('[data-qk-self]')})")
    if st['end'] or not st['card'] or (stop_at is not None and n >= stop_at): break
    if st['play']:   # 聞いて から 答える（台本 だけ 見て 答えた ときは 記録 しない きまり）
      await pg.evaluate("()=>document.querySelector('[data-qk-play]').click()")
      await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)
    if st['tile']: await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); document.querySelector('[data-qk-check]').click(); }")
    elif st['self']:
      if hint_at is not None and n == hint_at: await pg.evaluate("()=>{ const h=document.querySelector('[data-qk-hint]'); h&&h.click(); }")
      await pg.evaluate("r=>document.querySelector('[data-qk-self=\"'+r+'\"]').click()", self_r)
    else: await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()")
    await pg.wait_for_timeout(110); await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(110)
    n += 1
  return n

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    print('■ F-1 URL：前 の URL は カフェ の まま、?t=food で 食べもの、知らない テーマ は カフェ')
    ctx, pg, errs, dlg, mode = await fresh(b)
    rows = []
    for url in ['talk.html', 'talk.html#cafe', 'talk.html#rel', 'talk.html?t=food', 'talk.html?t=food#rel', 'talk.html?t=xyz', 'talk.html#scene=cd%3Afood-cant', 'talk.html#scene=cd%3Acafe-pay', 'talk.html#scene=cd%3Anone']:
      await go(pg, url)
      rows.append(await pg.evaluate("u=>({u, url:location.pathname.split('/').pop()+location.search+location.hash, sc:[...document.querySelectorAll('[data-sc]')].map(b=>b.dataset.sc), go:!!document.querySelector('[data-go]'), relgo:!!document.querySelector('[data-relgo]'), h1:(document.querySelector('h1,h2')||{}).innerText||'', th:[...document.querySelectorAll('[data-th].on')].map(b=>b.dataset.th)})", url))
    R = {r['u']: r for r in rows}
    ok('talk.html・#cafe → カフェ の 6場面（URL に ?t は つかない）', all(len(R[u]['sc']) == 6 and R[u]['sc'][0] == 'cd:cafe-order' and '?t' not in R[u]['url'] for u in ['talk.html', 'talk.html#cafe']), [R['talk.html'], R['talk.html#cafe']])
    ok('talk.html#rel → カフェ の 関連 表現（前 の URL の まま）', R['talk.html#rel']['relgo'] and R['talk.html#rel']['th'] == ['cafe'], R['talk.html#rel'])
    ok('talk.html?t=food → 食べもの の 6場面、テーマ の ボタン は 🍽️', len(R['talk.html?t=food']['sc']) == 6 and all(s.startswith('cd:food-') for s in R['talk.html?t=food']['sc']) and R['talk.html?t=food']['th'] == ['food'], R['talk.html?t=food'])
    ok('talk.html?t=food#rel → 食べもの の 関連 表現', R['talk.html?t=food#rel']['relgo'] and R['talk.html?t=food#rel']['th'] == ['food'] and R['talk.html?t=food#rel']['url'] == 'talk.html?t=food#rel', R['talk.html?t=food#rel'])
    ok('知らない テーマ（?t=xyz）→ カフェ、URL も カフェ に なおる', R['talk.html?t=xyz']['sc'][:1] == ['cd:cafe-order'] and R['talk.html?t=xyz']['url'] == 'talk.html#cafe', R['talk.html?t=xyz'])
    ok('#scene=cd:food-cant（?t なし）→ 食べもの の 場面 が 開き、URL は ?t=food#scene=…', R['talk.html#scene=cd%3Afood-cant']['go'] and R['talk.html#scene=cd%3Afood-cant']['url'].startswith('talk.html?t=food#scene='), R['talk.html#scene=cd%3Afood-cant'])
    ok('#scene=cd:cafe-pay（前 の URL）→ カフェ の 場面', R['talk.html#scene=cd%3Acafe-pay']['go'] and '?t' not in R['talk.html#scene=cd%3Acafe-pay']['url'], R['talk.html#scene=cd%3Acafe-pay'])
    ok('ない 場面（#scene=cd:none）→ カフェ の 一覧（エラー なし）', R['talk.html#scene=cd%3Anone']['sc'][:1] == ['cd:cafe-order'], R['talk.html#scene=cd%3Anone'])
    rows = []
    for url in ['jlpt.html', 'jlpt.html?t=food', 'jlpt.html?t=zzz', 'jlpt.html?t=food#sec=moji', 'jlpt.html#sec=chokai']:
      await go(pg, url)
      rows.append(await pg.evaluate("u=>({u, url:location.pathname.split('/').pop()+location.search+location.hash, th:[...document.querySelectorAll('[data-th].on')].map(b=>b.dataset.th), run:!!document.querySelector('.qk-card'), cur:(QK.cur||{}).id||null, secs:[...document.querySelectorAll('[data-secbox]')].length})", url))
    R = {r['u']: r for r in rows}
    ok('jlpt.html → カフェ（URL そのまま）、jlpt.html?t=food → 食べもの', R['jlpt.html']['th'] == ['cafe'] and R['jlpt.html']['url'] == 'jlpt.html' and R['jlpt.html?t=food']['th'] == ['food'] and R['jlpt.html?t=food']['url'] == 'jlpt.html?t=food', [R['jlpt.html'], R['jlpt.html?t=food']])
    ok('jlpt.html?t=zzz → カフェ、URL も なおる', R['jlpt.html?t=zzz']['th'] == ['cafe'] and R['jlpt.html?t=zzz']['url'] == 'jlpt.html', R['jlpt.html?t=zzz'])
    ok('jlpt.html?t=food#sec=moji → 食べもの の 文字・語彙 から 始まる', R['jlpt.html?t=food#sec=moji']['run'] and (R['jlpt.html?t=food#sec=moji']['cur'] or '').startswith('q:n5f-'), R['jlpt.html?t=food#sec=moji'])
    ok('jlpt.html#sec=chokai（前 の URL）→ カフェ の 聴解', R['jlpt.html#sec=chokai']['run'] and (R['jlpt.html#sec=chokai']['cur'] or '').startswith('q:n5c-lc'), R['jlpt.html#sec=chokai'])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-2 テーマ の 切りかえ：履歴 を 増やさない、戻る で テーマ が まざらない')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'index.html', 500); await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(700)
    h0 = await pg.evaluate("()=>history.length")
    await pg.click('[data-th="food"]'); await pg.wait_for_timeout(300)
    r = await pg.evaluate("()=>({len:history.length, url:location.search+location.hash, sc:document.querySelector('[data-sc]').dataset.sc})")
    ok('☕ → 🍽️：URL は ?t=food#cafe、履歴 は 増えない、場面 は 食べもの', r['len'] == h0 and r['url'] == '?t=food#cafe' and r['sc'].startswith('cd:food-'), [r, h0])
    await pg.click('[data-tab="rel"]'); await pg.wait_for_timeout(200)
    ok('タブ を かえて も テーマ は 食べもの の まま（?t=food#rel）', await pg.evaluate("()=>location.search+location.hash") == '?t=food#rel')
    await pg.click('[data-tab="cafe"]'); await pg.wait_for_timeout(200)
    await pg.click('[data-sc="cd:food-menu"]'); await pg.wait_for_timeout(300)
    await pg.go_back(); await pg.wait_for_timeout(400)
    r = await pg.evaluate("()=>({url:location.search+location.hash, sc:(document.querySelector('[data-sc]')||{}).dataset})")
    ok('食べもの の 場面 → 戻る → 食べもの の 一覧（カフェ に もどらない）', r['url'] == '?t=food#cafe' and r['sc'] and r['sc']['sc'].startswith('cd:food-'), r)
    await pg.go_back(); await pg.wait_for_timeout(500)
    ok('もう一度 戻る → 前 の ページ（会話 の 中 で 止まらない）', await pg.evaluate("()=>location.pathname.endsWith('index.html')"))
    await pg.goto(BASE + 'jlpt.html'); await pg.wait_for_timeout(600); h0 = await pg.evaluate("()=>history.length")
    await pg.click('[data-th="food"]'); await pg.wait_for_timeout(300)
    r = await pg.evaluate("()=>({len:history.length, url:location.search, n:document.querySelector('[data-rev]').innerText})")
    ok('JLPT：☕ → 🍽️ で URL は ?t=food、履歴 は 増えない', r['len'] == h0 and r['url'] == '?t=food', [r, h0])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-3 食べもの の 6場面：4問 とも 記録、Can-do の 判定 は カフェ と 同じ きまり（条件 の 表）')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'talk.html?t=food')
    scs = await pg.evaluate("()=>CJ_TALK.theme('food').SCENES.map(s=>s.id)")
    for sid in scs:
      await go(pg, 'talk.html?t=food#scene=' + sid.replace(':', '%3A'), 600); await pg.evaluate(SPY + FAKE_SPEAK)
      await pg.click('[data-go]'); await pg.wait_for_timeout(250)
      n = await play(pg, hint_at=(2 if sid == 'cd:food-menu' else None))
      rec = await pg.evaluate("()=>window.__rec")
      want = ['c:know', 'c:recall', 'c:speak', 'c:use']
      ok(sid + '：4問 → 項目 ' + sid + ' に 知る・思い出す・話す・使う を 1回 ずつ', n == 4 and [x[1] for x in rec] == want and all(x[0] == sid for x in rec), rec)
      if sid == 'cd:food-menu': ok(sid + '：💡 ヒント を 押した 話す 問題 は ヒント の 旗', rec[2][3] & 1 == 1 and rec[3][3] & 1 == 0, rec)
    r = await pg.evaluate("()=>Object.fromEntries(CJ_TALK.theme('food').SCENES.map(s=>[s.id, QK.cando(s.id)]))")
    ok('Can-do：ヒント なし は 別条件 でも できた（●）、ヒント を 押した 場面 は「別 の 条件」が ヒント なし なので ● の まま', all(v == 'use' for v in r.values()), r)
    r = await pg.evaluate("""()=>{
      const R=CJ_REC, d=R.device(), today=R.dateKey();
      const M=[[], [[null,'c:speak','not']], [[null,'c:speak','think',1]], [[null,'c:speak','quick',1]], [[null,'c:speak','quick']], [[null,'c:speak','alt']], [[null,'c:speak','quick'],[null,'c:use','quick',1]], [[null,'c:use','think']], [[null,'c:know','ok'],[null,'c:recall','ok']], [[R.addDays(today,-3),'c:speak','quick'],[today,'c:speak','not']]];
      const mk=(id,steps)=>{ const r=R.empty(); let ts=1; steps.forEach(s=>R.apply(r,d,ts++,s[0]||today,id,s[1],s[2],s[3]||0,0)); localStorage.setItem('cj_rec',JSON.stringify(r)); CJ_REC._reset&&CJ_REC._reset(); return QK.cando(id); };
      const ids=CJ_TALK.theme('food').SCENES.map(s=>s.id);
      return { cafe:M.map(m=>mk('cd:cafe-pay',m)), food:ids.map(id=>M.map(m=>mk(id,m))) }; }""")
    ok('条件 の 表（10とおり）：食べもの の 6場面 とも カフェ の 場面 と 同じ 判定', all(f == r['cafe'] for f in r['food']), r)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-4 テーマ ごと の 記録：食べもの を やっても カフェ の 数 は 変わらない（前 の 版 の 記録 も 数える）')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'jlpt.html'); await pg.evaluate(FAKE_SPEAK)
    # 前 の 版 の カフェ の 問題（いま は 使わない q:n5c-para-1）の 記録 を 1つ 入れて おく
    await pg.evaluate("()=>{ CJ_REC.record('w000025','j:para','ok',0); }")
    c0 = await pg.evaluate("()=>[...document.querySelectorAll('[data-secbox]')].map(x=>x.querySelector('p:nth-of-type(2)').innerText)")
    await go(pg, 'jlpt.html'); c0 = await pg.evaluate("()=>[...document.querySelectorAll('[data-secbox]')].map(x=>x.querySelector('p:nth-of-type(2)').innerText)")
    await go(pg, 'jlpt.html?t=food'); await pg.evaluate(FAKE_SPEAK)
    f0 = await pg.evaluate("()=>[...document.querySelectorAll('[data-secbox]')].map(x=>x.querySelector('p:nth-of-type(2)').innerText)")
    await pg.click('[data-sec="moji"]'); await pg.wait_for_timeout(300); await play(pg)
    await go(pg, 'jlpt.html?t=food')
    f1 = await pg.evaluate("()=>[...document.querySelectorAll('[data-secbox]')].map(x=>x.querySelector('p:nth-of-type(2)').innerText)")
    await go(pg, 'jlpt.html')
    c1 = await pg.evaluate("()=>[...document.querySelectorAll('[data-secbox]')].map(x=>x.querySelector('p:nth-of-type(2)').innerText)")
    ok('食べもの の 文字・語彙 を 8問 → 食べもの の 数 だけ 変わる', f1[0] != f0[0] and '8' in f1[0] and f1[1:] == f0[1:], [f0, f1])
    ok('カフェ の 数 は そのまま（前 の 版 の 問題 の 記録 1つ も 入って いる）', c1 == c0 and '1' in c0[0], [c0, c1])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-5 戻る・← ・🏠（やめない・やめる）')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'index.html', 400); await pg.goto(BASE + 'talk.html?t=food'); await pg.wait_for_timeout(700)
    await pg.click('[data-sc="cd:food-friend"]'); await pg.wait_for_timeout(300); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg, stop_at=2)
    h0 = await pg.evaluate("()=>history.length"); dlg.clear(); mode[0] = 'dismiss'
    await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({len:history.length, run:!!document.querySelector('.qk-card'), url:location.search+location.hash})")
    ok('途中 で 戻る →「やめない」→ 練習 の まま、履歴 は 増えない', len(dlg) == 1 and r['run'] and r['len'] == h0 and r['url'] == '?t=food#run', [dlg, r, h0])
    mode[0] = 'accept'; await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({go:!!document.querySelector('[data-go]'), url:location.search+location.hash})")
    ok('「やめる」→ 食べもの の 場面（?t=food#scene=…）', r['go'] and r['url'].startswith('?t=food#scene=cd%3Afood-friend'), r)
    await pg.click('#hdBack'); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({list:document.querySelectorAll('[data-sc]').length, url:location.search+location.hash, path:location.pathname})")
    ok('ヘッダー の ← → 食べもの の 一覧', r['list'] == 6 and r['url'] == '?t=food#cafe', r)
    await pg.click('[data-sc="cd:food-after-2"]'); await pg.wait_for_timeout(300); await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg, stop_at=1)
    dlg.clear(); mode[0] = 'dismiss'
    home = await pg.evaluate("()=>{ const a=document.getElementById('hdHome'); if(a){ a.click(); return true;} return false; }"); await pg.wait_for_timeout(600)
    r = await pg.evaluate("()=>({run:!!document.querySelector('.qk-card'), path:location.pathname})")
    ok('🏠 →「やめない」→ 練習 の まま', home and len(dlg) == 1 and r['run'] and r['path'].endswith('talk.html'), [home, dlg, r])
    await pg.goto(BASE + 'jlpt.html?t=food'); await pg.wait_for_timeout(600); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-sec="dokkai"]'); await pg.wait_for_timeout(300); await play(pg, stop_at=1)
    h0 = await pg.evaluate("()=>history.length"); dlg.clear(); mode[0] = 'dismiss'; await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({len:history.length, run:!!document.querySelector('.qk-card')})")
    ok('JLPT 食べもの：途中 で 戻る →「やめない」→ 練習 の まま', len(dlg) == 1 and r['run'] and r['len'] == h0, [dlg, r, h0])
    mode[0] = 'accept'; await pg.go_back(); await pg.wait_for_timeout(500)
    r = await pg.evaluate("()=>({run:!!document.querySelector('.qk-card'), url:location.search+location.hash, th:[...document.querySelectorAll('[data-th].on')].map(b=>b.dataset.th)})")
    ok('「やめる」→ 食べもの の 一覧（?t=food の まま）', not r['run'] and r['url'] == '?t=food' and r['th'] == ['food'], r)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-6 入口：u8 の 結果 画面・s4 の 結果 画面（u9・s3 は 前 と 同じ）、まだ 開いて いない ユニット')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'course.html')
    await pg.evaluate("()=>{CJ_COURSE.UNITS.slice(0,CJ_COURSE.UNITS.findIndex(u=>u.id==='u8')).forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3));CJ.courseSave(u.id+'.t',3)}); CJ.setPref('spN',5);}")
    before = await pg.evaluate("()=>JSON.stringify(CJ.getData().course)")
    await go(pg, 'course.html#go=u8|l1', 900)
    for i in range(70):
      st = await pg.evaluate("""()=>{ const vis=s=>[...document.querySelectorAll(s)].filter(x=>x.offsetParent);
        if (document.querySelector('.co-end')) return 'end';
        const g=vis('[data-goq]'); if(g.length){g[0].click(); return 'goq';}
        const nx=vis('.fs-next'); if(nx.length){nx[0].click(); return 'next';}
        const b=vis('main button[data-opt]'); if(b.length){b[0].click(); return 'opt';}
        const pr=vis('main [data-pr^="ja|"]'); if(pr.length){ pr.forEach(x=>{const i=x.dataset.pr.split('|')[1]; const a=document.querySelector('[data-pr="ja|'+i+'"]'); a&&a.click(); const c=document.querySelector('[data-pr="en|'+i+'"]'); c&&c.click();}); return 'pairs';}
        const ml=vis('main [data-ml]'); if(ml.length){ ml.map(x=>x.dataset.ml).forEach(i=>{const a=document.querySelector('[data-ml="'+i+'"]'); a&&a.click(); const c=document.querySelector('[data-mr="'+i+'"]'); c&&c.click();}); return 'match';}
        const tl=vis('main [data-tile]'); if(tl.length){ let n=0; while(n++<20){const x=vis('main [data-tile]')[0]; if(!x) break; x.click();} const ck=document.querySelector('[data-check]'); ck&&ck.click(); return 'tile';}
        return null; }""")
      await pg.wait_for_timeout(220)
      if st in ('end', None): break
    links = await pg.evaluate("()=>[...document.querySelectorAll('.co-p3 a')].map(a=>a.getAttribute('href'))")
    ok('u8 の レッスン を 最後 まで → 結果 画面 に 食べもの の 任意 リンク 3つ', links == ['talk.html?t=food#rel', 'talk.html?t=food#cafe', 'jlpt.html?t=food'], links)
    after = json.loads(await pg.evaluate("()=>JSON.stringify(CJ.getData().course)")); b4 = json.loads(before)
    ok('★・解放：前 の 記録 は そのまま、u8 の ★ が 足された だけ', all(after[k] == v for k, v in b4.items()) and all(k.startswith('u8.') for k in after if k not in b4), [k for k in after if k not in b4])
    for href in links:
      await go(pg, href); r = await pg.evaluate("()=>[...document.querySelectorAll('[data-th].on')].map(b=>b.dataset.th)")
      ok('リンク ' + href + ' → 食べもの の テーマ', r == ['food'], r)
    await go(pg, 'speak.html#go=s4|l1', 900)
    for i in range(40):
      st = await pg.evaluate("""()=>{ const v=s=>[...document.querySelectorAll(s)].find(x=>x.offsetParent);
        if (v('[data-map]')) return 'end'; const n=v('[data-next]')||v('[data-show]')||v('[data-judge="1"]'); if(n){n.click(); return 'go';} return null; }""")
      await pg.wait_for_timeout(150)
      if st != 'go': break
    sl = await pg.evaluate("()=>[...document.querySelectorAll('.co-end a')].map(a=>a.getAttribute('href'))")
    ok('スピーキング s4 の 結果 画面 に 食べもの の 場面 へ の 任意 リンク（s3 の リンク は 出ない）', 'talk.html?t=food#cafe' in sl and 'talk.html#cafe' not in sl, sl)
    # まだ 開いて いない ユニット（新しい 端末）：会話・JLPT は 自由 に 開ける（解放 には かかわらない）、コース の ロック は 変わらない
    await pg.evaluate("()=>{localStorage.removeItem('cj_data');}")
    await go(pg, 'talk.html?t=food')
    r = await pg.evaluate("()=>({sc:document.querySelectorAll('[data-sc]').length, data:localStorage.getItem('cj_data')})")
    ok('コース を まだ 始めて いない 人 でも 食べもの の 会話 は 開ける（コース の 記録 は 作らない）', r['sc'] == 6 and (r['data'] is None or 'u8.' not in r['data']), r)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-7 3つ の 言語 × 4つ の 色（320px）：はみ出し・エラー・漢字 の 印 の こわれ なし')
    for th in ['matcha', 'night', 'pink', 'sky']:
      for ln, pf in LANGS:
        prefs = dict(pf); prefs['theme'] = th; prefs['themePicked'] = True
        ctx, pg, errs, dlg, mode = await fresh(b, prefs, 320, 640, sw=False)
        bad = []
        for url in ['talk.html?t=food', 'talk.html?t=food#rel', 'talk.html?t=food#scene=cd%3Afood-cant', 'jlpt.html?t=food']:
          await go(pg, url, 500)
          r = await pg.evaluate("()=>({w:document.documentElement.scrollWidth, br:/[{}|]/.test(document.querySelector('main').innerText.replace(/\\|/g,'')) || /\\{[^}]*\\|/.test(document.querySelector('main').innerText)})")
          if r['w'] > 320 or r['br']: bad.append([url, r])
        await go(pg, 'talk.html?t=food#scene=cd%3Afood-order', 500); await pg.evaluate(FAKE_SPEAK); await pg.click('[data-go]'); await pg.wait_for_timeout(250)
        for k in range(4):
          w = await pg.evaluate("()=>document.documentElement.scrollWidth")
          if w > 320: bad.append(['scene q' + str(k), w])
          await play(pg, stop_at=1)
        await go(pg, 'jlpt.html?t=food#sec=dokkai', 600); await pg.evaluate(FAKE_SPEAK)
        for k in range(4):
          w = await pg.evaluate("()=>document.documentElement.scrollWidth")
          if w > 320: bad.append(['jlpt q' + str(k), w])
          await play(pg, stop_at=1)
        ok(th + '・' + ln + '：はみ出し なし・{漢字|よみ} の 印 が 出て いない・エラー 0', not bad and not errs, [bad, errs[:2]])
        await ctx.close()

    print('\n■ F-8 漢字 モード の 文：読み間違い の 漢字 が 出ない（よぶ → 呼ぶ）')
    ctx, pg, errs, dlg, mode = await fresh(b, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji', 'langPicked': True})
    await go(pg, 'talk.html?t=food')
    r = await pg.evaluate("""()=>{ const out=[]; const walk=x=>{ if(Array.isArray(x)&&x.length===2&&typeof x[1]==='string'&&/[ぁ-ん]/.test(x[1])) { out.push(CJ.jaText(x[1])); return; } if(x&&typeof x==='object') Object.values(x).forEach(walk); };
      CJ_TALK.THEMES.forEach(t=>walk([t.SCENES.map(s=>[s.t,s.sit,s.know,s.resp]), t.TASK, t.REL.map(q=>[q.prompt,q.why]), t.NQ.map(q=>[q.prompt,q.notes,q.why])])); return out.filter(s=>/読んで|来て|着て|鼻|運/.test(s)); }""")
    ok('会話 の 指示・説明 に「読んで（呼んで の まちがい）」などが ない', not r, r[:5])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ F-9 オフライン：一度 開いたら 食べもの の テーマ も 出る')
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}); pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(4500)
    r = await pg.evaluate("async()=>{ const c=await caches.keys(); const k=c.find(x=>/maru-pace-/.test(x)); const cc=await caches.open(k); return {k, f:!!(await cc.match(new URL('talk-data-food.js',location.href).href)), j:!!(await cc.match(new URL('jlpt-data-n5-food.js',location.href).href))}; }")
    ok('新しい 2つ の ファイル は 先 に 保存（sw.js の precache）', r['f'] and r['j'], r)
    await ctx.set_offline(True)
    await pg.goto(BASE + 'talk.html?t=food'); await pg.wait_for_timeout(3800)
    n = await pg.evaluate("()=>document.querySelectorAll('[data-sc^=\"cd:food-\"]').length")
    ok('オフライン で talk.html?t=food → 食べもの の 6場面', n == 6, n)
    await pg.goto(BASE + 'jlpt.html?t=food'); await pg.wait_for_timeout(3800)
    ok('オフライン で jlpt.html?t=food → 食べもの', await pg.evaluate("()=>[...document.querySelectorAll('[data-th].on')].map(b=>b.dataset.th).join()") == 'food')
    await ctx.close()

    print('\n■ F-10 バックアップ 形式 8：食べもの の 記録 も 残る、形式 は 変わらない')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'talk.html?t=food#scene=cd%3Afood-seat'); await pg.evaluate(FAKE_SPEAK); await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg)
    bk = await pg.evaluate("()=>JSON.stringify(CJ.buildBackup())")
    j = json.loads(bk)
    ok('バックアップ は 形式 8 の まま、cj_rec に 食べもの の 場面 が 入る', j.get('version') == 8 and 'cd:food-seat|c:speak' in json.dumps(j, ensure_ascii=False), {'v': j.get('version')})
    can = await pg.evaluate("()=>({c:CJ_REC.canon(CJ_REC.load()), cd:QK.cando('cd:food-seat')})")
    await pg.evaluate("()=>{localStorage.removeItem('cj_rec'); CJ_REC._reset&&CJ_REC._reset();}")
    r = await pg.evaluate("t=>{CJ.importBackup(t,'replace'); return {c:CJ_REC.canon(CJ_REC.load()), cd:QK.cando('cd:food-seat')}}", bk)
    ok('別 の 端末 に 置きかえ → cj_rec も Can-do も 同じ', r == can, {'a': can['cd'], 'b': r['cd']})
    await go(pg, 'talk.html?t=food'); await pg.evaluate("()=>{localStorage.removeItem('cj_rec_notice'); const S=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='cj_rec'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v); }; }")
    await pg.evaluate(FAKE_SPEAK); await pg.click('[data-sc="cd:food-after-2"]'); await pg.wait_for_timeout(300); await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    n = await play(pg)
    ok('記録 が 保存 できない（容量 いっぱい）→ 4問 とも 進めて、エラー なし', n == 4 and not errs, {'n': n, 'errs': errs[:2]})
    await ctx.close()
    print('\n■ F-11 二重押し・⏱（勝手 に 失敗 に しない）・マイク が ない 端末・台本・やり直し')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await ctx.add_init_script("delete window.SpeechRecognition; delete window.webkitSpeechRecognition;")
    await go(pg, 'talk.html?t=food#scene=cd%3Afood-order'); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    await pg.evaluate("()=>document.querySelector('[data-qk-play]').click()"); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]'); b.click(); b.click(); }"); await pg.wait_for_timeout(200)
    ok('同じ 答え を 2回 押して も 記録 は 1つ', await pg.evaluate("()=>window.__rec.length") == 1, await pg.evaluate("()=>window.__rec"))
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    # 思い出す：まちがい → ng の 記録、つぎ へ
    await pg.evaluate("()=>{ const k=[0,1,2,3].find(i=>!(QK.cur.ok||[QK.cur.ans]).includes(i)); document.querySelector('[data-qk-o=\"'+k+'\"]').click(); }"); await pg.wait_for_timeout(150)
    ok('まちがい は ng で 記録', await pg.evaluate("()=>window.__rec[1] && window.__rec[1][2]==='ng'"), await pg.evaluate("()=>window.__rec"))
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    await pg.wait_for_timeout(6500)
    r = await pg.evaluate("()=>({n:window.__rec.length, self:!!document.querySelector('[data-qk-self]'), late:!!document.querySelector('.qk-timer.late'), mic:!!document.querySelector('[data-qk-mic]')})")
    ok('話す 問題 で 6秒 たって も 記録 も 先 へ も 進まない（⏱ は 目安、5秒 を こえた 印 だけ）', r['n'] == 2 and r['self'] and r['late'], r)
    ok('音声 認識 が ない 端末：🎙️ の ボタン は 出さない（自己評価 で 進める）', not r['mic'], r)
    await pg.evaluate("()=>document.querySelector('[data-qk-self=\"not\"]').click()"); await pg.wait_for_timeout(150)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    await play(pg)
    r = await pg.evaluate("()=>({rec:window.__rec.map(x=>x[1]+':'+x[2]), end:!!document.querySelector('.co-end')})")
    ok('結果 まで 進む。記録 は 4つ（知る ok・思い出す ng・話す not・使う）', r['end'] and len(r['rec']) == 4 and r['rec'][1] == 'c:recall:ng' and r['rec'][2] == 'c:speak:not', r)
    ok('Can-do は「やってみた」以上（言えなかった だけ で できた に しない）', await pg.evaluate("()=>QK.cando('cd:food-order')") in ('tried', 'self', 'use'))
    await go(pg, 'talk.html?t=food#scene=cd%3Afood-order'); await pg.evaluate(SPY + FAKE_SPEAK); await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()"); await pg.wait_for_timeout(150)
    sc = await pg.evaluate("()=>document.querySelector('.qk-card').innerText")
    ok('台本 を 見る → 店員 の せりふ が 出る（やり直し：もう一度 場面 から 始められる）', 'ラーメン' in sc or '一つ' in sc or 'ひとつ' in sc, sc[:200])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()
    await b.close()
  print('\n%d OK / %d NG' % (OK, NG)); sys.exit(1 if NG else 0)

asyncio.run(main())
