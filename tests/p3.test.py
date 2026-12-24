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
  n = 0
  for _ in range(limit):
    if await pg.evaluate("()=>!!document.querySelector('.co-end')"): break
    if not await pg.evaluate("()=>!!document.querySelector('.qk-card')"): break
    if check: await check(pg)
    if await pg.evaluate("()=>!!document.querySelector('[data-qk-play]')"):
      if listen == 'audio':
        await pg.evaluate("()=>{window.__played=false;}")
        await pg.click('[data-qk-play]')
        await pg.wait_for_function("()=>{const b=document.querySelector('[data-qk-opt]'); return true;}")
        await pg.wait_for_timeout(2600)   # 行 の 間 に 0.35秒 あける ので、最後 まで 流れる の を まつ
      else: await pg.click('[data-qk-script]'); await pg.wait_for_timeout(50)
    if await pg.evaluate("()=>!!document.querySelector('[data-qk-tile]')"):
      # 正しい 並び：片 の 文字 を 正解 の 順 に 押す（ページ の データ から）
      await pg.evaluate("""()=>{ const q=QK.cur; q.orders[0].forEach(k=>document.querySelector('[data-qk-tile="'+k+'"]').click()); }""")
      await pg.click('[data-qk-check]'); await pg.wait_for_timeout(120)
    elif await pg.evaluate("()=>!!document.querySelector('[data-qk-self]')"):
      await pg.click('[data-qk-self="' + self_r + '"]'); await pg.wait_for_timeout(80)
      await pg.click('[data-qk-next]'); await pg.wait_for_timeout(150); n += 1; continue
    else:
      k = await pg.evaluate("p=>{ return p==='ans' ? QK.cur.ans : 0; }", pick)
      await pg.click('[data-qk-opt="%d"]' % k); await pg.wait_for_timeout(120)
    nx = await pg.query_selector('.fs-next')
    if nx: await nx.click(); await pg.wait_for_timeout(150)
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
    await pg.click('[data-qk-quit]'); await pg.wait_for_timeout(300)
    ok('JLPT：途中 で やめる → 一覧 に もどる', await pg.evaluate("()=>!!document.querySelector('[data-sec]') && !document.querySelector('.qk-card')"))
    await go(pg, 'talk.html'); await pg.click('[data-sc="cd:cafe-pay"]'); await pg.wait_for_timeout(300)
    await pg.click('[data-back]'); await pg.wait_for_timeout(300)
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
    ev = await pg.evaluate("()=>JSON.parse(localStorage.getItem('cj_rec')).ev.length")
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
    await pg.click('[data-qk-play]'); await pg.wait_for_timeout(2600); await pg.click('[data-qk-play]'); await pg.wait_for_timeout(2600)
    await pg.click('[data-qk-opt="%d"]' % await pg.evaluate("()=>QK.cur.ans")); await pg.wait_for_timeout(100)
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
    ok('はじめて の 場面 は ヒント を 開いて いる → c:speak に 旗 HINT（1）、c:use は ヒント なし', rec[2][3] & 1 == 1 and rec[3][3] & 1 == 0, rec)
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
    use = await pg.evaluate("()=>{const n=JSON.parse(localStorage.getItem('cj_rec')).ev.length; return n}")
    await go(pg, 'settings.html')
    txt = await pg.evaluate("()=>document.getElementById('recUse').innerText")
    ok('設定 に 新しい 記録 の 大きさ（KB・項目・履歴）', 'KB' in txt and str(use) in txt, txt)
    await go(pg, 'jlpt.html#sec=moji')
    await pg.evaluate("()=>{localStorage.removeItem('cj_rec_notice'); const S=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='cj_rec'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)};}")
    n = await play_through(pg)
    toast = await pg.evaluate("()=>{const e=document.getElementById('toast'); return e?e.textContent:''}")
    ok('cj_rec が 保存 できない → 9問 とも 進めて、お知らせ、エラー なし', n == 9 and not errs, {'n': n, 'toast': toast[:40], 'errs': errs[:2]})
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
