# 🌐 実際 の ページ を ブラウザ（Playwright・Chromium）で 開いて 確かめる テスト。
# 使い方：リポジトリ で  python3 -m http.server 8766  を 動かして から  python3 tests/pages.test.py
# iPhone 実機・音声 は 確かめられない（docs/STATUS.md の「実機で見てほしい点」）
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE = 'http://localhost:8766/'
PAGES = ('index course speak practice cards switch pattern read listen words kanji mywords grammar endings guide basics manners '
         'holidays events map strong settings stats news help ask record quiz start jlpt talk').split()   # v134-p2：jlpt・talk を 足した（31ページ）
OK = NG = 0
def ok(name, cond, info=None):
  global OK, NG
  if cond: OK += 1; print('  OK  ' + name)
  else: NG += 1; print('  NG  ' + name + ('  ' + json.dumps(info, ensure_ascii=False)[:400] if info is not None else ''))

async def fresh(b, prefs=None, data=None):
  ctx = await b.new_context(viewport={'width': 390, 'height': 844}); pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)   # 初回 は service worker で 1回 読み直す
  await pg.evaluate("([p,d])=>{localStorage.clear(); if(p) localStorage.setItem('cj_prefs',JSON.stringify(p)); if(d) localStorage.setItem('cj_data',JSON.stringify(d));}", [prefs, data])
  await pg.reload(); await pg.wait_for_timeout(900)
  return ctx, pg, errs

# 学習 の 進んだ 人 の データ（u1〜u8 おわり、srs・prac あり）
HEAVY = None

async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch()

    print('■ B-1 全ページ × 3つ の 状態 で エラー なし')
    for name, prefs in [('新しい人', None), ('英語の人', {'theme': 'matcha', 'romaji': True}), ('ひらがなの人', {'lang': 'ja', 'jaStyle': 'kana'})]:
      ctx, pg, errs = await fresh(b, prefs)
      for u in PAGES:
        await pg.goto(BASE + u + '.html'); await pg.wait_for_timeout(450)
      ok(name + '：%dページ で エラー 0' % len(PAGES), not errs, errs[:3])
      await ctx.close()

    print('\n■ 既存 の 記録（cj_data）と 機能 が 変わらない')
    ctx, pg, errs = await fresh(b)
    r = await pg.evaluate("""()=>{
      CJ_COURSE.UNITS.slice(0,CJ_COURSE.UNITS.findIndex(u=>u.id==='u9')).forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3)); CJ.courseSave(u.id+'.t',3)});
      CJ.recordPrac('card:genki',true); const d=CJ.getData();
      return {v:d.v, course:Object.keys(d.course).length, prac:!!d.prac['card:genki'], ver:CJ.APP_VERSION||null, bv:CJ.BACKUP_VERSION||null}}""")
    ok('★ の 記録（u9 より 前 の ユニット）と 練習 の 記録 は いつもどおり cj_data に 入る', r['course'] >= 30 and r['prac'], r)
    before = await pg.evaluate("()=>JSON.stringify(CJ.getData())")

    print('\n■ u9（N5 の 1テーマ）の レッスン を 解く → cj_rec に 記録、★ は いつもどおり')
    await pg.goto('about:blank'); await pg.goto(BASE + 'course.html#go=u9|l1'); await pg.wait_for_timeout(1200)
    for i in range(30):
      if await pg.evaluate("()=>!!document.querySelector('[data-goq]')"):
        await pg.click('[data-goq]'); await pg.wait_for_timeout(200)
      bs = [x for x in await pg.query_selector_all('main button[data-opt]') if await x.is_visible()]
      if not bs: break   # 並べる・組み合わせ の 問題 で 止める（選ぶ 問題 だけ で 十分）
      await bs[i % len(bs)].click(); await pg.wait_for_timeout(250)
      nx = await pg.query_selector('[data-next]')
      if nx and await nx.is_visible(): await nx.click(); await pg.wait_for_timeout(250)
    rec = await pg.evaluate("()=>JSON.parse(localStorage.getItem('cj_rec')||'null')")
    ok('cj_rec が できて、u9 の ことば の 記録 が ある', bool(rec) and len(rec.get('ev', [])) >= 1 and all(k.split('|')[0].startswith(('w', 'c')) for k in rec['items']), rec and {'ev': len(rec['ev']), 'items': list(rec['items'])[:4]})
    ok('記録 の 能力 は 会話（c:know・c:recall）だけ', bool(rec) and all(k.split('|')[1] in ('c:know', 'c:recall') for k in rec['items']))
    after = await pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('cj_data'));return {srs:d.srs, prac:d.prac, learned:d.learned}}")
    b4 = json.loads(before)
    ok('練習 の srs・prac・learned は 変わらない', after['srs'] == b4['srs'] and after['prac'] == b4['prac'] and after['learned'] == b4['learned'])
    ok('ページ の エラー 0', not errs, errs[:3])
    prefs = await pg.evaluate("()=>JSON.parse(localStorage.getItem('cj_prefs'))")
    dev = prefs.get('recDev')
    ok('端末 id は cj_prefs.recDev（8文字）', bool(dev) and len(dev) == 8, prefs)

    print('\n■ バックアップ 形式 8')
    bk = await pg.evaluate("()=>CJ.buildBackup()")
    ok('書き出し は version 8、rec を ふくむ、端末 id は ふくまない', bk['version'] == 8 and 'rec' in bk and dev not in json.dumps(bk.get('prefs', {})) and 'recDev' not in json.dumps(bk), {'v': bk['version'], 'keys': list(bk)})
    t = json.dumps(bk)
    r = await pg.evaluate("""t=>{const a=localStorage.getItem('cj_rec'), d=localStorage.getItem('cj_data');
      CJ.importBackup(t,'merge'); const a1=localStorage.getItem('cj_rec'), d1=localStorage.getItem('cj_data');
      CJ.importBackup(t,'merge'); const a2=localStorage.getItem('cj_rec');
      return {same:a===a1 && a1===a2, dataSame:d===d1, tx:localStorage.getItem('cj_import_tx')}}""", t)
    ok('同じ ファイル を 2回 合わせても 変わらない（べき等）', r['same'] and r['dataSame'] and r['tx'] is None, r)
    # 形式 7 の ファイル は cj_rec に さわらない（合わせる・置きかえ どちらも）
    r = await pg.evaluate("""t=>{const b=JSON.parse(t); b.version=7; delete b.rec; const a=localStorage.getItem('cj_rec');
      CJ.importBackup(JSON.stringify(b),'merge'); const m=localStorage.getItem('cj_rec');
      CJ.importBackup(JSON.stringify(b),'replace'); const rp=localStorage.getItem('cj_rec');
      const b5={app:b.app,version:5,exportedAt:'2026-10-01',data:{v:4,learned:['c9'],kanji:[],wrong:{},history:{},quiz:{correct:1,total:1},read:{},prac:{},daily:{},asks:[],pref:[]},patterns:{}};
      CJ.importBackup(JSON.stringify(b5),'merge'); const m5=localStorage.getItem('cj_rec');
      let newer='accepted'; try{const n=JSON.parse(t); n.version=9; CJ.importBackup(JSON.stringify(n),'merge');}catch(e){newer='rejected'}
      return {m:a===m, rp:a===rp, m5:a===m5, newer, learned:CJ.getData().learned.includes('c9')}}""", t)
    ok('形式 7・5 の ファイル（合わせる・置きかえ）で cj_rec は そのまま', r['m'] and r['rp'] and r['m5'] and r['learned'], r)
    ok('形式 9 以上 は 読まない', r['newer'] == 'rejected')
    # ほか の 端末 の 記録 を 合わせる・置きかえる
    r = await pg.evaluate("""t=>{const b=JSON.parse(t); const R=CJ_REC; const o=R.empty(); R.apply(o,'zzzz7777',1,'2026-12-01','w000002','c:speak','ok',0,0);
      b.rec=o; const before=R.load().ev.length;
      CJ.importBackup(JSON.stringify(b),'merge'); const m=JSON.parse(localStorage.getItem('cj_rec'));
      CJ.importBackup(JSON.stringify(b),'replace'); const rp=JSON.parse(localStorage.getItem('cj_rec'));
      return {mergeAdds:m.ev.length===before+1, replaceIs:rp.ev.length===1 && rp.ev[0][0].startsWith('zzzz7777'), dev:JSON.parse(localStorage.getItem('cj_prefs')).recDev}}""", t)
    ok('形式 8 の 合わせる：ほか の 端末 の 記録 が 足される', r['mergeAdds'], r)
    ok('形式 8 の 置きかえ：cj_rec も ファイル の 内容 に なる', r['replaceIs'], r)
    ok('読みこんでも この 端末 の id は 変わらない（複製 されない）', r['dev'] == dev, r)
    await pg.evaluate("t=>CJ.importBackup(t,'replace')", t)   # もと に もどす

    print('\n■ 読みこみ の 途中 の 失敗・強制 終了・復旧 失敗')
    keep = await pg.evaluate("()=>({d:localStorage.getItem('cj_data'),r:localStorage.getItem('cj_rec'),p:localStorage.getItem('cj_pt')})")
    # ① 目じるし を 書けない（容量 不足）→ 何も 変えない
    r = await pg.evaluate("""t=>{const S=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='cj_import_tx'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)};
      let msg=''; try{CJ.importBackup(t,'merge')}catch(e){msg=e.message} Storage.prototype.setItem=S; return msg}""", t)
    now = await pg.evaluate("()=>({d:localStorage.getItem('cj_data'),r:localStorage.getItem('cj_rec'),p:localStorage.getItem('cj_pt')})")
    ok('容量 不足 で 始められない → お知らせ、記録 は そのまま', bool(r) and now == keep, r)
    # ② 途中（cj_data を 書く ところ）で 失敗 → 元 に もどす
    r = await pg.evaluate("""t=>{const b=JSON.parse(t); b.data.learned=(b.data.learned||[]).concat(['zz1']); const S=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){ if(k==='cj_data'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)};
      let msg=''; try{CJ.importBackup(JSON.stringify(b),'merge')}catch(e){msg=e.message} Storage.prototype.setItem=S; return {msg, tx:localStorage.getItem('cj_import_tx'), rec:CJ.isRecovering()}}""", t)
    now = await pg.evaluate("()=>({d:localStorage.getItem('cj_data'),r:localStorage.getItem('cj_rec'),p:localStorage.getItem('cj_pt')})")
    ok('途中 で 失敗 → 3つ の キー が 元 の まま、目じるし も 消える', now == keep and r['tx'] is None and not r['rec'], r)
    # ③ 強制 終了（目じるし と 書きかけ が 残った）→ 次 に 開いた とき 自動 で もどす
    await pg.evaluate("""()=>{const prev={cj_data:localStorage.getItem('cj_data'),cj_rec:localStorage.getItem('cj_rec'),cj_pt:localStorage.getItem('cj_pt')};
      localStorage.setItem('cj_import_tx',JSON.stringify({ts:Date.now(),prev})); localStorage.setItem('cj_rec','{"v":1,"items":{},"ev":[],"cut":{},"agg":{}}');
      const d=JSON.parse(localStorage.getItem('cj_data')); d.learned=['broken']; localStorage.setItem('cj_data',JSON.stringify(d));}""")
    await pg.reload(); await pg.wait_for_timeout(1200)
    now = await pg.evaluate("()=>({d:localStorage.getItem('cj_data'),r:localStorage.getItem('cj_rec'),p:localStorage.getItem('cj_pt')})")
    st = await pg.evaluate("()=>({tx:localStorage.getItem('cj_import_tx'), rec:CJ.isRecovering(), toast:(()=>{const e=document.getElementById('toast');return !!e && e.classList.contains('show') && /途中|halfway|とちゅう/.test(e.textContent)})()})")
    ok('強制 終了 の あと 開く → 読みこむ 前 に 自動 で もどる（お知らせ）', now == keep and st['tx'] is None and not st['rec'] and st['toast'], st)
    # ④ 起動 の 復旧 も 失敗（cj_data が 書けない）→ 学習 を 止める 画面、保存 しない
    await pg.evaluate("""()=>{const prev={cj_data:localStorage.getItem('cj_data')}; localStorage.setItem('cj_import_tx',JSON.stringify({ts:1,prev}));}""")
    await pg.add_init_script("""(()=>{if(sessionStorage.getItem('failRestore')!=='1')return; const S=Storage.prototype.setItem; window.__S=S; Storage.prototype.setItem=function(k,v){ if(k==='cj_data'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)}; })()""")
    await pg.evaluate("()=>sessionStorage.setItem('failRestore','1')")
    await pg.reload(); await pg.wait_for_timeout(1200)
    st = await pg.evaluate("""()=>{const d0=localStorage.getItem('cj_data'), r0=localStorage.getItem('cj_rec');
      const s1=CJ.saveData?CJ.saveData(CJ.getData()):'n/a'; const r1=CJ_REC.record('w000001','c:recall','ok');
      let imp=''; try{CJ.importBackup(JSON.stringify(CJ.buildBackup()),'merge')}catch(e){imp=e.message}
      return {overlay:!!document.getElementById('cjRecovery'), rec:CJ.isRecovering(), saveBlocked:s1===false, recBlocked:!!r1.blocked,
        dataSame:localStorage.getItem('cj_data')===d0, recSame:localStorage.getItem('cj_rec')===r0, imp}}""")
    ok('復旧 に 失敗 → 学習 を 止める 画面（もう一度／ダウンロード）が 出る', st['overlay'] and st['rec'], st)
    ok('復旧 が おわる まで 記録 を 保存 しない（cj_data・cj_rec そのまま、読みこみ も ことわる）', st['saveBlocked'] and st['recBlocked'] and st['dataSame'] and st['recSame'] and bool(st['imp']), st)
    await pg.evaluate("()=>{sessionStorage.setItem('failRestore','0'); Storage.prototype.setItem=window.__S;}")   # 容量 が あいた
    await pg.click('#cjRcRetry'); await pg.wait_for_timeout(1800)
    now = await pg.evaluate("()=>({d:localStorage.getItem('cj_data'),r:localStorage.getItem('cj_rec'),p:localStorage.getItem('cj_pt'),tx:localStorage.getItem('cj_import_tx'),rec:CJ.isRecovering(),ov:!!document.getElementById('cjRecovery')})")
    ok('「もう一度」で もどせたら 画面 が 消え、ふだん どおり 使える', now['tx'] is None and not now['rec'] and not now['ov'] and now['d'] == keep['d'], {k: now[k] for k in ('tx', 'rec', 'ov')})

    print('\n■ 容量 の 上限')
    r = await pg.evaluate("""()=>{const d0=localStorage.getItem('cj_data'); localStorage.removeItem('cj_rec_notice'); const S=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){ if(k==='cj_rec'){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)};
      const x=CJ_REC.record('w000005','c:recall','ok'); Storage.prototype.setItem=S;
      return {saved:x.saved, dataSame:localStorage.getItem('cj_data')===d0, toast:(()=>{const e=document.getElementById('toast');return !!e && e.classList.contains('show') && e.textContent.length>5})()}}""")
    ok('cj_rec が 保存 できない → お知らせ、cj_data は そのまま', not r['saved'] and r['dataSame'] and r['toast'], r)
    ok('ページ の エラー 0（ここ まで）', not errs, errs[:3])
    await ctx.close()

    print('\n■ 3つ の 言語 で 新しい 文言 が 出る')
    for lang in [{'lang': 'en'}, {'lang': 'ja', 'jaStyle': 'kana'}, {'lang': 'ja', 'jaStyle': 'kanji'}]:
      ctx, pg, errs = await fresh(b, dict(lang, langPicked=True, langInitV=1))
      await pg.evaluate("()=>localStorage.setItem('cj_import_tx',JSON.stringify({ts:1,prev:{cj_data:'{}'}}))")
      await pg.add_init_script("""(()=>{const S=Storage.prototype.setItem; Storage.prototype.setItem=function(k,v){ if(k==='cj_data' && localStorage.getItem('cj_import_tx')){const e=new Error('q');e.name='QuotaExceededError';throw e;} return S.call(this,k,v)}; })()""")
      await pg.reload(); await pg.wait_for_timeout(1200)
      txt = await pg.evaluate("()=>document.getElementById('cjRecovery')?.innerText||''")
      ok(json.dumps(lang, ensure_ascii=False) + '：復旧 画面 の 文言 が ある', len(txt) > 20 and 'rc.' not in txt, txt[:80])
      await ctx.close()

    print('\n■ B-5 コース の 選択肢 に 同じ もの が 2つ 出ない（u9・u29〜u36）')
    ctx, pg, errs = await fresh(b)
    await pg.goto(BASE + 'course.html'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{CJ_COURSE.UNITS.forEach(u=>{u.lessons.forEach(l=>CJ.courseSave(u.id+'.'+l.id,3));CJ.courseSave(u.id+'.t',3)})}")
    total = dups = 0
    for u in ['u9', 'u29', 'u31', 'u33', 'u34', 'u36']:
      for l in ['l1', 'l2', 'l3', 't']:
        for rep in range(3):
          await pg.goto('about:blank'); await pg.goto(BASE + f'course.html#go={u}|{l}'); await pg.wait_for_timeout(600)
          for i in range(12):
            if await pg.evaluate("()=>!!document.querySelector('[data-goq]')"): await pg.click('[data-goq]'); await pg.wait_for_timeout(150)
            opts = await pg.evaluate("()=>[...document.querySelectorAll('main button[data-opt]')].map(b=>b.innerText.trim())")
            if not opts: break
            total += 1
            if len(set(opts)) != len(opts): dups += 1
            await pg.click('main button[data-opt]'); await pg.wait_for_timeout(120)
            nx = await pg.query_selector('[data-next]')
            if nx and await nx.is_visible(): await nx.click(); await pg.wait_for_timeout(120)
    ok(f'{total} 問 で 同じ 選択肢 0', total >= 50 and dups == 0, {'total': total, 'dups': dups})
    ok('ページ の エラー 0', not errs, errs[:3])
    await ctx.close()
    await b.close()
  print(f'\npages.test.py：{OK} OK / {NG} NG')
  sys.exit(1 if NG else 0)

asyncio.run(main())
