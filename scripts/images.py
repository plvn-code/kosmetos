"""research/orig/<name>.png (open-source packshots, see research/picks.txt + bing.json)
→ scripts/cutout → research/cut/<name>.png → public/img/p/<name>.webp:
transparent 1200² WebP, product fitted into the same box, centred, with a soft contact shadow,
so every card reads as one set on the white card. Run: $PY -I scripts/images.py [name ...]"""
import os, sys
from PIL import Image, ImageFilter
ROOT = os.path.join(os.path.dirname(__file__), '..')
S, BW, BH = 1200, 760, 880
src = f'{ROOT}/research/cut'; out = f'{ROOT}/public/img/p'; os.makedirs(out, exist_ok=True)
names = sys.argv[1:] or sorted(f[:-4] for f in os.listdir(src) if f.endswith('.png'))
for n in names:
    im = Image.open(f'{src}/{n}.png').convert('RGBA')
    a = im.getchannel('A').point(lambda v: 0 if v < 24 else v)
    im.putalpha(a); im = im.crop(a.getbbox())
    sc = min(BW / im.width, BH / im.height)
    im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    x, y = (S - im.width) // 2, (S - im.height) // 2
    sh = Image.new('L', (S, S), 0)
    sh.paste(im.getchannel('A').point(lambda v: int(v * 0.16)), (x + 10, y + 22))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    can = Image.new('RGBA', (S, S), (40, 32, 28, 0)); can.putalpha(sh)
    can.alpha_composite(im, (x, y))
    can.save(f'{out}/{n}.webp', 'WEBP', quality=84, method=6)
print(len(names), 'images')
