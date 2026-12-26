# 🖼️ v134-p6 の テスト：コース の 絵（表示・読めない とき の 絵文字・はみ出し・4つ の 色・小さい 画面・オフライン・かな で えらぶ 絵）
#   python3 -m http.server 8766 を 動かして から  python3 tests/p6.test.py
import json, sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8766/'
OK = NG = 0
def t(name, cond, more=''):
    global OK, NG
    if cond: OK += 1; print('  OK', name)
    else: NG += 1; print('  NG', name, more)
SETUP = """()=>{const c={};CJ_COURSE.UNITS.forEach(u=>{u.lessons.forEach(l=>c[u.id+'.'+l.id]={s:2,d:'2026-12-20'});c[u.id+'.test']={s:2,d:'2026-12-20'};});
 const d=JSON.parse(localStorage.getItem('cj_data')||'{}');d.v=6;d.course=c;localStorage.setItem('cj_data',JSON.stringify(d));
 const p=JSON.parse(localStorage.getItem('cj_prefs')||'{}');Object.assign(p,{lang:'en',langInitV:1,langPicked:true});localStorage.setItem('cj_prefs',JSON.stringify(p));}"""
KIND = """()=>document.querySelector('.co-pairs')?'pairs':document.querySelector('.co-match')?'match':document.querySelector('.co-tiles')?'tiles':document.querySelector('.co-bigpic')?'en2ja':document.querySelector('.co-opt .co-pic.big')?'listen':document.querySelector('.co-opt .co-pic')?'ja2en':'?'"""
STEP = """k=>{const q=s=>document.querySelector(s);if(k==='pairs'||k==='match'){for(let i=0;i<6;i++){(k==='pairs'?['[data-pr="en|'+i+'"]','[data-pr="ja|'+i+'"]']:['[data-ml="'+i+'"]','[data-mr="'+i+'"]']).forEach(s=>{const b=q(s);b&&!b.disabled&&b.click();});}}
 else if(k==='tiles'){q('[data-tile]').click();q('[data-check]').click();}else q('[data-opt]').click();}"""
NEXT = """()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/next|continue|see|finish/i.test(b.textContent)).pop();b&&b.click();}"""
IMG = "()=>[...document.querySelectorAll('.co-img')].map(i=>[i.getAttribute('src'),i.complete&&i.naturalWidth>0])"
def open_lesson(cx, go, block=False):
    pg = cx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    if block: pg.route('**/pics/*', lambda r: r.abort())
    pg.goto(B + 'course.html'); pg.wait_for_timeout(500); pg.evaluate(SETUP)
    pg.goto(B + 'course.html?x=1#go=' + go); pg.wait_for_timeout(900)
    return pg, errs
with sync_playwright() as p:
    b = p.chromium.launch()
    print('■ 1. 6つ の 出題 で 絵 が 出る（390×844）')
    seen, bad, over, allerr = set(), [], [], []
    for go in ['u4|l1', 'u10|l2', 'u22|l1', 'u34|l2', 'u36|l3']:
        cx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg, errs = open_lesson(cx, go)
        for n in range(11):
            k = pg.evaluate(KIND)
            if k == '?': break
            pg.wait_for_timeout(250); im = pg.evaluate(IMG)
            if im: seen.add(k)
            bad += [i[0] for i in im if not i[1]]
            if pg.evaluate('document.documentElement.scrollWidth') > 390: over.append(go + ':' + k)
            pg.evaluate(STEP, k); pg.wait_for_timeout(350); pg.evaluate(NEXT); pg.wait_for_timeout(350)
        allerr += errs; cx.close()
    t('6つ の 出題 ぜんぶ で 画像 が 出る', seen >= {'ja2en', 'listen', 'pairs', 'en2ja', 'tiles', 'match'}, str(seen))
    t('読めない 画像 が ない', not bad, str(bad[:5])); t('横 に はみ出さない', not over, str(over)); t('エラー なし', not allerr, str(allerr[:3]))
    print('■ 2. 画像 が 読めない とき は 絵文字')
    cx = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg, errs = open_lesson(cx, 'u7|l1', True)
    left, emo = 0, 0
    for n in range(4):
        k = pg.evaluate(KIND)
        if k == '?': break
        pg.wait_for_timeout(300); left += pg.evaluate("()=>document.querySelectorAll('.co-img').length")
        emo += pg.evaluate("()=>[...document.querySelectorAll('.co-pic,.co-bigpic')].filter(e=>e.textContent.trim()).length")
        pg.evaluate(STEP, k); pg.wait_for_timeout(350); pg.evaluate(NEXT); pg.wait_for_timeout(350)
    t('こわれた 画像 が 残らず、絵文字 が 出る', left == 0 and emo > 0, '%d %d' % (left, emo)); t('エラー なし', not errs, str(errs[:3])); cx.close()
    print('■ 3. 小さい 画面（320×568）と 4つ の 色')
    for th in ['matcha', 'night', 'pink', 'sky']:
        cx = b.new_context(viewport={'width': 320, 'height': 568}, service_workers='block'); pg, errs = open_lesson(cx, 'u35|l1')
        pg.evaluate("t=>{const p=JSON.parse(localStorage.getItem('cj_prefs'));p.theme=t;p.themePicked=true;localStorage.setItem('cj_prefs',JSON.stringify(p));}", th)
        pg.goto(B + 'course.html?y=1#go=u35|l1'); pg.wait_for_timeout(700); o = [] if pg.evaluate("t=>document.body.classList.contains('theme-'+t)", th) else ['色 が 変わって いない']
        for n in range(5):
            k = pg.evaluate(KIND)
            if k == '?': break
            if pg.evaluate('document.documentElement.scrollWidth') > 320: o.append(k)
            pg.evaluate(STEP, k); pg.wait_for_timeout(300); pg.evaluate(NEXT); pg.wait_for_timeout(300)
        t(th + '：はみ出し・エラー なし', not o and not errs, str(o) + str(errs[:2])); cx.close()
    print('■ 4. 一度 見た 絵 は オフライン でも 出る')
    cx = b.new_context(viewport={'width': 390, 'height': 844}); pg = cx.new_page(); pg.goto(B + 'course.html'); pg.wait_for_timeout(4500)
    r = pg.evaluate("async()=>{const r=await fetch('pics/cat.webp');await r.blob();await new Promise(z=>setTimeout(z,300));return r.ok}")
    cx.set_offline(True)
    r2 = pg.evaluate("async()=>{try{const r=await fetch('pics/cat.webp');return r.ok&&(await r.blob()).size>0}catch(e){return false}}")
    t('見た 絵 は 保存 から 出る', r and r2, '%s %s' % (r, r2))
    r3 = pg.evaluate("async()=>!!(await caches.match(new URL('pics-data.js',location.href).href))")
    t('pics-data.js は 先 に 保存', r3); cx.close()
    print('■ 5. 記録 の 形 は 変わらない')
    cx = b.new_context(service_workers='block'); pg = cx.new_page(); pg.goto(B + 'course.html'); pg.wait_for_timeout(500)
    t('cj_ の キー が 増えて いない', pg.evaluate("()=>Object.keys(localStorage).filter(k=>/pic/i.test(k)).length") == 0)
    t('げんかん と いりぐち は ちがう 絵', pg.evaluate("()=>CJ_PICS_JA['げんかん|entrance']==='entrance_h'&&CJ_PICS['entrance']==='entrance'")); cx.close()
    b.close()
print('\n%d OK / %d NG' % (OK, NG)); sys.exit(1 if NG else 0)
