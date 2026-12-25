# 🖼️ ことばの絵 を 作り直す（リポジトリ の 一番上 で）
#   python3 docs/word-pictures/build.py            ぜんぶ の 絵 と pics-data.js
#   python3 docs/word-pictures/build.py cat,dog    えらんだ 絵 だけ（対応表 は いつも 作り直す）
# 必要：Python の playwright（Chromium）と Pillow、日本語 の フォント（Noto Sans CJK JP）
# 絵 は src/a1.js〜a12.js の  a('id','かな','英語', 絵, [ほか の 英語])。道具 は src/lib.js。a12.js は 仕上げ（文字 を 外す など）
import io, json, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..')
src = '\n'.join(open(os.path.join(here, 'src', f + '.js'), encoding='utf8').read() for f in ['lib'] + ['a%d' % i for i in range(1, 13)])
JA = {'げんかん|entrance': 'entrance_h'}   # 同じ 英語 で ちがう ことば（かな|英語）
S, SC, COL = 192, 2, 8
only = set(sys.argv[1].split(',')) if len(sys.argv) > 1 else None
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': COL * S, 'height': S * 8}, device_scale_factor=SC)
    pg.set_content('<meta charset=utf8><style>body{margin:0;background:transparent}#g{display:grid;grid-template-columns:repeat(%d,%dpx)}svg.i{width:%dpx;height:%dpx;display:block}</style><svg width=0 height=0 style=position:absolute><defs id=d></defs></svg><div id=g></div>' % (COL, S, S, S))
    pg.evaluate("src=>{window.ART=new Function(src+';return [ART,DEFS]')();document.getElementById('d').innerHTML=ART[1];}", src)
    art = pg.evaluate("()=>ART[0].map(x=>({id:x.id,en:x.en,al:x.al}))")
    idx = [i for i, x in enumerate(art) if not only or x['id'] in only]
    for k in range(0, len(idx), 64):
        part = idx[k:k + 64]
        pg.evaluate("ii=>{document.getElementById('g').innerHTML=ii.map(i=>'<svg class=i viewBox=\"-4 -4 108 108\">'+ART[0][i].svg+'</svg>').join('')}", part)
        im = Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        for j, i in enumerate(part):
            x, y = (j % COL) * S * SC, (j // COL) * S * SC
            im.crop((x, y, x + S * SC, y + S * SC)).resize((S, S), Image.LANCZOS).save(os.path.join(root, 'pics', art[i]['id'] + '.webp'), quality=82, alpha_quality=85, method=4)
    b.close()
m = {}
for x in art:
    for k in [x['en']] + x['al']: m.setdefault(k, x['id'])
m['entrance'] = 'entrance'
D = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
open(os.path.join(root, 'pics-data.js'), 'w', encoding='utf8').write(
    "/* ことばの絵（pics/ の .webp、192px・透明）。英語 → ファイル名。docs/word-pictures/build.py が 作る（手 で 直さない）。\n   同じ英語で ちがう ことば は CJ_PICS_JA（かな|英語）で 先に えらぶ。絵が 読めないときは これまでの 絵文字を 出す */\n"
    "window.CJ_PICS = " + D(m).replace('","', '",\n"') + ";\nwindow.CJ_PICS_JA = " + D(JA) + ";\n")
print(len(idx), 'まい')
