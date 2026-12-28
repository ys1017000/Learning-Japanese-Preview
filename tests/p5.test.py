# 🧪 v134-p5 の テスト：戻る の 導線（9ページ）・会話 の マイク・二重 記録・6場面 の 結果 の 突き合わせ
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p5.test.py
# 確かめられない こと：iPhone・Android の 実機、本物 の マイク（ブラウザ の 音声 認識 は にせもの で 動かす）、本物 の 音声
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:600] if info is not None else ''))

# にせ の 音声 認識（mode：ok＝途中 → 最後 の 文、deny＝許可 なし、nospeech＝聞こえない、silent＝止める まで 何も 来ない、throw＝start で エラー）
FAKE_SR = """
window.__sr = { mode: 'ok', starts: 0, aborts: 0, stops: 0, lang: null, live: 0 };
class FakeSR {
  constructor() { this.onstart = this.onresult = this.onerror = this.onend = null; }
  start() { const S = window.__sr; S.starts++; S.lang = this.lang; if (S.mode === 'throw') throw new Error('x'); S.live++;
    setTimeout(() => { this.onstart && this.onstart();
      if (S.mode === 'ok') { setTimeout(() => { this.onresult && this.onresult({ results: [Object.assign([{ transcript: 'みず を' }], { isFinal: false })] }); }, 30);
        setTimeout(() => { this.onresult && this.onresult({ results: [Object.assign([{ transcript: 'みず を ください' }], { isFinal: true })] }); this._end(); }, 80); }
      else if (S.mode === 'deny') setTimeout(() => { this.onerror && this.onerror({ error: 'not-allowed' }); this._end(); }, 30);
      else if (S.mode === 'nospeech') setTimeout(() => { this.onerror && this.onerror({ error: 'no-speech' }); this._end(); }, 30);
    }, 10); }
  _end() { if (this._done) return; this._done = true; window.__sr.live--; this.onend && this.onend(); }
  stop() { window.__sr.stops++; setTimeout(() => this._end(), 20); }
  abort() { window.__sr.aborts++; if (this._done) return; this.onerror && this.onerror({ error: 'aborted' }); this._end(); }
}
window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
"""
NO_SR = "delete window.SpeechRecognition; delete window.webkitSpeechRecognition; try { delete Window.prototype.webkitSpeechRecognition; } catch (e) {} Object.defineProperty(window, 'webkitSpeechRecognition', { value: undefined, configurable: true });"
FAKE_SPEAK = "window.__spoke=[]; CJ.speak=(k,s,onEnd)=>{window.__spoke.push(k); setTimeout(()=>onEnd&&onEnd(),5); return true;}; 0;"
SPY = "window.__rec=[]; const _r=CJ_REC.record; CJ_REC.record=function(i,s,r,f){const x=_r.apply(this,arguments); window.__rec.push([i,s,r,f||0,!!x.counted]); return x;}; 0;"
EVN = "()=>(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length"

async def fresh(b, prefs=None, init=None):
  ctx = await b.new_context(viewport={'width': 390, 'height': 844})
  if init: await ctx.add_init_script(init)
  pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
  await pg.evaluate("p=>{localStorage.clear(); localStorage.setItem('cj_prefs',JSON.stringify(Object.assign({lang:'ja',jaStyle:'kana',jaLevel:'kana',langPicked:true},p||{})));}", prefs)
  dlg = []; mode = ['dismiss']
  async def on_dlg(d):
    dlg.append(d.message); await (d.accept() if mode[0] == 'accept' else d.dismiss())
  pg.on('dialog', lambda d: asyncio.ensure_future(on_dlg(d)))
  return ctx, pg, errs, dlg, mode

async def go(pg, url, wait=700):
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(300)   # 1つ 前 の ページ を ホーム に（端末 の 戻る が ページ を 出る 先）
  await pg.goto(BASE + url); await pg.wait_for_timeout(wait)

async def back(pg, way, wait=500, sel='[data-a="quit"]'):
  if way == 'device': await pg.go_back()
  elif way == 'quit': await pg.click(sel)
  else: await pg.click('#hdBack')
  await pg.wait_for_timeout(wait)

async def tx(pg, key, n=None):
  return await pg.evaluate("([k,n])=>CJ.t(k, n==null?undefined:{n})", [key, n])

# 会話 を 1つ 最後 まで（how：ans 正解／wrong 1問め だけ まちがえる／self 自己評価 r／script 台本 で 聴解）
async def play(pg, how='ans', self_r='quick', listen='audio', stop_at=None, dbl=False):
  n = 0
  for _ in range(40):
    st = await pg.evaluate("()=>({end:!!document.querySelector('.co-end'), card:!!document.querySelector('.qk-card'), play:!!document.querySelector('[data-qk-play]'), tile:!!document.querySelector('[data-qk-tile]'), self:!!document.querySelector('[data-qk-self]')})")
    if st['end'] or not st['card'] or (stop_at is not None and n >= stop_at): break
    if st['play']:
      if listen == 'audio':
        await pg.evaluate("()=>document.querySelector('[data-qk-play]').click()")
        await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(40)
      else: await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()")
    wrong = how == 'wrong' or (how == 'wrong1' and n == 0)
    if st['tile']:
      await pg.evaluate("([w,d])=>{ const q=QK.cur; const o=q.orders[0].slice(); if(w) o.reverse(); o.forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); const c=document.querySelector('[data-qk-check]'); c.click(); if(d) c.click(); }", [wrong, dbl])
    elif st['self']:
      await pg.evaluate("([r,d])=>{ const b=document.querySelector('[data-qk-self=\"'+r+'\"]'); b.click(); if(d){ b.disabled=false; b.click(); } }", ['not' if wrong else self_r, dbl])
    else:
      await pg.evaluate("([w,d])=>{ const q=QK.cur; const good = q.grades ? q.grades.map((g,i)=>(g==='best'||g==='ok')?i:-1).filter(i=>i>=0) : (q.ok||[q.ans]); const n=(q.type==='star'?q.pieces:q.opts).length; let k=q.ans; if(w){ for(let i=0;i<n;i++) if(!good.includes(i)){k=i;break;} } const b=document.querySelector('[data-qk-o=\"'+k+'\"]'); b.click(); if(d) b.click(); }", [wrong, dbl])
    await pg.wait_for_timeout(110)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }")
    await pg.wait_for_timeout(110)
    n += 1
  return n

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    # ---------------------------------------------------------------- 会話 の マイク
    print('■ M-1 会話 の 🎙️：押す → 聞いて います（⏹）→ 途中 の 文 → 最後 の 文、日本語 で 聞く')
    ctx, pg, errs, dlg, mode = await fresh(b, init=FAKE_SR)
    await go(pg, 'talk.html#scene=cd%3Acafe-order'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    # 自己評価 の 問題 まで 進める
    for _ in range(8):
      if await pg.evaluate("()=>!!document.querySelector('[data-qk-mic]')"): break
      await play(pg, stop_at=1)
    has = await pg.evaluate("()=>!!document.querySelector('[data-qk-mic]')")
    ok('話す 問題 に 🎙️ の ボタン が ある（対応 して いる ブラウザ）', has)
    await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(25)
    s1 = await pg.evaluate("()=>({b:document.querySelector('[data-qk-mic]').innerText, h:document.querySelector('[data-qk-heard]').innerText, lang:window.__sr.lang})")
    await pg.wait_for_timeout(60)
    s2 = await pg.evaluate("()=>document.querySelector('[data-qk-heard]').innerText")
    await pg.wait_for_timeout(200)
    s3 = await pg.evaluate("()=>({b:document.querySelector('[data-qk-mic]').innerText, h:document.querySelector('[data-qk-heard]').innerText, live:window.__sr.live})")
    ok('押す と ⏹ と「いま いって」（反応 が 見える）、言語 は ja-JP', s1['b'].startswith('⏹') and s1['lang'] == 'ja-JP', s1)
    ok('話して いる 間 に 途中 の 文 が 出る', 'みず を' in s2, s2)
    ok('終わる と 聞こえた 文、ボタン は 🎙️ に もどる、マイク は 止まって いる', 'みず を ください' in s3['h'] and s3['b'].startswith('🎙️') and s3['live'] == 0, s3)
    ok('マイク で は 記録 しない（自己評価 の ボタン が のこって いる）', await pg.evaluate("()=>!!document.querySelector('[data-qk-self]:not([disabled])')"))
    print('■ M-2 ⏹ で 止める、自動 で 止まる（8秒）')
    await pg.evaluate("()=>{window.__sr.mode='silent'}")
    await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(60)
    await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(120)
    s = await pg.evaluate("()=>({stops:window.__sr.stops, live:window.__sr.live, b:document.querySelector('[data-qk-mic]').innerText, h:document.querySelector('[data-qk-heard]').innerText})")
    ok('もう一度 押す → 止まる（聞こえない と 案内）', s['stops'] >= 1 and s['live'] == 0 and s['b'].startswith('🎙️') and len(s['h']) > 3, s)
    await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(8300)
    s = await pg.evaluate("()=>({live:window.__sr.live, b:document.querySelector('[data-qk-mic]').innerText})")
    ok('何も 言わない → 8秒 で 自動 で 止まる', s['live'] == 0 and s['b'].startswith('🎙️'), s)
    print('■ M-3 許可 なし・聞こえない・start で エラー → 理由 と「下 で えらんで」の 案内')
    for m_, key in [('deny', 'err.mic'), ('nospeech', 'err.noSpeech'), ('throw', 'tk.micNo')]:
      await pg.evaluate("m=>{window.__sr.mode=m}", m_)
      await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(150)
      h = await pg.evaluate("()=>document.querySelector('[data-qk-heard]').innerText")
      want = await tx(pg, key)
      ok(m_ + '：' + h[:40], want[:8] in h and (m_ == 'throw' or 'えらんでも' in h) and '{' not in h and await pg.evaluate("()=>document.querySelector('[data-qk-mic]').innerText.startsWith('🎙️')"), h)
    print('■ M-4 マイク の 途中 で 答える・画面 を 変える → マイク を 止める')
    await pg.evaluate("()=>{window.__sr.mode='silent'}")
    await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(60)
    await pg.click('[data-qk-self="quick"]'); await pg.wait_for_timeout(100)
    ok('自己評価 を 押す → マイク は 止まる', await pg.evaluate("()=>window.__sr.live===0 && window.__sr.aborts>=1"))
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)
    for _ in range(8):
      if await pg.evaluate("()=>!!document.querySelector('[data-qk-mic]')") or await pg.evaluate("()=>!!document.querySelector('.co-end')"): break
      await play(pg, stop_at=1)
    if await pg.evaluate("()=>!!document.querySelector('[data-qk-mic]')"):
      a0 = await pg.evaluate("()=>window.__sr.aborts")
      await pg.click('[data-qk-mic]'); await pg.wait_for_timeout(60)
      mode[0] = 'accept'; await pg.go_back(); await pg.wait_for_timeout(500)
      ok('マイク の 途中 で 端末 の 戻る（やめる）→ マイク は 止まる', await pg.evaluate("a=>window.__sr.live===0 && window.__sr.aborts>a", a0))
    else: ok('2つめ の 話す 問題 が ある', False)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('■ M-5 音声 認識 が ない ブラウザ：🎙️ は 出さず、はじめ から「声 に 出して 下 で えらんで」')
    ctx, pg, errs, dlg, mode = await fresh(b, init=NO_SR)
    await go(pg, 'talk.html#scene=cd%3Acafe-order'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250)
    for _ in range(8):
      if await pg.evaluate("()=>!!document.querySelector('[data-qk-self]')"): break
      await play(pg, stop_at=1)
    s = await pg.evaluate("()=>({sup:CJ.recognitionSupported, mic:!!document.querySelector('[data-qk-mic]'), h:(document.querySelector('[data-qk-heard]')||{}).innerText, self:document.querySelectorAll('[data-qk-self]').length})")
    want = await tx(pg, 'tk.micNo')
    ok('マイク なし → 案内 が 出て、自己評価 で 進める', not s['sup'] and not s['mic'] and want[:8] in (s['h'] or '') and s['self'] >= 2, s)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    # ---------------------------------------------------------------- 二重 記録・6場面
    print('\n■ D-1 確認・選択肢 を すばやく 2回 押す → 記録 は 1回')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'talk.html'); await pg.evaluate(SPY + FAKE_SPEAK)
    bad = []
    for sc in ['order', 'here-2', 'pref-2', 'pay', 'again', 'friend-3']:
      await pg.evaluate("s=>{ const sc=CJ_TALK.SCENES.find(x=>x.id==='cd:cafe-'+s); window.__rec=[]; QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(sc,false), onEnd:()=>{}}); }", sc)
      await pg.wait_for_timeout(100)
      n = await play(pg, dbl=True)
      r = await pg.evaluate("()=>({rec:window.__rec.length, q:document.querySelector('[data-qk-sum]') && document.querySelector('[data-qk-sum]').dataset.qkSum})")
      s = json.loads(r['q']) if r['q'] else None
      if not (s and s['all'] == n and r['rec'] <= n): bad.append([sc, n, r])
    ok('6場面：2回 押して も 結果 の「答えた 数」は 問題 の 数 と 同じ', not bad, bad[:2])
    await pg.evaluate("()=>QK.stop()")
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ R-1 6場面 × 7通り：結果 の 数 ＝ 出た 問題・答えた 問題・記録（二重 なし、未回答 を 数えない）')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'talk.html'); await pg.evaluate(SPY + FAKE_SPEAK)
    bad = []; rows = []
    for sc in ['order', 'here-2', 'pref-2', 'pay', 'again', 'friend-3']:
      for case in ['normal', 'wrong', 'retry', 'self', 'micfail', 'script', 'quit']:
        await pg.evaluate("s=>{ const sc=CJ_TALK.SCENES.find(x=>x.id==='cd:cafe-'+s); window.__rec=[]; window.__end=null; QK.run({box:document.getElementById('tkBox'), list:CJ_TALK.sceneSteps(sc,false), onEnd:(sum)=>{window.__end=sum;}}); window.__N=CJ_TALK.sceneSteps(sc,false).length; }", sc)
        await pg.wait_for_timeout(80)
        N = await pg.evaluate("()=>window.__N")
        if case == 'quit':
          n = await play(pg, stop_at=2)
          r = await pg.evaluate("()=>({rec:window.__rec.length, end:!!document.querySelector('.co-end')})")
          await pg.evaluate("()=>QK.stop()")
          r2 = await pg.evaluate("()=>window.__rec.length")
          if not (n == 2 and r['rec'] <= 2 and not r['end'] and r2 == r['rec']): bad.append([sc, case, n, r, r2])
          rows.append([sc, case, n, r['rec']]); continue
        if case == 'micfail': await pg.evaluate("()=>{ CJ.listen=(o)=>{ setTimeout(()=>{o.onError&&o.onError(CJ.t('err.mic')); o.onState&&o.onState(false);},5); return {}; }; }")
        how = {'normal': 'ans', 'wrong': 'wrong', 'retry': 'wrong1', 'self': 'ans', 'micfail': 'ans', 'script': 'ans'}[case]
        n = await play(pg, how=how, self_r=('think' if case == 'self' else 'quick'), listen=('script' if case == 'script' else 'audio'))
        q = await pg.evaluate("()=>{ const e=document.querySelector('[data-qk-sum]'); return e ? JSON.parse(e.dataset.qkSum) : null; }")
        recs = await pg.evaluate("()=>window.__rec.map(r=>r[0]+'|'+r[1])")
        if case == 'retry':
          has = await pg.evaluate("()=>!!document.querySelector('[data-qk-retry]')")
          if has:
            await pg.click('[data-qk-retry]'); await pg.wait_for_timeout(120)
            n2 = await play(pg)
            q2 = await pg.evaluate("()=>{ const e=document.querySelector('[data-qk-sum]'); return e ? JSON.parse(e.dataset.qkSum) : null; }")
            first = await pg.evaluate("()=>document.querySelector('.co-end').innerText")
            recs2 = await pg.evaluate("()=>window.__rec.length")
            if not (q2 and q2['all'] == n2 and n2 >= 1 and str(N) in first and recs2 >= len(recs)): bad.append([sc, case, 'retry', n2, q2, first[:120]])
          rows.append([sc, case, n, q]); continue
        # 突き合わせ：答えた ＝ 出た ＝ 全部 の 問題、客観 ＋ 自己評価 ＝ 答えた、記録 は 1問 に 1つ まで
        cnt_ok = q and q['all'] == n == N and q['n'] + q['self'] == n and len(recs) == len(set(recs)) and len(recs) <= n
        if case == 'script': cnt_ok = cnt_ok and q['notRec'] >= 1
        if case in ('normal', 'micfail', 'self'): cnt_ok = cnt_ok and q['ok'] == q['n']
        if case == 'wrong': cnt_ok = cnt_ok and q['ok'] == 0
        if not cnt_ok: bad.append([sc, case, n, N, q, len(recs)])
        rows.append([sc, case, n, q])
    ok('42通り すべて で 数 が 合う（二重 記録 なし、途中 で やめた とき は 答えた 分 だけ）', not bad, bad[:3])
    await pg.evaluate("()=>QK.stop()")
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    # ---------------------------------------------------------------- 戻る の 導線
    print('\n■ N-1 コース：レッスン の とちゅう → 端末 の 戻る・← ・やめる で 確認、「やめない」なら のこる、★ は つかない')
    ctx, pg, errs, dlg, mode = await fresh(b, init=None)
    async def co_answer():
      for _ in range(6):
        if await pg.evaluate("()=>!!document.querySelector('[data-goq]')"): await pg.click('[data-goq]'); await pg.wait_for_timeout(150)
        if await pg.evaluate("()=>!!document.querySelector('main button[data-opt]')"):
          await pg.evaluate("()=>document.querySelector('main button[data-opt]').click()"); await pg.wait_for_timeout(150); return True
        nx = await pg.query_selector('[data-next]')
        if nx and await nx.is_visible(): await nx.click(); await pg.wait_for_timeout(150)
        else: return False
      return False
    await go(pg, 'course.html')
    await pg.evaluate("()=>{CJ_COURSE.UNITS.slice(0,CJ_COURSE.UNITS.findIndex(u=>u.id==='u9')).forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3)); CJ.courseSave(u.id+'.t',3)})}")
    for way in ['device', 'quit']:   # レッスン 中 は ヘッダー を かくす（前 から の 集中 表示）ので、✕ と 端末 の 戻る
      await go(pg, 'course.html'); await pg.evaluate("()=>document.querySelector('[data-start=\"u9|l1\"]').click()"); await pg.wait_for_timeout(600)
      a = await co_answer()
      dlg.clear(); mode[0] = 'dismiss'
      if way == 'quit': await pg.click('[data-quit]'); await pg.wait_for_timeout(300)
      else: await back(pg, way)
      s1 = await pg.evaluate("()=>({q:!!document.querySelector('.co-q'), path:location.pathname})")
      mode[0] = 'accept'
      if way == 'quit': await pg.click('[data-quit]'); await pg.wait_for_timeout(500)
      else: await back(pg, way)
      s2 = await pg.evaluate("()=>({q:!!document.querySelector('.co-q'), path:location.pathname, star:Object.keys((JSON.parse(localStorage.getItem('cj_data'))||{course:{}}).course||{}).filter(k=>k.startsWith('u9.')).length})")
      want = await tx(pg, 'nav.leaveLesson9')
      ok(way + '：確認 の 文（u9：★ は つかない・ことば は のこる）→「やめない」で のこる →「やめる」で ユニット の 地図、★ なし', a and len(dlg) == 2 and dlg[0] == want and s1['q'] and not s2['q'] and s2['path'].endswith('course.html') and s2['star'] == 0, [a, dlg, s1, s2])
    await go(pg, 'course.html'); await pg.evaluate("()=>document.querySelector('[data-start=\"u9|l1\"]').click()"); await pg.wait_for_timeout(600)
    dlg.clear(); await back(pg, 'device')
    s = await pg.evaluate("()=>({q:!!document.querySelector('.co-q'), path:location.pathname})")
    ok('まだ 答えて いない → 確認 なし で ユニット の 地図（ページ は 出ない）', not dlg and not s['q'] and s['path'].endswith('course.html'), [dlg, s])
    await back(pg, 'device', 800)
    ok('もう一度 戻る → 前 の ページ（ホーム）', not (await pg.evaluate("()=>location.pathname")).endswith('course.html'))
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-2 スピーキング：とちゅう → 戻る で 確認、「やめる」で ユニット、★ は つかない')
    ctx, pg, errs, dlg, mode = await fresh(b)
    for way in ['device', 'quit']:
      await go(pg, 'speak.html'); await pg.evaluate(FAKE_SPEAK); await pg.evaluate("()=>document.querySelector('[data-start=\"s1|l1\"]').click()"); await pg.wait_for_timeout(600)
      for _ in range(12):
        if await pg.evaluate("()=>!!document.querySelector('[data-judge]')"): break
        await pg.evaluate("()=>{ const g=document.querySelector('[data-goq],[data-show],[data-next]'); g&&g.click(); }"); await pg.wait_for_timeout(150)
      j = await pg.evaluate("()=>{ const b=document.querySelector('[data-judge=\"1\"]'); b&&b.click(); return !!b; }"); await pg.wait_for_timeout(150)
      dlg.clear(); mode[0] = 'dismiss'; await back(pg, way, sel='[data-quit]')
      s1 = await pg.evaluate("()=>!!document.querySelector('.sp-card,[data-next],[data-judge]')")
      mode[0] = 'accept'; await back(pg, way, sel='[data-quit]')
      s2 = await pg.evaluate("()=>({card:!!document.querySelector('.sp-card'), path:location.pathname, rec:Object.keys((JSON.parse(localStorage.getItem('cj_data'))||{course:{}}).course||{}).filter(k=>k.startsWith('sp:')).length})")
      want = await tx(pg, 'nav.leaveSpeak')
      ok(way + '：確認 →「やめない」で のこる →「やめる」で ユニット、記録 なし', j and len(dlg) == 2 and dlg[0] == want and s1 and not s2['card'] and s2['path'].endswith('speak.html') and s2['rec'] == 0, [j, dlg, s1, s2])
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-3 今日 の 練習：答えた あと → 戻る で「○問 は 記録 ずみ」の 確認、「やめる」で メニュー')
    ctx, pg, errs, dlg, mode = await fresh(b)
    for way in ['device', 'quit']:
      await go(pg, 'practice.html'); await pg.evaluate(FAKE_SPEAK)
      await pg.click('[data-slot="night"]'); await pg.wait_for_timeout(300)
      dlg.clear(); await back(pg, way)
      s0 = await pg.evaluate("()=>({menu:document.getElementById('menu').style.display!=='none', path:location.pathname})")
      ok(way + '：答えて いない → 確認 なし で メニュー', not dlg and s0['menu'] and s0['path'].endswith('practice.html'), [dlg, s0])
      await pg.click('[data-slot="night"]'); await pg.wait_for_timeout(300)
      for _ in range(3):
        await pg.evaluate("()=>{ const s=document.querySelector('[data-a=\"show\"]'); s&&s.click(); }"); await pg.wait_for_timeout(120)
        await pg.evaluate("()=>{ const s=document.querySelector('[data-a=\"ok\"]'); s&&s.click(); }"); await pg.wait_for_timeout(150)
        await pg.evaluate("()=>{ const s=document.querySelector('.fs-next'); s&&s.click(); }"); await pg.wait_for_timeout(150)
      prac0 = await pg.evaluate("()=>Object.keys(JSON.parse(localStorage.getItem('cj_data')).prac||{}).length")
      mode[0] = 'dismiss'; await back(pg, way)
      s1 = await pg.evaluate("()=>document.getElementById('drill').style.display!=='none'")
      mode[0] = 'accept'; await back(pg, way)
      s2 = await pg.evaluate("()=>({menu:document.getElementById('menu').style.display!=='none', prac:Object.keys(JSON.parse(localStorage.getItem('cj_data')).prac||{}).length})")
      ok(way + '：確認（答えた 数 は 記録 ずみ）→「やめない」で のこる →「やめる」で メニュー、記録 は そのまま', len(dlg) == 2 and dlg[0] == await tx(pg, 'nav.leaveSaved', 3) and s1 and s2['menu'] and s2['prac'] == prac0 and prac0 >= 1, [dlg, s1, s2, prac0])
    await go(pg, 'grammar.html'); gid = await pg.evaluate("()=>(window.CJ_GRAMMAR||window.GRAMMAR||[]).length ? (window.CJ_GRAMMAR||window.GRAMMAR)[0].id : null")
    if gid:
      await pg.goto(BASE + 'practice.html?g=' + gid); await pg.wait_for_timeout(800)
      dlg.clear(); await pg.go_back(); await pg.wait_for_timeout(700)
      ok('文法 から 直接 開いた 練習：端末 の 戻る → 文法 の ページ（前 と 同じ）', (await pg.evaluate("()=>location.pathname")).endswith('grammar.html') and not dlg, dlg)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-4 言いかえ・地図・はじめの一歩・聞きとり・クイズ・マイことば：戻る で 前 の 画面、とちゅう なら 確認')
    ctx, pg, errs, dlg, mode = await fresh(b)
    res = {}
    # 言いかえ
    await go(pg, 'switch.html'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-a="start"]'); await pg.wait_for_timeout(300)
    dlg.clear(); await back(pg, 'device'); r0 = await pg.evaluate("()=>!!document.querySelector('[data-a=\"start\"]')")
    await pg.click('[data-a="start"]'); await pg.wait_for_timeout(300)
    for _ in range(2):
      await pg.evaluate("()=>{ const b=document.querySelector('[data-a=\"show\"]'); b&&b.click(); }"); await pg.wait_for_timeout(120)
      await pg.evaluate("()=>{ const b=document.querySelector('[data-a=\"ok\"]'); b&&b.click(); }"); await pg.wait_for_timeout(120)
      await pg.evaluate("()=>{ const b=document.querySelector('.fs-next,[data-a=\"next\"]'); b&&b.click(); }"); await pg.wait_for_timeout(150)
    mode[0] = 'accept'; await back(pg, 'header')
    r1 = await pg.evaluate("()=>!!document.querySelector('[data-a=\"start\"]')")
    res['switch'] = [r0, r1, list(dlg)]
    want = await tx(pg, 'nav.leaveSaved', 2)
    ok('言いかえ：答えて いない → 確認 なし で 設定 画面、2問 答えた あと ← → 確認（2問 は 記録 ずみ）→ 設定 画面', r0 and r1 and dlg == [want], res['switch'])
    await pg.click('[data-a="start"]'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{ document.querySelector('[data-a=\"show\"]').click(); }"); await pg.wait_for_timeout(120)
    await pg.evaluate("()=>{ document.querySelector('[data-a=\"ok\"]').click(); }"); await pg.wait_for_timeout(150)
    await pg.evaluate("()=>{ const b=document.querySelector('.fs-next,[data-a=\"next\"]'); b&&b.click(); }"); await pg.wait_for_timeout(150)
    dlg.clear(); mode[0] = 'accept'; await pg.click('[data-a="quit"]'); await pg.wait_for_timeout(400)
    await back(pg, 'device', 800)
    ok('言いかえ：✕ やめる も 確認 → 設定 画面、そのあと 戻る → 前 の ページ（設定 画面 が 2回 出ない）', len(dlg) == 1 and not (await pg.evaluate("()=>location.pathname")).endswith('switch.html'), dlg)
    # 地図
    await go(pg, 'map.html'); await pg.click('#quizBtn'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{ const b=document.querySelector('#map [data-p]'); b&&b.dispatchEvent(new MouseEvent('click',{bubbles:true})); }"); await pg.wait_for_timeout(200)
    dlg.clear(); mode[0] = 'dismiss'; await back(pg, 'device')
    m1 = await pg.evaluate("()=>!!document.querySelector('#quizBar [data-act]')||document.getElementById('quizBar').innerText.length>0")
    mode[0] = 'accept'; await back(pg, 'device')
    m2 = await pg.evaluate("()=>({path:location.pathname, bar:document.getElementById('quizBar').innerText.trim().length})")
    ok('地図 クイズ：答えた あと 戻る → 「記録 されません」の 確認 →「やめる」で 地図', len(dlg) == 2 and dlg[0] == await tx(pg, 'nav.leaveNoSave') and m2['path'].endswith('map.html'), [dlg, m1, m2])
    # はじめの一歩
    await go(pg, 'start.html#s1'); await pg.click('[data-act="quiz"]'); await pg.wait_for_timeout(250)
    await pg.evaluate("()=>document.querySelector('button.option-btn').click()"); await pg.wait_for_timeout(150)
    await pg.click('[data-act="next"]'); await pg.wait_for_timeout(150)
    dlg.clear(); mode[0] = 'accept'; await back(pg, 'device')
    s = await pg.evaluate("()=>({quiz:!!document.querySelector('button.option-btn'), lesson:!!document.querySelector('[data-act=\"quiz\"]'), path:location.pathname, done:(JSON.parse(localStorage.getItem('cj_prefs')).startDone||[]).length})")
    ok('はじめの一歩：ミニ クイズ の とちゅう 戻る → 確認（クリア は さいご まで）→ ステップ の 説明、クリア なし', len(dlg) == 1 and dlg[0] == await tx(pg, 'nav.leaveStart') and not s['quiz'] and s['lesson'] and s['done'] == 0, [dlg, s])
    await back(pg, 'device', 800)
    ok('はじめの一歩：もう一度 戻る → 前 の ページ', not (await pg.evaluate("()=>location.pathname")).endswith('start.html'))
    # 聞きとり
    await go(pg, 'listen.html'); await pg.evaluate(FAKE_SPEAK)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-open]'); b&&b.click(); }"); await pg.wait_for_timeout(300)
    op = await pg.evaluate("()=>!!document.querySelector('[data-back]')")
    dlg.clear(); await back(pg, 'device')
    l1 = await pg.evaluate("()=>({list:!!document.querySelector('[data-open]'), path:location.pathname+location.search})")
    ok('聞きとり：文 を 開く → 端末 の 戻る で 一覧（ページ は 出ない）', op and l1['list'] and l1['path'].endswith('listen.html') and not dlg, [op, l1, dlg])
    await pg.evaluate("()=>{ const b=document.querySelector('[data-open]'); b&&b.click(); }"); await pg.wait_for_timeout(300)
    await pg.click('[data-back]'); await pg.wait_for_timeout(400)
    await back(pg, 'device', 800)
    ok('聞きとり：画面 の もどる → 一覧、もう一度 戻る → 前 の ページ（一覧 が 2回 出ない）', not (await pg.evaluate("()=>location.pathname")).endswith('listen.html'))
    # クイズ
    await go(pg, 'quiz.html'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>document.querySelector('#qBox button.option-btn').click()"); await pg.wait_for_timeout(200)
    dlg.clear(); mode[0] = 'dismiss'; await back(pg, 'device')
    q1 = await pg.evaluate("()=>location.pathname")
    mode[0] = 'accept'; await back(pg, 'device', 900)
    q2 = await pg.evaluate("()=>location.pathname")
    ok('クイズ：答えた あと 戻る → 確認（1問 は 記録 ずみ）→「やめない」で のこる →「やめる」で 前 の ページ', len(dlg) == 2 and dlg[0] == await tx(pg, 'nav.leaveSaved', 1) and q1.endswith('quiz.html') and not q2.endswith('quiz.html'), [dlg, q1, q2])
    await go(pg, 'quiz.html'); dlg.clear(); await back(pg, 'device', 900)
    ok('クイズ：答えて いない → 確認 なし で 前 の ページ', not dlg and not (await pg.evaluate("()=>location.pathname")).endswith('quiz.html'), dlg)
    # マイことば（カード）
    await go(pg, 'mywords.html'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-mode="cards"]'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-a=\"show\"]'); b&&b.click(); }"); await pg.wait_for_timeout(120)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-a=\"ok\"]'); b&&b.click(); }"); await pg.wait_for_timeout(150)
    dlg.clear(); mode[0] = 'dismiss'; await back(pg, 'device')
    w1 = await pg.evaluate("()=>document.querySelector('[data-mode=\"cards\"]').classList.contains('on')")
    mode[0] = 'accept'; await back(pg, 'device')
    w2 = await pg.evaluate("()=>({list:document.querySelector('[data-mode=\"list\"]').classList.contains('on'), path:location.pathname})")
    ok('マイことば：カード で 1まい 答えた あと 戻る → 確認（1問 記録 ずみ）→「やめない」で カード →「やめる」で 一覧', dlg == [await tx(pg, 'nav.leaveSaved', 1)] * 2 and w1 and w2['list'] and w2['path'].endswith('mywords.html'), [dlg, w1, w2])
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-5 🏠 と ほか の ページ：とちゅう の 確認、終わった あと は 確認 なし')
    ctx, pg, errs, dlg, mode = await fresh(b)
    await go(pg, 'quiz.html'); await pg.evaluate("()=>document.querySelector('#qBox button.option-btn').click()"); await pg.wait_for_timeout(200)
    dlg.clear(); mode[0] = 'dismiss'; await pg.click('#hdHome'); await pg.wait_for_timeout(500)
    ok('クイズ の とちゅう 🏠 → 確認（答えた 数 は 記録 ずみ）、「やめない」なら のこる', len(dlg) == 1 and dlg[0] == await tx(pg, 'nav.leaveSaved', 1) and (await pg.evaluate("()=>location.pathname")).endswith('quiz.html'), dlg)
    mode[0] = 'accept'; await pg.click('#hdHome'); await pg.wait_for_timeout(900)
    ok('「やめる」→ ホーム', (await pg.evaluate("()=>location.pathname")).endswith(('index.html', '/')), dlg)
    await go(pg, 'talk.html#scene=cd%3Acafe-pay'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(250); await play(pg)
    dlg.clear(); await pg.go_back(); await pg.wait_for_timeout(500)
    s = await pg.evaluate("()=>({scene:!!document.querySelector('[data-go]'), end:!!document.querySelector('.co-end')})")
    ok('会話：終わった あと の 端末 の 戻る → 確認 なし で 場面（前 の 修正 の 再確認）', not dlg and s['scene'] and not s['end'], [dlg, s])
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-6 3つ の 言語 × 9ページ：開いて 戻る で エラー なし')
    for lang in [{'lang': 'en'}, {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana'}, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji'}]:
      ctx, pg, errs, dlg, mode = await fresh(b, prefs=lang)
      for u in ['course.html', 'speak.html', 'practice.html', 'switch.html', 'map.html', 'start.html', 'listen.html', 'quiz.html', 'mywords.html', 'cards.html', 'manners.html']:
        await go(pg, u, 500); await pg.go_back(); await pg.wait_for_timeout(250)
      ok(lang['lang'] + '/' + lang.get('jaLevel', '') + '：エラー 0', not errs, errs[:3])
      await ctx.close()

    await b.close()
  print(f'\np5.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
