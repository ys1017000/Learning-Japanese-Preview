# 🔎 調査（テスト では ない）：アプリ 全体 の「選ぶ 問題」で、正解 が 上 から 何番目 に 出る か を 数える（v134-p3、item 11）
# 使い方：python3 -m http.server 8766 を 動かして から  python3 tests/survey-options.py
# やりかた：ページ を 開いて、見えて いる 選択肢 の いちばん 上 を 押し、.correct が ついた 位置 を 記録 → 次 へ。これ を くりかえす
import asyncio, json, sys
from playwright.async_api import async_playwright
BASE = 'http://localhost:8766/'
TARGETS = [('quiz.html?mode=' + m, None) for m in ['who', 'lvmean', 'fill', 'nuance', 'endings', 'particles', 'sounds', 'kanji', 'onkun', 'words']] + [
  ('course.html#go=u1|l1', None), ('course.html#go=u1|l2', None), ('course.html#go=u1|t', None), ('course.html#go=u29|l1', 'all'),
  ('practice.html', None), ('start.html', None), ('switch.html', None), ('map.html', None),
  ('jlpt.html#sec=moji', None), ('jlpt.html#sec=bunpo', None), ('talk.html#rel', 'rel'), ('talk.html#rel', 'nu')]
STEP = """()=>{ const vis=s=>[...document.querySelectorAll(s)].filter(x=>x.offsetParent && !x.closest('header,.drawer'));
  const opts=vis('button.option-btn').filter(b=>!b.disabled && !b.classList.contains('done') && !b.classList.contains('correct') && !b.classList.contains('wrong') && !b.closest('.qk-list,.qk-self,#fuuSheet'));
  if (opts.length>=2){ opts[0].click();
    return new Promise(r=>setTimeout(()=>{ const c=vis('.option-btn.correct')[0]; if(!c) return r({pos:-1}); const sib=[...c.parentElement.querySelectorAll('.option-btn')]; r({pos:sib.indexOf(c), n:sib.length}); },150)); }
  const nx=vis('.fs-next, [data-act="next"], [data-next]').filter(b=>!b.disabled);
  if (nx.length){ nx[0].click(); return {next:1}; }
  const g=vis('[data-goq]'); if(g.length){g[0].click(); return {next:1};}
  return null; }"""
async def main():
  out = {}
  async with async_playwright() as p:
    b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': 390, 'height': 844}); pg = await ctx.new_page()
    await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{ const d=CJ.getData(); CJ_COURSE && 0; }")
    for url, mode in TARGETS:
      await pg.goto('about:blank'); await pg.goto(BASE + url.split('#')[0] if 'course' in url else BASE + url); await pg.wait_for_timeout(900)
      if 'course' in url:
        await pg.evaluate("()=>{CJ_COURSE.UNITS.forEach(u=>{u.lessons.forEach(l=>{ if(!CJ.courseRec()[u.id+'.'+l.id]) CJ.courseSave(u.id+'.'+l.id,1)}); if(!CJ.courseRec()[u.id+'.t']) CJ.courseSave(u.id+'.t',1)})}")
      pos = []; rounds = 0
      for rep in range(6):
        if 'course' in url or rep > 0:
          await pg.goto('about:blank'); await pg.goto(BASE + url); await pg.wait_for_timeout(900)
        if mode == 'rel': await pg.click('[data-relgo]'); await pg.wait_for_timeout(300)
        if mode == 'nu': await pg.click('[data-nugo]'); await pg.wait_for_timeout(300)
        if url.startswith('jlpt') or mode: await pg.evaluate("()=>{CJ.speak=(k,s,e)=>{setTimeout(()=>e&&e(),5);return true;}}")
        for i in range(40):
          try: r = await pg.evaluate(STEP)
          except Exception as e: r = None
          await pg.wait_for_timeout(120)
          if not r: break
          if 'pos' in r and r['pos'] >= 0: pos.append([r['pos'], r['n']])
        rounds += 1
      n = len(pos); top = sum(1 for x in pos if x[0] == 0)
      out[url + (('#' + mode) if mode else '')] = {'samples': n, 'top': top, 'rate_top': round(top / n, 2) if n else None, 'expect': round(sum(1 / x[1] for x in pos) / n, 2) if n else None}
      print(url, mode or '', out[list(out)[-1]], flush=True)
    await b.close()
  json.dump(out, open('/tmp/p3/survey.json', 'w'), ensure_ascii=False, indent=1)
asyncio.run(main())
