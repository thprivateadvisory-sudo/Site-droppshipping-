"""PNG des rendus 3D -> WebP en plusieurs largeurs. Usage : python outils/images.py <dossier_png>"""
import sys, json, pathlib
from PIL import Image
src, out = pathlib.Path(sys.argv[1]), pathlib.Path('assets/img'); T = {}
for f in sorted(src.glob('*.png')):
    im = Image.open(f).convert('RGB'); T[f.stem] = im.size
    for w in [x for x in (480, 800, 1200, 2000) if x < im.width] + [im.width]:
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out / f'{f.stem}-{w}.webp', quality=82, method=6)
(out / 'tailles.json').write_text(json.dumps(T)); print(T)
