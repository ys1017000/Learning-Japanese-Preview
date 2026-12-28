# 🧪 P3b（jlpt.html・talk.html・qkit.js）の テスト T-2〜T-9。実際 の ページ を Chromium で 開く
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/p3.test.py
# 確かめられない こと：iPhone 実機、本物 の 音声 の 再生・聞こえ方、マイク
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:500] if info is not None else ''))

async def fresh(b, prefs=None, init=None, offline_ok=False):
  ctx = await b.new_context(viewport={'width': 390, 'height': 844})
  if init: await ctx.add_init_script(init)
  pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
  await pg.evaluate("p=>{localStorage.clear(); if(p) localStorage.setItem('cj_prefs',JSON.stringify(p));}", prefs)
  return ctx, pg, errs

async def go(pg, url, wait=700):
  await pg.goto('about:blank'); await pg.goto(BASE + url); await pg.wait_for_timeout(wait)

# 音声 を「すぐ 最後 まで 流れた」こと に する（Chromium の 機械 の 声 は テスト で 鳴らない ため）
FAKE_SPEAK = "window.__spoke=[]; CJ.speak=(k,s,onEnd)=>{window.__spoke.push(k); setTimeout(()=>onEnd&&onEnd(),5); return true;}; 0;"
SPY = "window.__rec=[]; const _r=CJ_REC.record; CJ_REC.record=function(i,s,r,f){const x=_r.apply(this,arguments); window.__rec.push([i,s,r,f||0,!!x.counted]); return x;}; 0;"

# 1つ の 練習 を 最後 まで：選ぶ 問題 は pick（'ans' ＝ 正解、'first' ＝ 1つめ）、聴解 は 台本 か 音声
async def play_through(pg, pick='ans', listen='audio', self_r='quick', check=None, limit=40):
  # 画面 の 中 で 直接 押す（Playwright の「押せる まで 待つ」で おそく ならない ように）
  n = 0
  for _ in range(limit):
    st = await pg.evaluate("()=>({end:!!document.querySelector('.co-end'), card:!!document.querySelector('.qk-card'), play:!!document.querySelector('[data-qk-play]'), tile:!!document.querySelector('[data-qk-tile]'), self:!!document.querySelector('[data-qk-self]')})")
    if st['end'] or not st['card']: break
    if check: await check(pg)
    if st['play']:
      if listen == 'audio':
        await pg.evaluate("()=>document.querySelector('[data-qk-play]').click()")
        await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)   # 最後 まで 流れる の を まつ
      else: await pg.evaluate("()=>document.querySelector('[data-qk-script]').click()")
    if st['tile']:
      await pg.evaluate("""()=>{ const q=QK.cur; q.orders[0].forEach(k=>document.querySelector('[data-qk-tile="'+k+'"]').click()); document.querySelector('[data-qk-check]').click(); }""")
    elif st['self']:
      await pg.evaluate("r=>document.querySelector('[data-qk-self=\"'+r+'\"]').click()", self_r)
    else:
      await pg.evaluate("p=>{ const k = p==='ans' ? QK.cur.ans : QK.ord[0]; document.querySelector('[data-qk-o=\"'+k+'\"]').click(); }", pick)
    await pg.wait_for_timeout(120)
    await pg.evaluate("()=>{ const nx=document.querySelector('.fs-next'); nx&&nx.click(); }")
    await pg.wait_for_timeout(120)
    n += 1
  return n

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    print('■ T-7 新しい ページ：3つ の 言語 × 4つ の テーマ（390×844）で エラー なし')
    for lang in [{'lang': 'en', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'kanji', 'langPicked': True}]:
      for th in ['pink', 'matcha', 'sky', 'night']:
        ctx, pg, errs = await fresh(b, dict(lang, theme=th, themePicked=True, langInitV=1))
        for u in ['jlpt.html', 'talk.html', 'talk.html#rel', 'talk.html#review', 'talk.html#scene=cd%3Acafe-order', 'settings.html', 'index.html']:
          await go(pg, u, 450)
        wide = await pg.evaluate("()=>document.documentElement.scrollWidth<=window.innerWidth+1")
        ok(json.dumps(lang, ensure_ascii=False)[:40] + ' ' + th + '：エラー 0、よこ に はみ出さない', not errs and wide, errs[:2])
        await ctx.close()

    print('\n■ T-7 戻る・オフライン')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html'); await pg.click('[data-sec=moji]'); await pg.wait_for_timeout(300)
    await pg.click('#hdBack'); await pg.wait_for_timeout(300)
    ok('JLPT：途中 で やめる → 一覧 に もどる', await pg.evaluate("()=>!!document.querySelector('[data-sec]') && !document.querySelector('.qk-card')"))
    await go(pg, 'talk.html'); await pg.click('[data-sc="cd:cafe-pay"]'); await pg.wait_for_timeout(300)
    await pg.click('#hdBack'); await pg.wait_for_timeout(300)
    ok('会話：場面 → ← で 一覧 に もどる', await pg.evaluate("()=>document.querySelectorAll('[data-sc]').length===6"))
    await pg.wait_for_timeout(1500)
    await ctx.set_offline(True)
    off = {}
    for u in ['jlpt.html', 'talk.html']:
      try:
        await pg.goto(BASE + u); await pg.wait_for_timeout(4500)
        off[u] = await pg.evaluate("()=>!!(document.querySelector('[data-sec]')||document.querySelector('[data-sc]'))")
      except Exception as e: off[u] = str(e)[:80]
    await ctx.set_offline(False)
    ok('オフライン で も 2つ の ページ が 開く（precache）', all(v is True for v in off.values()), off)
    await ctx.close()

    print('\n■ T-3 答え が 出ない（3つ の 言語 × ふりがな 3種類）')
    for lang in [{'lang': 'en', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kana', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kanji', 'langPicked': True}]:
      for jl in ['kana', 'ruby', 'kanji']:
        ctx, pg, errs = await fresh(b, dict(lang, jaLevel=jl, romaji=True, langInitV=1))
        leaks = []
        async def check(pg):
          r = await pg.evaluate("""()=>{
            const c=document.querySelector('.qk-card'), id=c.dataset.qid, q=CJ_JLPT.Q.find(x=>x.id===id); if(!q) return null;
            const qq=c.querySelector('.qk-q'), bad=[];
            if (c.querySelector('.romaji')) bad.push('romaji');
            if (c.querySelector('[data-say]')) bad.push('say');
            if (c.querySelector('.wt')) bad.push('tap');
            if (c.querySelector('.fs-more, .ex-btn')) bad.push('more');
            if (qq.querySelector('.cj-ui-ruby')) bad.push('autoRuby');
            const tg=qq.querySelector('.qk-tgt');
            if (q.fmt==='yomi') { if (!tg || tg.querySelector('rt')) bad.push('tgtRuby'); const a=q.opts[q.ans]; const txt=qq.innerText.replace(/\\s/g,''); if (txt.includes(a)) bad.push('reading:'+a); }
            if (q.fmt==='hyoki') { if (c.querySelector('.qk-opts rt')) bad.push('optRuby'); if (qq.innerText.includes(q.opts[q.ans])) bad.push('kanji'); }
            if (q.audio && q.audio.optAudio && [...c.querySelectorAll('.qk-otext')].some(e=>!e.hidden)) bad.push('optText');
            if (q.audio && !c.querySelector('.qk-script').hidden) bad.push('script');
            return bad.length ? id+':'+bad.join(',') : null; }""")
          if r: leaks.append(r)
        await go(pg, 'jlpt.html')
        for sec in ['moji', 'bunpo', 'dokkai', 'chokai']:
          await go(pg, 'jlpt.html#sec=' + sec, 600)
          await pg.evaluate("()=>{CJ.speak=(k,s,e)=>{setTimeout(()=>e&&e(),5);return true;}}")
          await play_through(pg, check=check)
        ok(json.dumps(lang)[8:22] + ' / ' + jl + '：答える 前 に 答え・ローマ字・🔊・タップ・台本 が 出ない', not leaks and not errs, leaks[:4] + errs[:2])
        await ctx.close()

    print('\n■ T-2 記録 は 1問 1回、形式 → 能力 の 表 どおり、同じ 日 の 2回目 は 数えない')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(SPY + FAKE_SPEAK)
    n = await play_through(pg)
    rec = await pg.evaluate("()=>window.__rec")
    tbl = await pg.evaluate("()=>CJ_JLPT.Q.filter(q=>['yomi','hyoki','ctx','para'].includes(q.fmt)).map(q=>[q.tgt,q.sk])")
    ok('文字・語彙 9問 → record 9回、tgt と 能力 が 問題 と 同じ', n == 9 and [r[:2] for r in rec] == tbl, {'n': n, 'rec': rec[:3]})
    ok('はじめて の 回答 は 数える（counted）', all(r[4] for r in rec))
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(SPY + FAKE_SPEAK)
    await play_through(pg)
    rec2 = await pg.evaluate("()=>window.__rec")
    ev = await pg.evaluate("()=>(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length")
    ok('同じ 日 に もう一度 → 記録 は 残る が 数えない（SAMEDAY）', len(rec2) == 9 and not any(r[4] for r in rec2) and ev == 18, {'ev': ev})
    await go(pg, 'jlpt.html#sec=bunpo'); await pg.evaluate(SPY + FAKE_SPEAK)
    await play_through(pg)
    rec3 = await pg.evaluate("()=>window.__rec")
    ok('文法：gram・order・text の 能力（j:gram・j:order・j:text）', sorted(set(r[1] for r in rec3)) == ['j:gram', 'j:order', 'j:text'], rec3)
    old = await pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('cj_data')||'{}'); return {srs:d.srs||{}, course:d.course||{}}}")
    ok('JLPT の 練習 で 古い srs・コース の 記録 は 変わらない', old['srs'] == {} and old['course'] == {}, old)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ T-4 音声 が 出ない・台本 を 見た → 聴解 に 記録 しない')
    ctx, pg, errs = await fresh(b, init="try{delete Window.prototype.speechSynthesis; delete window.speechSynthesis;}catch(e){}")
    await go(pg, 'jlpt.html#sec=chokai'); await pg.evaluate(SPY)
    auto = await pg.evaluate("()=>{const s=document.querySelector('.qk-script'); return !!s && !s.hidden}")
    ok('音声 なし → はじめ から 台本 の 練習（お知らせ）', auto)
    n = await play_through(pg, listen='script')
    rec = await pg.evaluate("()=>window.__rec")
    ok('聴解 5問 を 答えても j:lc の 記録 0', n == 5 and not [r for r in rec if r[1] == 'j:lc'], rec)
    endtxt = await pg.evaluate("()=>document.querySelector('.co-end').innerText")
    ok('結果 に「聴解 の 記録 に いれなかった 5」と 出る', '5' in endtxt, endtxt[:120])
    await ctx.close()
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html#sec=chokai'); await pg.evaluate(SPY + FAKE_SPEAK)
    n = await play_through(pg, listen='script')
    rec = await pg.evaluate("()=>window.__rec")
    ok('音声 は 出る が 台本 を 見て 答えた → 記録 0', not rec, rec)
    await go(pg, 'jlpt.html#sec=chokai'); await pg.evaluate(SPY + FAKE_SPEAK)
    blocked = await pg.evaluate("()=>{document.querySelector('[data-qk-opt]').click(); return !document.querySelector('.qk-opt.correct')}")
    ok('聞く 前 に 選ぶ と「さき に 聞いて」（答え に ならない）', blocked)
    n = await play_through(pg, listen='audio')
    rec = await pg.evaluate("()=>window.__rec")
    ok('音声 を 最後 まで 聞いて 答えた → 5問 とも j:lc に 記録', n == 5 and len([r for r in rec if r[1] == 'j:lc']) == 5, rec)
    await go(pg, 'jlpt.html#sec=chokai'); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-qk-play]'); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50); await pg.click('[data-qk-play]'); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(100)
    rec = await pg.evaluate("()=>window.__rec")
    ok('2回 聞いた → 旗 REPLAY（2）つき', rec and rec[0][3] & 2 == 2, rec)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ T-5 自己評価 だけ で 進める（マイク・音声認識 なし）')
    ctx, pg, errs = await fresh(b, init="try{window.SpeechRecognition=undefined;window.webkitSpeechRecognition=undefined;}catch(e){}")
    await go(pg, 'talk.html#scene=cd%3Acafe-order'); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    mic = await pg.evaluate("()=>!!document.querySelector('[data-qk-mic]')")
    n = await play_through(pg, listen='audio', self_r='think')
    rec = await pg.evaluate("()=>window.__rec")
    ok('場面 の 4問（聞く・答える・言う・別 の 条件）を マイク なし で 最後 まで', n == 4 and [r[1] for r in rec] == ['c:know', 'c:recall', 'c:speak', 'c:use'], rec)
    # v134-p8：はじめて でも ヒント は 閉じて いる（実機 の 指摘）。押さなければ 旗 なし（押した とき の 旗 は p8.test.py T-1）
    ok('はじめて の 場面 でも ヒント は 閉じて いる → 押さなければ c:speak・c:use とも 旗 HINT なし', rec[2][3] & 1 == 0 and rec[3][3] & 1 == 0, rec)
    ok('音声 認識 が ない 端末 では 🎙️ を 出さない', not mic)
    await go(pg, 'talk.html'); cd = await pg.evaluate("()=>QK.cando('cd:cafe-order')")
    ok('Can-do：別 の 条件 で ヒント なし の think → 「別条件 でも できた」', cd == 'use', cd)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ T-6 Can-do の 判定（履歴・ヒント・別 の 条件。b は 使わない。集計 ずみ は 推定 しない）')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'talk.html')
    r = await pg.evaluate("""()=>{
      const R=CJ_REC, d=R.device(), today=R.dateKey(), out={};
      const mk=(steps)=>{ const r=R.empty(); let ts=1; steps.forEach(s=>R.apply(r,d,ts++,s[0]||today,'cd:cafe-pay',s[1],s[2],s[3]||0,0)); localStorage.setItem('cj_rec',JSON.stringify(r)); CJ_REC._reset&&CJ_REC._reset(); return QK.cando('cd:cafe-pay'); };
      out.none=mk([]);
      out.tried=mk([[null,'c:speak','not']]);
      out.hintThink=mk([[null,'c:speak','think',1]]);
      out.hint=mk([[null,'c:speak','quick',1]]);
      out.self=mk([[null,'c:speak','quick']]);
      out.selfAlt=mk([[null,'c:speak','alt']]);
      out.useHint=mk([[null,'c:speak','quick'],[null,'c:use','quick',1]]);
      out.use=mk([[null,'c:use','think']]);
      out.knowOnly=mk([[null,'c:know','ok'],[null,'c:recall','ok']]);
      out.ngAfter=mk([[R.addDays(today,-3),'c:speak','quick'],[today,'c:speak','not']]);
      // 40日 前 の 記録 → 集計 され、ev が なくなる → 判定 できない
      const r=R.empty(); R.apply(r,d,1,R.addDays(today,-40),'cd:cafe-pay','c:speak','quick',0,0); R.fold(r,d,today); localStorage.setItem('cj_rec',JSON.stringify(r)); CJ_REC._reset&&CJ_REC._reset();
      out.old=QK.cando('cd:cafe-pay'); out.oldEv=r.ev.length; out.oldB=(r.items['cd:cafe-pay|c:speak']||{}).b;
      return out; }""")
    ok('記録 なし → 未練習', r['none'] == 'none', r)
    ok('言えなかった だけ → やってみた（できた と しない）', r['tried'] == 'tried', r)
    ok('ヒント を 見て think → ヒント で できた（b が 0 に なって も 自力 と しない）', r['hintThink'] == 'hint', r)
    ok('ヒント を 見て quick → ヒント で できた', r['hint'] == 'hint', r)
    ok('ヒント なし の quick・alt → 自力 で できた', r['self'] == 'self' and r['selfAlt'] == 'self', r)
    ok('別 の 条件 で ヒント あり → 別条件 に しない（自力 まで）', r['useHint'] == 'self', r)
    ok('別 の 条件 で ヒント なし → 別条件 でも できた', r['use'] == 'use', r)
    ok('聞く・選ぶ だけ → 会話 で できた と しない（やってみた）', r['knowOnly'] == 'tried', r)
    ok('前 に できて、今日 言えなかった → 30日 の 中 で いちばん よい（自力）を 出す', r['ngAfter'] == 'self', r)
    ok('40日 前 の 記録（集計 ずみ、b＝' + str(r['oldB']) + '）→「判定 できない」（b から 推定 しない）', r['old'] == 'old' and r['oldEv'] == 0, r)
    await ctx.close()

    print('\n■ T-8 ★・解放・とびきゅう・srs・スピーキング の 記録 が 変わらない（任意 リンク）')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'course.html')
    await pg.evaluate("()=>{CJ_COURSE.UNITS.slice(0,CJ_COURSE.UNITS.findIndex(u=>u.id==='u9')).forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3));CJ.courseSave(u.id+'.t',3)}); CJ.recordPrac('card:genki',true); ['s1','s2'].forEach(u=>['l1','l2','l3'].forEach(l=>CJ.courseSave('sp:'+u+'.'+l,2))); CJ.setPref('spN',5);}")
    before = await pg.evaluate("()=>{const d=CJ.getData(); return JSON.stringify({c:d.course,s:d.srs,p:d.prac,l:d.learned})}")
    await go(pg, 'course.html#go=u9|l1', 900)
    for i in range(70):
      st = await pg.evaluate("""()=>{ const vis=s=>[...document.querySelectorAll(s)].filter(x=>x.offsetParent);
        if (document.querySelector('.co-end')) return 'end';
        const g=vis('[data-goq]'); if(g.length){g[0].click(); return 'goq';}
        const nx=vis('.fs-next'); if(nx.length){nx[0].click(); return 'next';}
        // コース の 問題 を ふつう に 進める（選ぶ：1つめ／組み合わせ：同じ 番号 どうし／並べる：ぜんぶ 押して 答え合わせ）
        const b=vis('main button[data-opt]'); if(b.length){b[0].click(); return 'opt';}
        const pr=vis('main [data-pr^="ja|"]'); if(pr.length){ pr.forEach(x=>{const i=x.dataset.pr.split('|')[1]; const a=document.querySelector('[data-pr="ja|'+i+'"]'); a&&a.click(); const c=document.querySelector('[data-pr="en|'+i+'"]'); c&&c.click();}); return 'pairs';}
        const ml=vis('main [data-ml]'); if(ml.length){ ml.map(x=>x.dataset.ml).forEach(i=>{const a=document.querySelector('[data-ml="'+i+'"]'); a&&a.click(); const c=document.querySelector('[data-mr="'+i+'"]'); c&&c.click();}); return 'match';}
        const tl=vis('main [data-tile]'); if(tl.length){ let n=0; while(n++<20){const x=vis('main [data-tile]')[0]; if(!x) break; x.click();} const ck=document.querySelector('[data-check]'); ck&&ck.click(); return 'tile';}
        return null; }""")
      await pg.wait_for_timeout(250)
      if st in ('end', None): break
    end = await pg.evaluate("()=>!!document.querySelector('.co-end')")
    links = await pg.evaluate("()=>[...document.querySelectorAll('.co-p3 a')].map(a=>a.getAttribute('href'))")
    ok('u9 の レッスン を 最後 まで → 結果 画面 に 任意 リンク 3つ（関連 表現・会話・JLPT）', end and links == ['talk.html#rel', 'talk.html#cafe', 'jlpt.html'], {'end': end, 'links': links})
    await go(pg, 'talk.html#rel'); await pg.evaluate(FAKE_SPEAK); await pg.click('[data-relgo]'); await pg.wait_for_timeout(300); await play_through(pg)
    await go(pg, 'jlpt.html'); await pg.evaluate(FAKE_SPEAK); await pg.click('[data-rev]'); await pg.wait_for_timeout(300); await play_through(pg)
    after = await pg.evaluate("()=>{const d=CJ.getData(); return JSON.stringify({c:d.course,s:d.srs,p:d.prac,l:d.learned})}")
    b4 = json.loads(before); af = json.loads(after)
    u9 = {k: v for k, v in af['c'].items() if k not in b4['c']}
    ok('コース の ★・解放（u9 の レッスン の ★ が 足された だけ）、srs・prac・learned・スピーキング の 記録 は そのまま', all(af['c'][k] == v for k, v in b4['c'].items()) and all(k.startswith('u9.') for k in u9) and af['s'] == b4['s'] and af['p'] == b4['p'] and af['l'] == b4['l'], {'new': u9})
    # （s3 の 確認 は この あと。ここ まで の 比較 に s3 の ★ は 入らない）
    await go(pg, 'index.html', 900)
    hub = await pg.evaluate("()=>({jl:!!document.querySelector('a.hub-btn2[href=\"jlpt.html\"]'), tk:!!document.querySelector('a[href=\"talk.html\"]')})")
    ok('ホーム：📚 に JLPT、🗣️ に カフェ 会話 の 入口（タブ・並び は そのまま）', hub['jl'] and hub['tk'], hub)
    # スピーキング s3 の レッスン を 最後 まで（5問 の 設定）→ 結果 画面 に カフェ の 場面 へ の 任意 リンク
    await go(pg, 'speak.html#go=s3|l1', 900)
    for i in range(40):
      st = await pg.evaluate("""()=>{ const v=s=>[...document.querySelectorAll(s)].find(x=>x.offsetParent);
        if (v('[data-map]')) return 'end'; const n=v('[data-next]')||v('[data-show]')||v('[data-judge="1"]'); if(n){n.click(); return 'go';} return null; }""")
      await pg.wait_for_timeout(150)
      if st != 'go': break
    sl = await pg.evaluate("()=>[...document.querySelectorAll('.co-end a')].map(a=>a.getAttribute('href'))")
    ok('スピーキング s3 の 結果 画面 に カフェ の 場面 へ の 任意 リンク（★・地図 の ボタン は そのまま）', 'talk.html#cafe' in sl and await pg.evaluate("()=>!!document.querySelector('.co-end [data-map]')"), sl)
    ok('ページ の エラー 0', not errs, errs[:3])

    print('\n■ T-9 バックアップ 形式 8 で 新しい 記録 が 残る・容量 いっぱい でも 止まらない')
    await go(pg, 'talk.html')
    bk = await pg.evaluate("()=>JSON.stringify(CJ.buildBackup())")
    can = await pg.evaluate("()=>({c:CJ_REC.canon(CJ_REC.load()), cd:CJ_TALK.SCENES.map(s=>QK.cando(s.id))})")
    await ctx.close()
    ctx, pg, errs = await fresh(b)
    await go(pg, 'talk.html')
    r = await pg.evaluate("t=>{CJ.importBackup(t,'replace'); return {c:CJ_REC.canon(CJ_REC.load()), cd:CJ_TALK.SCENES.map(s=>QK.cando(s.id))}}", bk)
    ok('別 の 端末 に 置きかえ → cj_rec も Can-do も 同じ', r == can, {'a': can['cd'], 'b': r['cd']})
    use = await pg.evaluate("()=>{const n=(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length; return n}")
    await go(pg, 'settings.html')
    txt = await pg.evaluate("()=>document.getElementById('recUse').innerText")
    ok('設定 に 新しい 記録 の 大きさ（KB・項目・履歴）', 'KB' in txt and str(use) in txt, txt)
    await go(pg, 'jlpt.html#sec=moji')
    await pg.evaluate("()=>{localStorage.removeItem('cj_rec_notice'); const S=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='cj_rec'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)};}")
    n = await play_through(pg)
    toast = await pg.evaluate("()=>{const e=document.getElementById('toast'); return e?e.textContent:''}")
    ok('cj_rec が 保存 できない → 9問 とも 進めて、お知らせ、エラー なし', n == 9 and not errs, {'n': n, 'toast': toast[:40], 'errs': errs[:2]})
    await ctx.close()

    # ===================== v134-p3 の 再発 防止（実機 で 見つかった 不具合）=====================
    print('\n■ R-1 選択肢 の 位置：正解 が いつも 同じ 場所 に ならない（問題 を 出す たび に まぜる）')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html')
    r = await pg.evaluate("""async()=>{
      const pos={}, starSame=[], flips={}; const all=CJ_JLPT.Q;
      for (let k=0;k<12;k++){ QK.run({box:document.getElementById('jlBox'), list:all.slice(), onEnd:()=>{}});
        for (let i=0;i<all.length;i++){ const q=QK.cur, ord=QK.ord; const p=ord.indexOf(q.ans); (pos[q.id]=pos[q.id]||[]).push(p);
          if (q.type==='star' && ord.join(',')===q.order.join(',')) starSame.push(q.id);
          // 答える 前 の 並び と、答えた あと の 並び が 同じ（途中 で 変えない）
          const before=[...document.querySelectorAll('[data-qk-o]')].map(b=>b.dataset.qkO).join(',');
          if (q.audio) document.querySelector('[data-qk-script]').click();
          document.querySelector('[data-qk-o="'+q.ans+'"]').click();
          const after=[...document.querySelectorAll('[data-qk-o]')].map(b=>b.dataset.qkO).join(',');
          if (before!==after) flips[q.id]=1;
          const nx=document.querySelector('.fs-next'); nx&&nx.click(); } }
      QK.stop();
      const top=Object.values(pos).flat().filter(p=>p===0).length, n=Object.values(pos).flat().length;
      const stuck=Object.entries(pos).filter(([id,a])=>new Set(a).size<2).map(([id])=>id);
      return {top, n, stuck, starSame, flips:Object.keys(flips)}; }""")
    ok('JLPT 24問 × 12回：正解 が いちばん 上 の 割合 が 4割 より 少ない（いつも 上 では ない）', r['top'] / r['n'] < 0.4, r)
    ok('どの 問題 も 12回 の 中 で 正解 の 位置 が 2か所 以上 に 変わる', not r['stuck'], r['stuck'])
    ok('★ の 組み立て：選択肢 が 正しい 語順 の まま 並ばない', not r['starSame'], r['starSame'])
    ok('答えて いる 間 に 選択肢 の 並び が 変わらない', not r['flips'], r['flips'])
    await go(pg, 'talk.html')
    r = await pg.evaluate("""()=>{ const lists=[CJ_TALK.REL.filter(q=>q.type==='choice'), CJ_TALK.NQ, CJ_TALK.SCENES.reduce((a,s)=>a.concat(CJ_TALK.sceneSteps(s,false).filter(q=>q.type==='choice')),[])];
      const res={}; lists.forEach((L,li)=>{ const pos={}; for(let k=0;k<12;k++){ QK.run({box:document.getElementById('tkBox'), list:L.slice(), onEnd:()=>{}});
        for(let i=0;i<L.length;i++){ const q=QK.cur; (pos[q.id]=pos[q.id]||[]).push(QK.ord.indexOf(q.ans)); if(q.audio) document.querySelector('[data-qk-script]').click(); document.querySelector('[data-qk-o="'+q.ans+'"]').click(); const nx=document.querySelector('.fs-next'); nx&&nx.click(); } }
        res[li]=Object.entries(pos).filter(([id,a])=>new Set(a).size<2).map(([id])=>id); });
      // 並べる：最初 の 並び が 正しい 並び に ならない
      const tl=CJ_TALK.REL.filter(q=>q.type==='tiles'); let same=0; for(let k=0;k<20;k++){ QK.run({box:document.getElementById('tkBox'), list:tl.slice(), onEnd:()=>{}}); for(let i=0;i<tl.length;i++){ const q=QK.cur; const shown=[...document.querySelectorAll('[data-qk-tile]')].map(b=>b.dataset.qkTile).join(','); if(q.orders.some(o=>o.join(',')===shown)) same++; document.querySelector('[data-qk-tile]').click(); [...document.querySelectorAll('[data-qk-tile]:not([disabled])')].forEach(b=>b.click()); document.querySelector('[data-qk-check]').click(); const nx=document.querySelector('.fs-next'); nx&&nx.click(); } }
      QK.stop(); return {res, same}; }""")
    ok('関連表現・ニュアンス・場面 の 選ぶ 問題 も、正解 の 位置 が 変わる', not any(r['res'].values()), r['res'])
    ok('関連表現 の 並べる 問題：最初 の 並び が 正しい 語順 に ならない（60回）', r['same'] == 0, r)
    await ctx.close()

    print('\n■ R-2 並べかえ た あと も 正解 判定 と 解説 が 合う')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(SPY + FAKE_SPEAK)
    r = await pg.evaluate("""()=>{ const out=[]; for(let i=0;i<9;i++){ const q=QK.cur, wrong=QK.ord.find(o=>!(q.ok||[q.ans]).includes(o));
        const pickWrong = i%2===1; const o = pickWrong ? wrong : q.ans; const btn=document.querySelector('[data-qk-o="'+o+'"]'); btn.click();
        const okBtn=document.querySelector('[data-qk-o="'+q.ans+'"]'); const ans=document.querySelector('.qk-ans').innerText.replace('✔','').replace(/\\s/g,'');
        const optTxt=okBtn.innerText.replace(/\\s/g,'');
        const sheet=document.getElementById('fuuSheet');
        out.push({id:q.id, pickWrong, okMark:okBtn.classList.contains('correct'), wrongMark: pickWrong ? btn.classList.contains('wrong') : true, sameText: ans===optTxt, sheetOk: sheet.classList.contains(pickWrong?'oops':'ok'), rec: window.__rec[window.__rec.length-1][2]});
        document.querySelector('.fs-next').click(); } return out; }""")
    bad = [x for x in r if not (x['okMark'] and x['wrongMark'] and x['sameText'] and x['sheetOk'] and x['rec'] == ('ng' if x['pickWrong'] else 'ok'))]
    ok('正解 を 押す → ✔ と ふぅ が よろこぶ・記録 ok、ちがう もの → ✖ と 困り顔・記録 ng、✔ の 文 は 正解 の ボタン と 同じ', not bad, bad[:3])
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ R-3 聴解：選択肢 を 音声 で 出す 問題 は 番号 も 読む（画面 の 順 と 同じ）')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'jlpt.html#sec=chokai'); await pg.evaluate(FAKE_SPEAK)
    res = []
    for i in range(5):
      q = await pg.evaluate("()=>({id:QK.cur.id, opt:!!(QK.cur.audio&&QK.cur.audio.optAudio), ord:QK.ord, opts:(QK.cur.opts||[]).map(o=>QK.read(o)), lines:QK.cur.audio.lines.length})")
      await pg.evaluate("()=>{window.__spoke=[];}")
      await pg.click('[data-qk-play]'); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)
      spoke = await pg.evaluate("()=>window.__spoke")
      if q['opt']:
        tail = spoke[-2 * len(q['ord']):]
        want = []
        for p, o in enumerate(q['ord']): want += [['いち', 'に', 'さん', 'よん'][p], q['opts'][o]]
        res.append({'id': q['id'], 'ok': tail == want, 'tail': tail, 'want': want})
        labels = await pg.evaluate("()=>[...document.querySelectorAll('.qk-opt b')].map(b=>b.innerText)")
        res[-1]['ok'] = res[-1]['ok'] and labels == ['1', '2', '3']
      await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(100)
      nx = await pg.query_selector('.fs-next')
      if nx: await nx.click(); await pg.wait_for_timeout(150)
    ok('発話表現・即時応答 3問：「いち … に … さん …」の 順 に 番号 と 選択肢 を 読み、画面 の 番号 1・2・3 と 同じ', len(res) == 3 and all(x['ok'] for x in res), res)
    gaps = await pg.evaluate("()=>{ const src=String(QK.playLines); return /gap/.test(src); }")
    ok('番号 と 選択肢 の あと に 間 を あける（gap）', gaps)
    await ctx.close()

    print('\n■ R-4 答え 漏れ：並べる 問題 の 指示 に 日本語 の 答え が ない、ヒント・音声・ふりがな で 漏れない')
    for lang in [{'lang': 'en', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'ruby', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana', 'langPicked': True}]:
      ctx, pg, errs = await fresh(b, dict(lang, langInitV=1))
      await go(pg, 'talk.html#rel')
      r = await pg.evaluate("""()=>{ const tl=CJ_TALK.REL.filter(q=>q.type==='tiles'); const bad=[];
        QK.run({box:document.getElementById('tkBox'), list:tl.slice(), onEnd:()=>{}});
        for (let i=0;i<tl.length;i++){ const q=QK.cur, c=document.querySelector('.qk-card');
          const pr=(c.querySelector('.qk-prompt')||{innerText:''}).innerText.replace(/[\\s「」。、]/g,'');
          const ans=q.orders[0].map(k=>q.pieces[k]); const kana=ans.map(x=>QK.read(x)).join('').replace(/\\s/g,''), kanji=ans.map(x=>CJ.plain(x)).join('').replace(/\\s/g,'');
          if (pr.includes(kana) || pr.includes(kanji)) bad.push(q.id+':prompt');
          if (c.querySelector('[data-say], [data-qk-hint], .romaji, .wt')) bad.push(q.id+':extra');
          const built=c.querySelector('[data-qk-built]').innerText.trim(); if (built) bad.push(q.id+':built');
          c.querySelector('[data-qk-tile]').click(); [...c.querySelectorAll('[data-qk-tile]:not([disabled])')].forEach(b=>b.click()); c.querySelector('[data-qk-check]').click(); const nx=document.querySelector('.fs-next'); nx&&nx.click(); }
        QK.stop(); return bad; }""")
      ok(json.dumps(lang)[8:22] + '：並べる 問題 の 指示・ヒント・音声・ローマ字・タップ に 答え が 出ない', not r and not errs, r + errs[:2])
      await ctx.close()

    print('\n■ R-5 正解・自己評価 の 演出（ふぅ）と 記録 の 区別')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'talk.html#scene=cd%3Acafe-pay'); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    await pg.click('[data-qk-play]'); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000); await pg.wait_for_timeout(50)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150)
    s1 = await pg.evaluate("()=>document.getElementById('fuuSheet').className")
    await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150)
    await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    await pg.click('[data-qk-self="think"]'); await pg.wait_for_timeout(150)
    s3 = await pg.evaluate("()=>{const w=document.getElementById('fuuSheet'); return w?w.className:''}")
    await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    await pg.click('[data-qk-self="not"]'); await pg.wait_for_timeout(150)
    s4 = await pg.evaluate("()=>{const w=document.getElementById('fuuSheet'); return w?w.className:''}")
    rec = await pg.evaluate("()=>window.__rec")
    ok('場面：正解 → ふぅ が よろこぶ シート（ok）', 'ok' in s1.split(), s1)
    ok('自己評価「考えて 言えた」→ ふぅ が よろこぶ（ok）、「まだ 言えない」→ 困り顔（oops）', 'ok' in s3.split() and 'oops' in s4.split(), [s3, s4])
    ok('記録：客観 は ok/ng、自己評価 は think/not（まざらない）', [r[2] for r in rec] == ['ok', 'ok', 'think', 'not'], rec)
    await pg.click('.fs-next'); await pg.wait_for_timeout(200)
    end = await pg.evaluate("()=>document.querySelector('.co-end').innerText")
    # v134-p9：表 の 中 は「正解 2 ／ 2もん」（全角 の ／）
    ok('結果：客観 の 正解 2/2 と、自己評価 2問 を 分けて 出す', ('2 ／ 2' in end or '2 / 2' in end) and '🗣️' in end, end[:100])
    await go(pg, 'talk.html#rel'); await pg.evaluate(FAKE_SPEAK); await pg.click('[data-relgo]'); await pg.wait_for_timeout(200)
    kinds = set()
    for i in range(8):
      typ = await pg.evaluate("()=>QK.cur.type")
      if typ == 'say': await pg.click('[data-qk-self="quick"]')
      elif typ == 'tiles': await pg.evaluate("()=>{QK.cur.orders[0].forEach(k=>document.querySelector('[data-qk-tile=\"'+k+'\"]').click()); document.querySelector('[data-qk-check]').click();}")
      else: await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans"))
      await pg.wait_for_timeout(150)
      cls = await pg.evaluate("()=>{const w=document.getElementById('fuuSheet'); return w?w.className:''}")
      if 'ok' in cls.split() or 'combo' in cls.split(): kinds.add(typ)
      await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    ok('関連表現：選ぶ・並べる・言う（自己評価）の どれ でも 正解 の とき ふぅ の 演出 が 出る', kinds == {'choice', 'tiles', 'say'}, sorted(kinds))
    await pg.click('[data-qk-back]'); await pg.wait_for_timeout(200)
    await pg.click('[data-nugo]'); await pg.wait_for_timeout(200)
    q = await pg.evaluate("()=>({g:QK.cur.grades, ord:QK.ord})")
    okk = [i for i, g in enumerate(q['g']) if g == 'ok']
    if okk:
      await pg.click('[data-qk-o="%d"]' % okk[0]); await pg.wait_for_timeout(150)
      cls = await pg.evaluate("()=>document.getElementById('fuuSheet').className")
      rows = await pg.evaluate("()=>document.querySelectorAll('.qk-nu-row').length")
      ok('ニュアンス：○（これ も 自然）を 選んでも 正解（ふぅ が よろこぶ）、ぜんぶ の 言い方 の ちがい を 出す', 'ok' in cls.split() and rows == len(q['g']), [cls, rows])
    await ctx.close()

    print('\n■ R-6 戻る 操作（端末 の 戻る・画面 の ← もどる）。記録 は 二重 に ならない')
    ctx, pg, errs = await fresh(b)
    pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))   # 途中 で やめる 確認 は「やめる」（v134-p4）
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(900); await pg.goto(BASE + 'talk.html'); await pg.wait_for_timeout(700)
    await pg.click('[data-sc="cd:cafe-order"]'); await pg.wait_for_timeout(300)
    await pg.click('[data-go]'); await pg.wait_for_timeout(300); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-qk-script]'); await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150)
    await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150)
    ev1 = await pg.evaluate("()=>(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length")
    await pg.go_back(); await pg.wait_for_timeout(500)
    v1 = await pg.evaluate("()=>({path:location.pathname, hash:location.hash, scene:!!document.querySelector('[data-go]'), sheet:!!document.getElementById('fuuSheet'), run:QK.running()})")
    ok('練習 中 に 端末 の 戻る → 場面 の 画面（ホーム に 行かない、シート も 消える）', v1['path'].endswith('talk.html') and v1['scene'] and not v1['sheet'] and not v1['run'], v1)
    await pg.go_forward(); await pg.wait_for_timeout(500)
    v2 = await pg.evaluate("()=>({hash:location.hash, card:!!document.querySelector('.qk-card'), ev:(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length})")
    ok('進む で 練習 に もどらない（終わった 練習 は 再開 しない）、記録 は 増えない', not v2['card'] and v2['ev'] == ev1, v2)
    await pg.go_back(); await pg.wait_for_timeout(400)
    await pg.go_back(); await pg.wait_for_timeout(400)
    v3 = await pg.evaluate("()=>({path:location.pathname, list:document.querySelectorAll('[data-sc]').length})")
    ok('もう一度 戻る → 場面 の 一覧（talk.html の 中）', v3['path'].endswith('talk.html') and v3['list'] == 6, v3)
    await pg.go_back(); await pg.wait_for_timeout(900)
    v4 = await pg.evaluate("()=>location.pathname")
    ok('さらに 戻る → 前 の ページ（ホーム）', v4.endswith('index.html') or v4.endswith('/'), v4)
    await go(pg, 'talk.html#scene=cd%3Acafe-pay'); await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    await pg.click('#hdBack'); await pg.wait_for_timeout(400)
    ok('ヘッダー の ←（練習）→ 場面 の 画面', await pg.evaluate("()=>!!document.querySelector('[data-go]')"))
    await pg.click('#hdBack'); await pg.wait_for_timeout(400)
    ok('ヘッダー の ←（場面）→ 一覧', await pg.evaluate("()=>document.querySelectorAll('[data-sc]').length===6"))
    await pg.click('[data-tab=rel]'); await pg.wait_for_timeout(200); await pg.click('[data-relgo]'); await pg.wait_for_timeout(300)
    await pg.go_back(); await pg.wait_for_timeout(400)
    ok('関連表現 の 練習 中 に 戻る → 関連表現 の タブ', await pg.evaluate("()=>!!document.querySelector('[data-relgo]')"))
    await go(pg, 'jlpt.html'); await pg.evaluate(SPY + FAKE_SPEAK)
    await pg.click('[data-sec=moji]'); await pg.wait_for_timeout(300)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150)
    await pg.go_back(); await pg.wait_for_timeout(400)
    j1 = await pg.evaluate("()=>({path:location.pathname, list:!!document.querySelector('[data-sec]'), rec:window.__rec.length})")
    await pg.go_forward(); await pg.wait_for_timeout(400)
    j2 = await pg.evaluate("()=>({card:!!document.querySelector('.qk-card'), rec:window.__rec.length})")
    ok('JLPT：練習 中 に 戻る → JLPT の 一覧、進む でも 再開 しない、記録 は 1回 だけ', j1['path'].endswith('jlpt.html') and j1['list'] and not j2['card'] and j1['rec'] == 1 and j2['rec'] == 1, [j1, j2])
    await go(pg, 'jlpt.html#sec=bunpo'); await pg.wait_for_timeout(300)
    await pg.go_back(); await pg.wait_for_timeout(400)
    ok('JLPT：#sec=… から 始めて 戻る → JLPT の 一覧', await pg.evaluate("()=>location.pathname.endsWith('jlpt.html') && !!document.querySelector('[data-sec]')"))
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    # ===================== v134-p4 =====================
    print('\n■ H-1 ヘッダー：ホーム は 今 の まま、ほか の ページ は ← ページ名 🌐 🏠（4テーマ × 3表示）')
    SUBS = ['course', 'speak', 'practice', 'cards', 'switch', 'pattern', 'read', 'listen', 'words', 'kanji', 'mywords', 'grammar', 'endings', 'guide', 'basics', 'manners', 'holidays', 'events', 'map', 'strong', 'settings', 'stats', 'news', 'help', 'ask', 'record', 'quiz', 'start', 'jlpt', 'talk']
    for lang in [{'lang': 'en', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kana', 'jaLevel': 'kana', 'langPicked': True}, {'lang': 'ja', 'jaStyle': 'kanji', 'jaLevel': 'ruby', 'langPicked': True}]:
      for th in ['pink', 'matcha', 'sky', 'night']:
        ctx, pg, errs = await fresh(b, dict(lang, theme=th, themePicked=True, langInitV=1))
        bad = []
        for u in SUBS + ['quiz.html?mode=particles']:
          await go(pg, u if '.html' in u else u + '.html', 350)
          r = await pg.evaluate("""()=>{ const h=document.querySelector('header'); const t=document.getElementById('hdTitle');
            return {back:!!document.getElementById('hdBack'), home:!!document.getElementById('hdHome'), lang:!!document.getElementById('langBtn'), title:(t&&t.innerText||'').trim(), menu:!!document.getElementById('menuBtn'), streak:!!document.getElementById('streakBadge'), h:h.getBoundingClientRect().height, wide:document.documentElement.scrollWidth<=innerWidth+1}; }""")
          if not (r['back'] and r['home'] and r['lang'] and len(r['title']) >= 2 and not r['menu'] and not r['streak'] and r['h'] <= 60 and r['wide']): bad.append([u, r])
        await go(pg, 'index.html', 500)
        hm = await pg.evaluate("()=>({menu:!!document.getElementById('menuBtn'), streak:!!document.getElementById('streakBadge'), lang:!!document.getElementById('langBtn'), prev:document.querySelector('header').innerText.includes('PREVIEW'), back:!!document.getElementById('hdBack')})")
        ok(json.dumps(lang)[8:22] + ' ' + th + '：31ページ の ヘッダー（← 名前 🌐 🏠、☰・🔥 なし、高さ 60px 以下）、ホーム は ☰・🔥・PREVIEW の まま、エラー 0', not bad and hm['menu'] and hm['streak'] and hm['lang'] and hm['prev'] and not hm['back'] and not errs, bad[:2] + [hm] + errs[:2])
        await ctx.close()

    print('\n■ H-2 ヘッダー の ← と 🏠')
    ctx, pg, errs = await fresh(b)
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(700); await pg.goto(BASE + 'settings.html'); await pg.wait_for_timeout(700)
    await pg.click('#hdBack'); await pg.wait_for_timeout(800)
    ok('ホーム → 設定 → ← → ホーム（前 の ページ）', await pg.evaluate("()=>location.pathname.endsWith('index.html')"))
    ctx2 = await b.new_context(viewport={'width': 390, 'height': 844}); pg2 = await ctx2.new_page()
    await pg2.goto(BASE + 'words.html'); await pg2.wait_for_timeout(3500); await pg2.click('#hdBack'); await pg2.wait_for_timeout(900)
    ok('じか に 開いた ページ（前 の ページ なし）の ← → ホーム', await pg2.evaluate("()=>location.pathname.endsWith('index.html')"))
    await pg2.goto(BASE + 'kanji.html'); await pg2.wait_for_timeout(800); await pg2.click('#hdHome'); await pg2.wait_for_timeout(900)
    ok('🏠 → ホーム', await pg2.evaluate("()=>location.pathname.endsWith('index.html')"))
    await ctx2.close()

    print('\n■ H-3 学習中：ヘッダー に 進み、途中 で やめる 確認（← ・🏠・端末 の 戻る）')
    dlg = []
    async def on_dlg(d):
      dlg.append(d.message); await (d.accept() if ACCEPT[0] else d.dismiss())
    ACCEPT = [False]
    pg.on('dialog', lambda d: asyncio.ensure_future(on_dlg(d)))
    await go(pg, 'talk.html#scene=cd%3Acafe-pay'); await pg.evaluate(FAKE_SPEAK)
    t0 = await pg.evaluate("()=>document.getElementById('hdTitle').innerText")
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    p1 = await pg.evaluate("()=>({prog:!document.getElementById('hdProg').hidden, txt:document.querySelector('#hdProg .hd-count').innerText, title:document.getElementById('hdTitle').hidden})")
    ok('練習 中 は ヘッダー の まん中 が「1 / 4」', p1['prog'] and p1['txt'] == '1 / 4' and p1['title'], p1)
    await pg.click('#hdBack'); await pg.wait_for_timeout(300)
    ok('まだ 答えて いない → 確認 なし で 場面 へ', not dlg and await pg.evaluate("()=>!!document.querySelector('[data-go]')"), dlg)
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    await pg.click('[data-qk-script]'); await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150); await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    ACCEPT[0] = False; await pg.click('#hdBack'); await pg.wait_for_timeout(300)
    st = await pg.evaluate("()=>({card:!!document.querySelector('.qk-card'), txt:document.querySelector('#hdProg .hd-count').innerText})")
    ok('1問 答えた あと ← → 確認（「1問 は 記録 されて います」）、「やめない」なら 練習 の まま', len(dlg) == 1 and ('1' in dlg[0]) and st['card'] and st['txt'] == '2 / 4', [dlg, st])
    await pg.go_back(); await pg.wait_for_timeout(400)
    st = await pg.evaluate("()=>({card:!!document.querySelector('.qk-card'), hash:location.hash})")
    ok('端末 の 戻る → 確認、「やめない」なら 練習 の まま', len(dlg) == 2 and st['card'] and st['hash'] == '#run', [dlg, st])
    ACCEPT[0] = True; await pg.go_back(); await pg.wait_for_timeout(500)
    st = await pg.evaluate("()=>({scene:!!document.querySelector('[data-go]'), prog:!document.getElementById('hdProg').hidden, title:document.getElementById('hdTitle').innerText, ev:(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length})")
    ok('「やめる」→ 場面 に もどり、ヘッダー は ページ名 に もどる', len(dlg) == 3 and st['scene'] and not st['prog'] and st['title'] == t0, [dlg, st])
    await pg.click('[data-go]'); await pg.wait_for_timeout(300)
    await pg.click('[data-qk-script]'); await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150); await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    ACCEPT[0] = False; await pg.click('#hdHome'); await pg.wait_for_timeout(500)
    ok('🏠 も 確認、「やめない」なら ページ に のこる', len(dlg) == 4 and await pg.evaluate("()=>location.pathname.endsWith('talk.html') && !!document.querySelector('.qk-card')"), dlg)
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(FAKE_SPEAK)
    await pg.click('[data-qk-o="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(150); await pg.click('.fs-next'); await pg.wait_for_timeout(150)
    ACCEPT[0] = True; await pg.click('#hdBack'); await pg.wait_for_timeout(500)
    ok('JLPT：← → 確認 → 「やめる」で JLPT の 一覧', len(dlg) == 5 and await pg.evaluate("()=>!!document.querySelector('[data-sec]')"), dlg)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ C-1 会話 を 最後 まで → 端末 の 戻る・進む／画面 の もどる（6場面 すべて）。終わった 練習 を 出さない、記録 は 増えない')
    ctx, pg, errs = await fresh(b)
    bad = []
    for sc in ['order', 'here-2', 'pref-2', 'pay', 'again', 'friend-3']:
      for way in ['device', 'button']:
        await go(pg, 'talk.html'); await pg.click('[data-sc="cd:cafe-' + sc + '"]'); await pg.wait_for_timeout(250)
        await pg.click('[data-go]'); await pg.wait_for_timeout(250); await pg.evaluate(FAKE_SPEAK)
        await play_through(pg)
        ev0 = await pg.evaluate("()=>(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length")
        end = await pg.evaluate("()=>!!document.querySelector('.co-end')")
        if way == 'device': await pg.go_back()
        else: await pg.click('[data-qk-back]')
        await pg.wait_for_timeout(400)
        a = await pg.evaluate("()=>({scene:!!document.querySelector('[data-go]'), card:!!document.querySelector('.qk-card,.co-end')})")
        await pg.go_forward(); await pg.wait_for_timeout(400)
        f = await pg.evaluate("()=>({card:!!document.querySelector('.qk-card,.co-end')})")
        await pg.go_back(); await pg.wait_for_timeout(400)
        await pg.go_back(); await pg.wait_for_timeout(400)
        l = await pg.evaluate("()=>({list:document.querySelectorAll('[data-sc]').length, card:!!document.querySelector('.qk-card,.co-end'), ev:(JSON.parse(localStorage.getItem('cj_rec'))||{ev:[]}).ev.length})")
        if not (end and a['scene'] and not a['card'] and not f['card'] and l['list'] == 6 and not l['card'] and l['ev'] == ev0): bad.append([sc, way, end, a, f, l, ev0])
    ok('6場面 × 2通り：結果 → 戻る で 場面、進む で 練習 に もどらない、もう一度 戻る で 一覧、記録 は 増えない', not bad, bad[:3])
    await go(pg, 'talk.html#scene=cd%3Acafe-here-2'); await pg.click('[data-go]'); await pg.wait_for_timeout(250); await pg.evaluate(FAKE_SPEAK)
    await play_through(pg)
    await pg.goto(BASE + 'settings.html'); await pg.wait_for_timeout(700); await pg.go_back(); await pg.wait_for_timeout(1200)
    r = await pg.evaluate("()=>({hash:location.hash, card:!!document.querySelector('.qk-card,.co-end'), scene:!!document.querySelector('[data-go]')||document.querySelectorAll('[data-sc]').length>0})")
    ok('結果 の 画面 から ほか の ページ へ → 戻る：読みこみ 直し でも 練習・結果 を 出さない', not r['card'] and r['scene'], r)
    r = await pg.evaluate("""()=>{ history.replaceState({v:'run', from:{v:'scene', id:'cd:cafe-here-2', d:1}, d:2}, '', '#run'); window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true}));
      return {card:!!document.querySelector('.qk-card,.co-end'), hash:location.hash}; }""")
    ok('キャッシュ から の 復元（pageshow persisted）でも 終わった 練習 を 出さない', not r['card'] and r['hash'] != '#run', r)
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()

    print('\n■ S-1 結果 の 数 と 実際 の 答え が 合う（客観・自己評価・聴解 の 記録 対象外・再挑戦・途中 で やめる）')
    ctx, pg, errs = await fresh(b)
    pg.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
    async def answer(pg, plan):
      for how in plan:
        if how in ('play', 'script'):
          if how == 'play': await pg.click('[data-qk-play]'); await pg.wait_for_function("()=>!QK.isPlaying()", timeout=20000)
          else: await pg.click('[data-qk-script]')
          continue
        if how in ('ok', 'ng'): await pg.evaluate("w=>{ const q=QK.cur, okS=q.ok||[q.ans]; const o = w==='ok' ? q.ans : QK.ord.find(x=>!okS.includes(x)); document.querySelector('[data-qk-o=\"'+o+'\"]').click(); }", how)
        else: await pg.click('[data-qk-self="' + how + '"]')
        await pg.wait_for_timeout(120); await pg.evaluate("()=>{const n=document.querySelector('.fs-next'); n&&n.click()}"); await pg.wait_for_timeout(150)
    sumOf = "()=>{ const e=document.querySelector('.co-end'); return e ? JSON.parse(e.dataset.qkSum) : null; }"
    await go(pg, 'talk.html#scene=cd%3Acafe-pay'); await pg.click('[data-go]'); await pg.wait_for_timeout(250); await pg.evaluate(SPY + FAKE_SPEAK)
    await answer(pg, ['play', 'ok', 'ng', 'quick', 'not'])
    sm = await pg.evaluate(sumOf); rec = await pg.evaluate("()=>window.__rec.length")
    txt = await pg.evaluate("()=>document.querySelector('.co-end').innerText")
    ok('場面 4問（聞く○・答える×・言う「言えた」・別条件「まだ」）→ 4問 中 客観 1/2、自己評価 2（言えた 1・まだ 1）、記録 4', sm == {'all': 4, 'n': 2, 'ok': 1, 'self': 2, 'selfGood': 1, 'notRec': 0, 'retry': False} and rec == 4 and ('1 ／ 2' in txt or '1 / 2' in txt) and '4' in txt, [sm, rec, txt[:160]])
    await pg.click('[data-qk-retry]'); await pg.wait_for_timeout(250)
    await answer(pg, ['ok'])
    sm = await pg.evaluate(sumOf); txt = await pg.evaluate("()=>document.querySelector('.co-end').innerText")
    ok('再挑戦（まちがえた 1問）→ 再挑戦 1/1、1回目 の 1/2 も 別 に 出す', sm['retry'] and sm['n'] == 1 and sm['ok'] == 1 and '1 / 2' in txt and '1 / 1' in txt, [sm, txt[:200]])
    await go(pg, 'talk.html#scene=cd%3Acafe-again'); await pg.click('[data-go]'); await pg.wait_for_timeout(250); await pg.evaluate(SPY + FAKE_SPEAK)
    await answer(pg, ['script', 'ok', 'ok', 'think', 'quick'])
    sm = await pg.evaluate(sumOf); rec = await pg.evaluate("()=>window.__rec.map(r=>r[1])")
    ok('台本 を 見て 答えた 聞く 問題 → 客観 2/2 の うち 聴解 の 記録 対象外 1、記録 は 3（c:know なし）', sm['n'] == 2 and sm['ok'] == 2 and sm['notRec'] == 1 and rec == ['c:recall', 'c:speak', 'c:use'], [sm, rec])
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(SPY + FAKE_SPEAK)
    await answer(pg, ['ok', 'ng', 'ok', 'ok', 'ng', 'ok', 'ok', 'ng', 'ok'])
    sm = await pg.evaluate(sumOf)
    ok('JLPT 文字・語彙 9問（3問 まちがい）→ 6 / 9、自己評価 0', sm == {'all': 9, 'n': 9, 'ok': 6, 'self': 0, 'selfGood': 0, 'notRec': 0, 'retry': False}, sm)
    await go(pg, 'jlpt.html#sec=moji'); await pg.evaluate(SPY + FAKE_SPEAK)
    await answer(pg, ['ok', 'ok'])
    await pg.click('#hdBack'); await pg.wait_for_timeout(400)
    r = await pg.evaluate("()=>({rec:window.__rec.length, list:!!document.querySelector('[data-sec]'), end:!!document.querySelector('.co-end')})")
    ok('途中 で やめる → 記録 は 答えた 2問 だけ、結果 の 画面 は 出さない（未回答 を 正解 に しない）', r == {'rec': 2, 'list': True, 'end': False}, r)
    await ctx.close()

    print('\n■ P-1 会話 6場面 の 正解 の 位置（実際 の 画面、各 50回）')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'talk.html')
    r = await pg.evaluate("""()=>{ CJ.speak=(k,s,e)=>true; const box=document.getElementById('tkBox'); const cnt=[0,0,0,0]; let n=0, fixed=[];
      CJ_TALK.SCENES.forEach(sc=>{ const seen={};
        for(let k=0;k<50;k++){ QK.run({box, list:CJ_TALK.sceneSteps(sc,false).slice(0,2), onEnd:()=>{}});
          for(let i=0;i<2;i++){ const q=QK.cur; const btns=[...document.querySelectorAll('.qk-opt')]; const p=btns.findIndex(b=>+b.dataset.qkO===q.ans); cnt[p]++; n++; (seen[q.id]=seen[q.id]||new Set()).add(p);
            const s=document.querySelector('[data-qk-script]'); s&&s.click(); btns[0].click(); const x=document.querySelector('.fs-next'); x&&x.click(); } }
        Object.entries(seen).forEach(([id,set])=>{ if(set.size<4) fixed.push(id); }); });
      QK.stop(); return {cnt, n, fixed}; }""")
    rates = [c / r['n'] for c in r['cnt']]
    ok('600問：どの 位置 も 15〜35%（' + ', '.join('%.0f%%' % (x * 100) for x in rates) + '）、どの 問題 も 4つ の 位置 すべて に 出る', all(0.15 <= x <= 0.35 for x in rates) and not r['fixed'], r)
    await ctx.close()

    print('\n■ 設定：新しい 記録 が ない とき')
    ctx, pg, errs = await fresh(b)
    await go(pg, 'settings.html')
    txt = await pg.evaluate("()=>document.getElementById('recUse').innerText")
    ok('記録 なし → 「まだ 記録 は ありません」（エラー なし）', bool(txt) and 'KB' not in txt and not errs, txt)
    await ctx.close()
    await b.close()
  print(f'\np3.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
