# Косметос — магазин косметики в Хмельницькому (Instagram @c.o.s.m.e.t.o.s_t.u.t)

**Talk to the user in Russian.** Site copy is Ukrainian. Port **3114**, preview in Chrome. Read `docs/STATUS.md` first.

- Client: «КОСМЕТОС 💄 косметика · догляд · аксесуари», IG ~122K. Two shops: Хмельницький, вул. Подільська 70
  (навпроти Офіс центру) and вул. Соборна 12/1, щодня 10:00–20:00; «Відправляємо КОЖНОГО ДНЯ»; phone 097 122 70 26;
  Telegram group link in profile. Payment terms / free delivery are NOT published — current copy (COD + card) is a guess
  listed in STATUS.
- Brief 2026-12-22: premium, expensive-looking, **white**, like **voenso.com** (layout: carousels with arrows, brand circles,
  editorial splits; originally Jost + Bodoni, square cards — replaced in the 2026-12-23 revision). Product photos must be
  harmonious **on white**, found in open sources; hero = background video in fashion-beauty mood.
- Revision 2026-12-23: client wants **more pink** like **gm-ua.com** and **softer, rounder fonts** → blush panels,
  pink announcement bar/badges, raspberry `--accent` buttons (pills), rounded cards (`--r`), plum-graphite text.
  Type = Nunito everywhere; Comfortaa only for the latin «Cosmetos» wordmark (its Cyrillic uses cursive д/т/и/п —
  never use it for Ukrainian text). Bodoni only for two brand-circle wordmarks.
- Built by copying ~/Desktop/zatyshok (cart, variant chooser, checkout → Telegram bot or Direct) and restyling.
  Added pickup from the two shops (`src/lib/order.ts`, API validates the shop).
- Catalogue: `src/data/products.ts` — 49 products / 6 cats; every price from an IG caption (Mar–Dec 2026).
  Variants = shades / flavours / effects (same price).
- Photos: Bing image search (`~/Desktop/_ig/bingimg_k.js` in the Playwright browser → `research/bing.json`),
  picks in `research/picks.txt`, background removed with `scripts/cutout` (macOS Vision) → `research/cut/<slug>.png`
  → `scripts/images.py` → transparent 1200² WebP with soft shadow in `public/img/p`, shown on white cards.
  Originals were deleted (low disk); to replace a photo: download a new packshot, cutout, `images.py <slug>`.
- Hero video: Pexels #8955658 (free licence), 6–28 s, `public/video/hero.mp4` (1600w) + `hero-m.mp4`
  (720×1080 portrait crop) + posters. Editorial stills `public/img/ed/` = frames of Pexels #7291754 (lips),
  #8955761 (brush), #7894090 (models). ffmpeg: `~/Desktop/nudes/research/.venv/lib/python3.9/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v7.1`.
- Orders: Telegram bot if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise order text → Instagram Direct.

## Commands
```bash
./scripts/restart.sh                     # build + restart preview on :3114
npm run lint && npx tsc --noEmit
PY=~/Desktop/nudes/research/.venv/bin/python; $PY -I scripts/images.py [slug…]
node ~/Desktop/_ig/cdpshot.mjs http://localhost:3114/ out.png 390 1     # 1440 0 for desktop
~/Desktop/_ig/ship.sh kosmetos kosmetos kosmetos-shop                   # GitHub + Vercel (Vlad)
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Image `quality` must be listed in next.config `qualities`.
