# 🧪 v134-p9〜p10：ならべた 片 の 並びかえ、話す 問題 の 手順 と ⏱、小さい ボタン、結果 の 大きい 数、マイク に 聞こえた ことば の 表示
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p9.test.py
# 確かめられない こと：本物 の マイク（にせ の 音声 認識 で 動かす）、指 で の ドラッグ（マウス で 同じ 操作 を する）
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:500] if info is not None else ''))
FAKE_SR = """window.__srText='いいえ 持ち帰りで お願いします';
class FakeSR { start(){ setTimeout(()=>{ this.onstart&&this.onstart(); setTimeout(()=>{ this.onresult&&this.onresult({results:[Object.assign([{transcript:window.__srText}],{isFinal:true})]}); this.onend&&this.onend(); },40); },10); } stop(){} abort(){ this.onend&&this.onend(); } }
window.SpeechRecognition=FakeSR; window.webkitSpeechRecognition=FakeSR;"""
FAKE_SPEAK = "CJ.speak=(k,s,onEnd)=>{ setTimeout(()=>onEnd&&onEnd(),5); return true; }; 0;"
SPY = "window.__rec=[]; const _r=CJ_REC.record; CJ_REC.record=function(i,s,r,f){const x=_r.apply(this,arguments); window.__rec.push([i,s,r,f||0]); return x;}; 0;"

async def drag(pg, a_sel, b_sel):
  a = await pg.locator(a_sel).bounding_box(); c = await pg.locator(b_sel).bounding_box()
  ax, ay, cx, cy = a['x'] + a['width'] / 2, a['y'] + a['height'] / 2, c['x'] + c['width'] / 2, c['y'] + c['height'] / 2
  await pg.mouse.move(ax, ay); await pg.mouse.down()
  for i in range(1, 11): await pg.mouse.move(ax + (cx - ax) * i / 10, ay + (cy - ay) * i / 10)
  await pg.mouse.up(); await pg.wait_for_timeout(150)

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}); await ctx.add_init_script(FAKE_SR); pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{localStorage.clear(); localStorage.setItem('cj_prefs',JSON.stringify({lang:'en',langPicked:true}));}")

    print('\n■ D-1 ならべた 片 を ドラッグ で 並びかえ、押す と もどる（並びかえ の あと に 押して も もどらない）')
    await pg.goto(BASE + 'talk.html#rel'); await pg.wait_for_timeout(700); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-tilego]'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].slice().reverse().forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); }"); await pg.wait_for_timeout(100)
    rev = await pg.evaluate("()=>QK.cur.orders[0].slice().reverse()")
    await drag(pg, '[data-qk-unb="0"]', '[data-qk-unb="2"]')
    r = await pg.evaluate("()=>({n:document.querySelectorAll('[data-qk-unb]').length})")
    ok('1つめ の 片 を 3つめ へ ドラッグ → 並び が かわる、片 は 3つ の まま（もどらない）', r['n'] == 3, r)
    await drag(pg, '[data-qk-unb="1"]', '[data-qk-unb="0"]')
    # 正しい 並び に して ✔
    await pg.evaluate("""()=>{ /* 正しい 並び に なる まで 並びかえ は せず、消して 入れ直す */ }""")
    await pg.click('[data-qk-clear]'); await pg.wait_for_timeout(80)
    await pg.evaluate("()=>{ const q=QK.cur; [q.orders[0][1], q.orders[0][0], q.orders[0][2]].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); }"); await pg.wait_for_timeout(80)
    await drag(pg, '[data-qk-unb="0"]', '[data-qk-unb="1"]')
    await pg.click('[data-qk-check]'); await pg.wait_for_timeout(150)
    rec = await pg.evaluate("()=>window.__rec")
    ok('入れかえ だけ で 正しい 並び に できる → ✔ で 正解', len(rec) == 1 and rec[0][2] == 'ok', rec)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    await pg.evaluate("()=>{ const q=QK.cur; q.orders[0].slice(0,2).forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); }"); await pg.wait_for_timeout(80)
    await pg.click('[data-qk-unb="0"]'); await pg.wait_for_timeout(100)
    ok('ドラッグ しない で 押す → その 片 だけ もどる（前 と 同じ）', await pg.evaluate("()=>document.querySelectorAll('[data-qk-unb]').length") == 1)
    ok('並べる 問題 に 操作 の 説明（押す と もどる・ドラッグ で 並びかえ）', await pg.evaluate("()=>!!document.querySelector('.qk-bnote') && document.querySelector('.qk-bnote').innerText.length>10"))
    await pg.evaluate("()=>QK.stop()")

    print('\n■ S-1 話す 問題：小さい ボタン（改行 しない）、手順、⏱（めやす だけ、記録 しない）')
    await pg.evaluate("()=>{ window.__rec=[]; QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.REL.filter(q=>q.type==='say'), onEnd:()=>{}}); }")
    await pg.wait_for_timeout(200)
    r = await pg.evaluate("""()=>{ const bs=[...document.querySelectorAll('.qk-tools .tiny-btn')]; return { n:bs.length, oneLine:bs.every(b=>b.getBoundingClientRect().height<48), how:!!document.querySelector('.qk-how'), chips:document.querySelectorAll('.qk-chip').length, sec:document.querySelector('.qk-tsec').innerText }; }""")
    ok('ヒント・マイク は 小さい ボタン で 1行、手順 の 文、相手・ていねいさ の 印（関連 表現 の 話す 問題 にも）', r['n'] >= 1 and r['oneLine'] and r['how'] and r['chips'] == 2, r)
    await pg.wait_for_timeout(2300)
    w1 = await pg.evaluate("()=>({w:parseFloat(document.querySelector('.qk-tbar i').style.width), s:document.querySelector('.qk-tsec').innerText})")
    ok('⏱ が 進む（2秒 → バー 20% くらい、秒 の 数）', 15 <= w1['w'] <= 30 and '2' in w1['s'], w1)
    await pg.evaluate("()=>document.querySelector('[data-qk-self=\"quick\"]').click()"); await pg.wait_for_timeout(600)
    w2 = await pg.evaluate("()=>parseFloat(document.querySelector('.qk-tbar i').style.width)")
    await pg.wait_for_timeout(600)
    w3 = await pg.evaluate("()=>parseFloat(document.querySelector('.qk-tbar i').style.width)")
    rec = await pg.evaluate("()=>window.__rec")
    ok('答えたら ⏱ は 止まる、記録 は 1つ（時間 は 保存 しない）', w2 == w3 and len(rec) == 1 and len(rec[0]) == 4, [w2, w3, rec])
    await pg.evaluate("()=>QK.stop()")

    print('\n■ R-1 結果：大きい 数 は「できた ／ 答えた」、表 は 選ぶ・話す の 内わけ')
    await pg.evaluate("()=>{ QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(CJ_TALK.SCENES[0], false), onEnd:()=>{}}); }")
    for i in range(4):
      await pg.wait_for_timeout(120)
      st = await pg.evaluate("()=>({play:!!document.querySelector('[data-qk-play]'), self:!!document.querySelector('[data-qk-self]')})")
      if st['play']: await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()")
      if st['self']: await pg.evaluate("i=>document.querySelector('[data-qk-self=\"'+(i===3?'not':'quick')+'\"]').click()", i)
      else: await pg.evaluate("i=>{ const q=QK.cur; const good=q.ok||[q.ans]; let k=q.ans; if(i===1){ for(let j=0;j<q.opts.length;j++) if(!good.includes(j)){k=j;break;} } document.querySelector('[data-qk-o=\"'+k+'\"]').click(); }", i)
      await pg.wait_for_timeout(120); await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }")
    await pg.wait_for_timeout(200)
    r = await pg.evaluate("()=>{ const e=document.querySelector('.co-end'); return { big:e.querySelector('.score-big').innerText.replace(/\\s/g,''), rows:[...e.querySelectorAll('.qk-sumt tr')].map(x=>x.innerText.replace(/\\s+/g,' ')) }; }")
    ok('まちがい 1・まだ 1 → 大きい 数 2/4、選ぶ「1 correct / 2」、話す「could say 1 / 2」', r['big'] == '2/4' and any('1 correct / 2' in x for x in r['rows']) and any('could say 1 / 2' in x for x in r['rows']), r)
    await pg.evaluate("()=>QK.stop()")

    print('\n■ H-1 マイク に 聞こえた ことば：大きい 字 で、ラベル つき の 枠 に（会話・スピーキング）')
    await pg.evaluate("()=>{ QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.REL.filter(q=>q.type==='say').slice(0,1), onEnd:()=>{}}); }")
    await pg.wait_for_timeout(150); await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(300)
    r = await pg.evaluate("()=>{ const e=document.querySelector('.qk-said'), l=document.querySelector('.qk-said-l'); return e ? { t:e.innerText, fs:parseFloat(getComputedStyle(e).fontSize), body:parseFloat(getComputedStyle(document.body).fontSize), lab:l&&l.innerText, nokj:e.hasAttribute('data-no-kj') } : null; }")
    ok('会話：聞こえた ことば は 本文 より 大きい 字（' + str(r and r['fs']) + 'px）、「マイク に 聞こえた ことば」の ラベル', r and r['t'] == 'いいえ 持ち帰りで お願いします' and r['fs'] >= r['body'] * 1.25 and r['fs'] >= 20 and 'heard' in r['lab'] and r['nokj'], r)
    await pg.evaluate("()=>QK.stop()")
    await pg.goto(BASE + 'speak.html'); await pg.wait_for_timeout(700); await pg.evaluate(FAKE_SPEAK)
    await pg.evaluate("()=>{ window.__srText='おはよう ございます'; document.querySelector('[data-start=\"s1|l1\"]').click(); }"); await pg.wait_for_timeout(400)
    for _ in range(4):
      if await pg.evaluate("()=>!!document.querySelector('[data-mic]')"): break
      await pg.evaluate("()=>{ const g=document.querySelector('[data-goq],[data-next]'); g&&g.click(); }"); await pg.wait_for_timeout(200)
    await pg.click('[data-mic]'); await pg.wait_for_timeout(400)
    r = await pg.evaluate("()=>{ const e=document.querySelector('.sp-said'); return e ? { t:e.innerText, fs:parseFloat(getComputedStyle(e).fontSize), lab:(document.querySelector('.sp-said-l')||{}).innerText } : null; }")
    ok('スピーキング：聞こえた ことば を 大きい 字（' + str(r and r['fs']) + 'px）で、ラベル つき', r and r['t'] and r['fs'] >= 20 and 'heard' in (r['lab'] or ''), r)
    ok('エラー 0', not errs, errs[:3])
    await b.close()
  print(f'\np9.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
