# 🧪 v135-p2：場面 会話 の 新しい 発話 画面（自動 マイク・秒数・照合）と レビュー S1-R1〜R6・実機 の 修正
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p11.test.py
# 確かめられない こと：本物 の 音声 認識・マイク の 許可 の 画面・iPhone Safari／PWA・Android Chrome の 実機（にせ の 音声 認識 と 読み上げ で 動かす）
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:700] if info is not None else ''))

# にせ の 音声 認識。window.__plan：mode（ok／nostart＝話し はじめ の 知らせ なし／nospeech／deny／silent／late＝止めて も あと で 結果）、sp＝話し はじめる まで の ms、text
FAKE_SR = """
window.__plan = { mode: 'ok', sp: 1200, text: '' };
window.__sr = { starts: 0, aborts: 0, stops: 0, live: 0, log: [] };
class FakeSR {
  constructor() { this.onstart = this.onresult = this.onerror = this.onend = this.onspeechstart = null; this._t = []; }
  _at(ms, f) { this._t.push(setTimeout(f, ms)); }
  start() { const S = window.__sr, P = window.__plan; S.starts++; S.live++; S.log.push(['start', Date.now()]);
    this._at(20, () => { this.onstart && this.onstart();
      if (P.mode === 'ok' || P.mode === 'nostart' || P.mode === 'late') {
        if (P.mode !== 'nostart') this._at(P.sp, () => { this.onspeechstart && this.onspeechstart(); });
        this._at(P.sp + 100, () => { this.onresult && this.onresult({ results: [Object.assign([{ transcript: P.text.slice(0, 3) }], { isFinal: false })] }); });
        this._at(P.sp + 300, () => { this.onresult && this.onresult({ results: [Object.assign([{ transcript: P.text }], { isFinal: true })] }); this._end(); });
      } else if (P.mode === 'deny') this._at(30, () => { this.onerror && this.onerror({ error: 'not-allowed' }); this._end(); });
      else if (P.mode === 'nospeech') this._at(60, () => { this.onerror && this.onerror({ error: 'no-speech' }); this._end(); });
    }); }
  _end() { if (this._done) return; this._done = true; window.__sr.live--; window.__sr.log.push(['end', Date.now()]); this.onend && this.onend(); }
  stop() { window.__sr.stops++; if (window.__plan.mode !== 'late') this._t.forEach(clearTimeout); setTimeout(() => this._end(), 20); }
  abort() { window.__sr.aborts++; if (window.__plan.mode !== 'late') this._t.forEach(clearTimeout); if (this._done) return; this.onerror && this.onerror({ error: 'aborted' }); this._end(); }
}
window.SpeechRecognition = FakeSR; window.webkitSpeechRecognition = FakeSR;
"""
NO_SR = "delete window.SpeechRecognition; delete window.webkitSpeechRecognition; try { delete Window.prototype.webkitSpeechRecognition; } catch (e) {} Object.defineProperty(window, 'webkitSpeechRecognition', { value: undefined, configurable: true });"
FAKE_SPEAK = "window.__spoke=[]; CJ.speak=(k,s,onEnd)=>{ window.__spoke.push([k, window.__sr ? window.__sr.live : 0, Date.now()]); setTimeout(()=>onEnd&&onEnd(),60); return true; }; 0;"
SPY = "window.__rec=[]; const _r=CJ_REC.record; CJ_REC.record=function(i,s,r,f){const x=_r.apply(this,arguments); window.__rec.push([i,s,r,f||0]); return x;}; 0;"
ST = "()=>({sp:!!document.querySelector('[data-qk-sp]'), state:(document.querySelector('[data-qk-sp]')||{dataset:{}}).dataset.state||null, sec:(document.querySelector('[data-qk-sec]')||{}).innerText||'', res:!(document.querySelector('[data-qk-res]')||{hidden:true}).hidden, resT:(document.querySelector('[data-qk-res]')||{}).innerText||'', match:(document.querySelector('[data-qk-match]')||{dataset:{}}).dataset.qkMatch||null, pick:[...document.querySelectorAll('[data-qk-pick].on')].map(b=>b.dataset.qkPick), next:document.querySelector('[data-qk-next]')?document.querySelector('[data-qk-next]').disabled:null, self:!!document.querySelector('[data-qk-self]'), consent:!!document.querySelector('[data-qk-consent]'), qid:(QK.cur||{}).id, sk:(QK.cur||{}).sk, rec:(window.__rec||[]).length})"

async def fresh(b, prefs=None, init=FAKE_SR, vw=390, vh=844):
  ctx = await b.new_context(viewport={'width': vw, 'height': vh})
  if init: await ctx.add_init_script(init)
  pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
  p = {'lang': 'en', 'langPicked': True}
  if prefs: p.update(prefs)
  await pg.evaluate("p=>{localStorage.clear(); localStorage.setItem('cj_prefs',JSON.stringify(p));}", p)
  dlg = []
  pg.on('dialog', lambda d: (dlg.append(d.message), asyncio.ensure_future(d.accept())))
  return ctx, pg, errs, dlg

async def to_say(pg, scene='cd%3Afood-cant-2', th='?t=food', plan=None):
  await pg.goto('about:blank'); await pg.goto(BASE + 'talk.html' + th + '#scene=' + scene); await pg.wait_for_timeout(700)
  await pg.evaluate(SPY + FAKE_SPEAK)
  if plan: await pg.evaluate("p=>Object.assign(window.__plan,p)", plan)
  await pg.click('[data-go]'); await pg.wait_for_timeout(200)
  for _ in range(2):   # 知る・思い出す を 正解 で
    if await pg.evaluate("()=>!!document.querySelector('[data-qk-play]')"):
      await pg.evaluate("()=>document.querySelector('[data-qk-play]').click()"); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)
    await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()"); await pg.wait_for_timeout(120)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(150)

async def wait_res(pg, ms=6000):
  try: await pg.wait_for_function("()=>{ const r=document.querySelector('[data-qk-res]'); return r && !r.hidden; }", timeout=ms)
  except Exception: pass
  return await pg.evaluate(ST)

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    print('■ N-1 はじめ の 説明 と 同意（自動 マイク）。断って も 前 の 形 で 進める')
    ctx, pg, errs, dlg = await fresh(b)
    await to_say(pg)
    s = await pg.evaluate(ST)
    ok('はじめて の 話す 問題：自動 マイク の 説明 と 2つ の ボタン、下 に 前 の 形（自分 で 選ぶ）も ある', s['consent'] and s['self'] and not s['sp'] and await pg.evaluate("()=>__sr.starts") == 0, s)
    txt = await pg.evaluate("()=>document.querySelector('[data-qk-consent]').innerText")
    ok('説明 に「保存 しない」「ブラウザ の 音声 認識」「サーバー に 送る ブラウザ も ある」「いつでも オフ」', all(k in txt for k in ['does not save', 'speech recognition', 'server', 'turn this off']), txt)
    await pg.click('[data-qk-auto="0"]'); await pg.wait_for_timeout(200)
    s = await pg.evaluate(ST)
    ok('「つかわない」→ 説明 が きえて 前 の 形、マイク は 始まらない、設定 に 保存（autoMic false）', not s['consent'] and s['self'] and not s['sp'] and await pg.evaluate("()=>__sr.starts") == 0 and await pg.evaluate("()=>CJ.getPrefs().autoMic") is False, s)
    await pg.click('[data-qk-autoon]'); await pg.wait_for_timeout(200)
    s = await wait_res(pg)
    ok('「自動 マイク を オン」→ 新しい 発話 画面 に なり、自動 で 始まる', s['sp'] and await pg.evaluate("()=>__sr.starts") >= 1, s)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-2 自動 の 流れ：相手 の 声 → 終わって から 認識 → 秒数 → 結果（照合 は 参考）→ 自分 で 選ぶ → 次へ')
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await to_say(pg, plan={'mode': 'ok', 'sp': 1200, 'text': '辛いものは苦手です'})
    await pg.wait_for_timeout(300)
    s0 = await pg.evaluate(ST)
    s = await wait_res(pg)
    spoke = await pg.evaluate("()=>window.__spoke"); log = await pg.evaluate("()=>__sr.log")
    ok('相手 の せりふ を 先 に 流し、その とき マイク は 動いて いない（重ならない）', len(spoke) >= 1 and all(x[1] == 0 for x in spoke) and log and log[0][1] >= spoke[-1][2], [spoke, log])
    sec = float(s['sec'].split()[0]) if s['sec'] and s['sec'][0].isdigit() else -1
    ok('秒数：準備 が できて から 話し はじめる まで（約 1.2秒）で 止まる', 1.0 <= sec <= 1.8, s)
    ok('結果：認識 した 文・手本・ほか の 言い方・秒数・照合（一致）、おすすめ は「すぐ 言えた」', s['res'] and s['match'] == 'match' and s['pick'] == ['quick'] and s['next'] is False and '辛いものは苦手です' in s['resT'], s)
    ok('結果 を 出す まで は 記録 しない', s['rec'] == 2, s)
    await pg.evaluate("()=>{ const b=document.querySelector('[data-qk-next]'); b.click(); b.click(); }"); await pg.wait_for_timeout(300)
    rec = await pg.evaluate("()=>window.__rec")
    ok('次へ を 2回 押して も 記録 は 1つ（c:speak quick、ヒント なし）、次 の 問題（使う）へ', len(rec) == 3 and rec[2][1:] == ['c:speak', 'quick', 0] and await pg.evaluate("()=>QK.cur.sk") == 'c:use', rec)
    s = await wait_res(pg)
    ok('次 の 問題 も 自動 で 始まる（マイク は 1つ ずつ、前 の は 止まって いる）', s['res'] and await pg.evaluate("()=>__sr.live") == 0, s)
    await pg.evaluate("()=>window.__plan.text='すみません、卵は食べられません'")
    await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()"); s = await wait_res(pg)
    ok('もう一度：記録 せず に やり直し（照合 は 一致）', s['match'] in ('match', 'near') and len(await pg.evaluate("()=>window.__rec")) == 3, s)
    await pg.evaluate("()=>document.querySelector('[data-qk-next]').click()"); await pg.wait_for_timeout(400)
    r = await pg.evaluate("()=>({end:!!document.querySelector('.co-end'), sum:JSON.parse((document.querySelector('[data-qk-sum]')||{dataset:{qkSum:'{}'}}).dataset.qkSum), rec:window.__rec.map(x=>x[1]+':'+x[2])})")
    ok('結果 画面：答えた 4・話す 2（記録 は 4つ、二重 なし）', r['end'] and r['sum'].get('all') == 4 and r['sum'].get('self') == 2 and len(r['rec']) == 4, r)
    ok('Can-do は ●（別条件 でも できた）', await pg.evaluate("()=>QK.cando('cd:food-cant-2')") == 'use')
    ok('秒数 は 保存 しない（cj_rec の 記録 の 形 は 前 と 同じ 6つ の 欄）', await pg.evaluate("()=>JSON.parse(localStorage.getItem('cj_rec')).ev.every(e=>e.length===6)"))
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-3 照合 と 秒数 の 別々 の 判定：ちがう 文・話し はじめ の 知らせ なし・聞こえない・10秒 だまる')
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await to_say(pg, plan={'mode': 'ok', 'sp': 600, 'text': 'ラーメンが好きです'})
    s = await wait_res(pg)
    ok('ちがう 文 → 「ちがう かも（参考）」、おすすめ なし、次へ は 選ぶ まで 押せない（まちがい と 決めない）', s['match'] == 'diff' and s['pick'] == [] and s['next'] is True and 'reference' in s['resT'], s)
    await pg.click('[data-qk-pick="alt"]'); await pg.click('[data-qk-next]'); await pg.wait_for_timeout(300)
    ok('自分 で「別 の 言い方」を 選べる → その まま 記録', (await pg.evaluate("()=>window.__rec"))[-1][2] == 'alt')
    await wait_res(pg)
    await pg.evaluate("()=>{window.__plan.mode='nostart'; window.__plan.text='すみません、卵は食べられません';}")
    await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()"); s = await wait_res(pg)
    ok('話し はじめ の 知らせ が ない ブラウザ → 秒数 は「—」と「はかれません」（結果 が 来た 時刻 で 代わり に しない）', s['sec'].startswith('—') and 'could not be measured' in s['resT'] and s['pick'] == ['think'], s)
    await pg.evaluate("()=>{window.__plan.mode='nospeech';}"); await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()"); s = await wait_res(pg)
    ok('聞こえない（no-speech）→「聞こえません でした」、もう一度・自分 で 選ぶ', 'No voice' in s['resT'] and s['next'] is True and s['rec'] == 3, s)
    st0 = await pg.evaluate("()=>__sr.starts")
    await pg.evaluate("()=>{window.__plan.mode='silent';}"); await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()"); await pg.wait_for_timeout(1500)
    s1 = await pg.evaluate(ST)
    ok('だまって いる 間 は 秒数 が 進む（5秒 を こえても 失敗 に しない）', s1['state'] == 'ready' and not s1['res'], s1)
    s = await wait_res(pg, 12000)
    ok('10秒 話さない → 自動 で 止めて「聞こえません でした」（記録 しない）', s['res'] and 'No voice' in s['resT'] and await pg.evaluate("()=>__sr.stops") >= 1 and s['rec'] == 3 and await pg.evaluate("()=>__sr.starts") == st0 + 1, s)
    await pg.evaluate("()=>{window.__plan.mode='silent';}"); await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()")
    await pg.wait_for_function("()=>document.querySelector('[data-qk-sp]').dataset.state==='ready'", timeout=5000)
    stops = await pg.evaluate("()=>__sr.stops"); await pg.evaluate("()=>document.querySelector('[data-qk-mic]').click()"); s = await wait_res(pg)
    ok('聞いて いる 途中 に マイク の ボタン → 止める（手動 で 止める）', await pg.evaluate("()=>__sr.stops") == stops + 1 and s['res'], s)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-4 許可 なし・非対応・聞き直し・画面 が かくれる・戻る・遅れて 来る 結果')
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await to_say(pg, plan={'mode': 'deny'})
    await pg.wait_for_timeout(900); s = await pg.evaluate(ST)
    ok('マイク を 断った → 前 の 形（自分 で 選ぶ）に もどり、理由 を 出す。設定 は 変えない', not s['sp'] and s['self'] and 'not allowed' in await pg.evaluate("()=>document.querySelector('[data-qk-heard]').innerText") and await pg.evaluate("()=>CJ.getPrefs().autoMic") is True, s)
    await pg.click('[data-qk-self="think"]'); await pg.wait_for_timeout(200); await pg.evaluate("()=>document.querySelector('.fs-next').click()"); await pg.wait_for_timeout(300)
    s = await pg.evaluate(ST)
    ok('この 練習 の 間 は 次 の 問題 も 前 の 形（もう 一度 許可 を 聞かない）', not s['sp'] and s['self'] and await pg.evaluate("()=>__sr.starts") == 1, s)
    await ctx.close()
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True}, init=NO_SR)
    await to_say(pg)
    s = await pg.evaluate(ST)
    ok('音声 認識 が ない 端末：説明 も 自動 も 出さず、前 の 形 と「マイク が 使えない」案内', not s['sp'] and not s['consent'] and s['self'] and 'can\'t be used' in await pg.evaluate("()=>document.querySelector('[data-qk-heard]').innerText"), s)
    await ctx.close()
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await to_say(pg, plan={'mode': 'silent'}); await pg.wait_for_timeout(700)
    ab0 = await pg.evaluate("()=>__sr.aborts"); n0 = len(await pg.evaluate("()=>window.__spoke"))
    await pg.evaluate("()=>document.querySelector('[data-qk-replay]').click()"); await pg.wait_for_timeout(700)
    sp = await pg.evaluate("()=>window.__spoke")
    ok('聞いて いる 途中 で 🔊 → マイク を 止めて から 流し、終わって から もう一度 聞く（重ならない）', await pg.evaluate("()=>__sr.aborts") == ab0 + 1 and len(sp) == n0 + 1 and sp[-1][1] == 0 and await pg.evaluate("()=>__sr.live") == 1, [sp[-1:], await pg.evaluate("()=>__sr")])
    await pg.evaluate("()=>{ Object.defineProperty(document,'hidden',{value:true,configurable:true}); document.dispatchEvent(new Event('visibilitychange')); }"); await pg.wait_for_timeout(200)
    s = await pg.evaluate(ST)
    ok('画面 が かくれた → マイク を 止めて「とまりました」、記録 しない', s['res'] and 'Paused' in s['resT'] and await pg.evaluate("()=>__sr.live") == 0 and s['rec'] == 2, s)
    await pg.evaluate("()=>{ Object.defineProperty(document,'hidden',{value:false,configurable:true}); }")
    await pg.evaluate("()=>document.querySelector('[data-qk-again1]').click()"); await pg.wait_for_timeout(900)
    ok('もう一度 で 続ける', await pg.evaluate("()=>__sr.live") == 1, await pg.evaluate("()=>[__sr, document.querySelector('[data-qk-sp]').dataset.state]"))
    await pg.go_back(); await pg.wait_for_timeout(600)
    r = await pg.evaluate("()=>({live:__sr.live, url:location.hash, run:!!document.querySelector('.qk-card')})")
    ok('途中 で 戻る（確認 →「やめる」）→ マイク は 止まる、場面 に もどる', r['live'] == 0 and not r['run'] and r['url'].startswith('#scene='), [r, dlg])
    await ctx.close()
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await to_say(pg, plan={'mode': 'late', 'sp': 1500, 'text': '辛いものは苦手です'}); await pg.wait_for_timeout(700)
    await pg.evaluate("()=>document.querySelector('[data-qk-replay]').click()"); await pg.wait_for_timeout(3500)
    s = await pg.evaluate(ST)
    ok('止めた 前 の 認識 の 結果 が あと から 来て も、今 の 回 に まぜない（記録 も 1回 だけ の 流れ）', s['rec'] == 2 and s['res'] and await pg.evaluate("()=>__sr.starts") == 2, s)
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-5 聴解 の 自動 再生・遷移 で 止める・読み上げ の 文')
    ctx, pg, errs, dlg = await fresh(b, {'autoMic': True})
    await pg.goto(BASE + 'jlpt.html?t=food'); await pg.wait_for_timeout(500); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-sec="chokai"]'); await pg.wait_for_timeout(1500)
    sp = await pg.evaluate("()=>window.__spoke.map(x=>x[0])")
    ok('聴解 の 問題 を 出す と 自動 で 流れる（押さなくて も）', len(sp) >= 2, sp)
    await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(100)
    await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()"); await pg.wait_for_timeout(150)
    ok('自動 で 聞いた あと の 答え は 記録 される（聞き直し の 印 なし）', await pg.evaluate("()=>window.__rec.length===1 && window.__rec[0][3]===0"), await pg.evaluate("()=>window.__rec"))
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }"); await pg.wait_for_timeout(200)
    await pg.evaluate("()=>{ history.back(); }"); await pg.wait_for_timeout(300)
    n1 = await pg.evaluate("()=>window.__spoke.length"); await pg.wait_for_timeout(1500)
    ok('つぎ の 問題 で 流れ はじめて すぐ 戻る → 音声 の 続き は 流れない', await pg.evaluate("()=>window.__spoke.length") == n1 and await pg.evaluate("()=>!document.querySelector('.qk-card')"), [n1, await pg.evaluate("()=>window.__spoke.length")])
    await pg.evaluate("()=>CJ.setPref('autoSpeak', false)")
    await pg.goto(BASE + 'jlpt.html?t=food'); await pg.wait_for_timeout(500); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-sec="chokai"]'); await pg.wait_for_timeout(1000)
    ok('「自動 で 読む」を オフ に した 人 は 自動 再生 しない', await pg.evaluate("()=>window.__spoke.length") == 0)
    await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(500)
    for f in ['jlpt-data-n5.js', 'jlpt-data-n5-food.js']: await pg.add_script_tag(url=BASE + f)
    r = await pg.evaluate("""()=>{ const out=[], bad=[]; const L=[];
      CJ_TALK.THEMES.forEach(t=>t.SCENES.forEach(sc=>{ sc.dlg.forEach(l=>L.push(l.s)); [sc.say, sc.use].forEach(x=>x.cue&&L.push(x.cue.s)); }));
      CJ_JLPT.THEMES.forEach(t=>t.Q.forEach(q=>{ if(q.audio){ q.audio.lines.forEach(l=>L.push(l.s)); if(q.audio.ask) L.push(q.audio.ask); if(q.audio.optAudio) q.opts.forEach(o=>L.push(o)); } }));
      L.forEach(s=>{ const k=QK.read(s); if(/\\{/.test(s)) CJ.speakKj(k, s); const u=CJ.utterText(k); out.push(u); if(/入っ|辛|人気|何名様|召/.test(u)) bad.push([s,u]); });
      return { n:L.length, bad, egg: CJ.utterText(QK.read('これには {卵|たまご}が {入|はい}って いますが、{大丈夫|だいじょうぶ}ですか。')) }; }""")
    ok('会話・聴解 の 音声 ' + str(r['n']) + '行：読みまちがえ やすい 漢字（入って・辛い・人気・何名様・召し上がり）は かな で 読む', not r['bad'] and r['n'] > 60, r['bad'][:5])
    ok('「卵が入っています」は「卵が はいって」と 読む（いって に ならない）', 'はいって' in r['egg'] and '卵' in r['egg'], r['egg'])
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-6 S1-R1：テーマ ごと の ヘッダー・タイトル・説明、メニュー は テーマ に よらない 名前')
    ctx, pg, errs, dlg = await fresh(b)
    rows = {}
    for u in ['talk.html', 'talk.html?t=food', 'talk.html?t=food#rel', 'talk.html#rel']:
      await pg.goto('about:blank'); await pg.goto(BASE + u); await pg.wait_for_timeout(600)
      rows[u] = await pg.evaluate("()=>({hd:document.getElementById('hdTitle').innerText, title:document.title, desc:(document.querySelector('main .card p.muted')||{}).innerText||'', sum:(document.querySelector('.qk-sum summary')||{}).innerText||''})")
    ok('カフェ：ヘッダー・タイトル は ☕ カフェ', rows['talk.html']['hd'].startswith('☕') and 'Café' in rows['talk.html']['title'], rows['talk.html'])
    ok('食べもの：ヘッダー・タイトル は 🍽️、カフェ の 言葉 なし', rows['talk.html?t=food']['hd'].startswith('🍽️') and 'Food' in rows['talk.html?t=food']['title'] and 'af' not in rows['talk.html?t=food']['hd'], rows['talk.html?t=food'])
    ok('食べもの の 関連 表現：説明・まとめ の 題 に カフェ が 出ない', 'café' not in (rows['talk.html?t=food#rel']['desc'] + rows['talk.html?t=food#rel']['sum']).lower() and 'eating out' in rows['talk.html?t=food#rel']['desc'], rows['talk.html?t=food#rel'])
    ok('カフェ の 関連 表現 は 前 の まま', 'café' in rows['talk.html#rel']['desc'].lower(), rows['talk.html#rel'])
    await pg.goto(BASE + 'talk.html?t=food#scene=cd%3Afood-cant'); await pg.wait_for_timeout(700)
    ok('前 の 版 の 場面 id（cd:food-cant）の リンク → 今 の 場面（cd:food-cant-2）', await pg.evaluate("()=>decodeURIComponent(location.hash)") == '#scene=cd:food-cant-2' and await pg.evaluate("()=>!!document.querySelector('[data-go]')"))
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    for i in range(2):
      await pg.evaluate("()=>{ const p=document.querySelector('[data-qk-play]'); p&&p.click(); }"); await pg.wait_for_timeout(1500)
      await pg.evaluate("()=>document.querySelector('[data-qk-o=\"'+QK.cur.ans+'\"]').click()"); await pg.wait_for_timeout(120); await pg.evaluate("()=>document.querySelector('.fs-next').click()"); await pg.wait_for_timeout(150)
    r = await pg.evaluate("()=>({chips:[...document.querySelectorAll('.qk-chip')].map(c=>c.innerText), sct:(document.querySelector('.qk-sct')||{}).innerText||''})")
    ok('話す 問題：上 に 場面 の 名前、相手 は「To: staff」（カフェ に しない）', r['sct'].startswith('🌶️') and any(c.endswith('To: staff') for c in r['chips']), r)
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(500)
    ok('ホーム・メニュー の 入口 名 は「Scene talk／Scene conversations」（カフェ に しない）', await pg.evaluate("()=>CJ.t('hub.talk')==='Scene talk' && CJ.t('tk.title')==='Scene conversations'"))
    ok('エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ N-7 ページ を 開く とき の ちらつき（初期化 前 に 前 の ヘッダー・空 の カード・ちがう 色 を 出さない）')
    for th, col in [('night', 'rgb(26, 11, 61)'), ('pink', 'rgb(42, 12, 34)'), ('sky', 'rgb(13, 31, 56)'), ('matcha', 'rgb(15, 38, 26)')]:
      ctx = await b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = await ctx.new_page()
      await pg.goto(BASE + 'index.html'); await pg.evaluate("p=>localStorage.setItem('cj_prefs',JSON.stringify(p))", {'lang': 'en', 'langPicked': True, 'theme': th, 'themePicked': True})
      await pg.route('**/common.js*', lambda r: r.abort())
      bad = []
      for u in ['map.html', 'talk.html', 'course.html', 'settings.html']:
        await pg.goto(BASE + u, wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        r = await pg.evaluate("()=>({th:document.documentElement.dataset.th, bg:getComputedStyle(document.documentElement).backgroundColor, hd:getComputedStyle(document.querySelector('header')||document.body).visibility, mn:getComputedStyle(document.querySelector('main')||document.body).visibility})")
        if not (r['th'] == th and r['bg'] == col and r['hd'] == 'hidden' and r['mn'] == 'hidden'): bad.append([u, r])
      await pg.wait_for_timeout(3200)
      late = await pg.evaluate("()=>getComputedStyle(document.querySelector('main')).visibility")
      ok(th + '：common.js の 前 は テーマ の 背景 色 だけ（ヘッダー・中身 は かくす）、動かない とき も 3秒 で 出す', not bad and late == 'visible', [bad, late])
      await ctx.close()
    ctx, pg, errs, dlg = await fresh(b, {'theme': 'night', 'themePicked': True}, init=None)
    bad = []
    for u in ['map.html', 'talk.html', 'jlpt.html', 'course.html', 'stats.html', 'settings.html', 'speak.html', 'index.html']:
      await pg.goto(BASE + u); await pg.wait_for_timeout(500)
      r = await pg.evaluate("()=>({dk:document.body.classList.contains('dk'), vis:getComputedStyle(document.querySelector('main')||document.body).visibility, empty:[...document.querySelectorAll('main .card')].filter(c=>!c.innerHTML.trim() && c.offsetParent).length})")
      if not (r['dk'] and r['vis'] == 'visible' and r['empty'] == 0): bad.append([u, r])
    ok('ふつう に 開く と すぐ 見える、空 の カード は 出ない（8ページ）', not bad and not errs, [bad, errs[:2]])
    await ctx.close()

    print('\n■ N-8 3つ の 言語 × 4つ の 色（320px）：新しい 発話 画面 が はみ出さない')
    for th in ['matcha', 'night', 'pink', 'sky']:
      for ln, pf in [('en', {'lang': 'en'}), ('kana', {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana'}), ('kanji', {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji'})]:
        prefs = dict(pf); prefs.update({'theme': th, 'themePicked': True, 'autoMic': True, 'langPicked': True})
        ctx, pg, errs, dlg = await fresh(b, prefs, vw=320, vh=640)
        await to_say(pg, plan={'mode': 'ok', 'sp': 400, 'text': '辛いものは苦手です'}, scene='cd%3Afood-cant-2')
        w1 = await pg.evaluate("()=>document.documentElement.scrollWidth"); s = await wait_res(pg)
        w2 = await pg.evaluate("()=>document.documentElement.scrollWidth")
        br = await pg.evaluate("()=>/\\{[^}]*\\|/.test(document.querySelector('main').innerText)")
        ok(th + '・' + ln + '：はみ出し なし・結果 まで 出る・{ } が 見えない・エラー 0', w1 <= 320 and w2 <= 320 and s['res'] and not br and not errs, [w1, w2, s['res'], br, errs[:2]])
        await ctx.close()
    await b.close()
  print('\n%d OK / %d NG' % (OK, NG)); sys.exit(1 if NG else 0)

asyncio.run(main())
