# Store audit film: credits and sources

Files in this folder:

- `store-audit-web.mp4`: 21 s, 1280x720, 60 fps, H.264 and AAC
- `store-audit-loop.webp` and `store-audit-loop.gif`: silent README loop, film frames 556 to 1136 (dry run through the score)
- `store-audit-poster.png`: 1920x1080 still of the score scene

## Data

Every number on screen comes from the run data of a real test-store run in the maintainers' workspace (not shipped): one run of the store-audit skill on a lab test store ("Seller Starter Test Lab") on 2026-12-20.

- 64 checks. Before: 21 ok, 13 warn, 9 bad, 9 unknown, 12 not applicable.
- Score 63 (C) before, 67 (C) after. The score stays provisional because blockers LG1, LG2, LG3 and PY3 could not be read on a preview store.
- Images 14 to 41, Product data 75 to 84. Only IM3 and PD4 changed state (bad to ok).
- The dry run listed 15 items on 5 products. The film shows the three Cedar & Moss rows.

The score is the skill's own heuristic. It is not a Shopify metric and does not predict sales.

## What is staged

- The interface is drawn for the film. It is not a screenshot of Shopify admin or of any chat product.
- The merchant's "yes" was simulated in the lab run. No real merchant approved these writes.
- The film shows no store domain, no Shopify logo and no claim of endorsement by Shopify.

## Type

- Inter 4.1 by The Inter Project Authors, SIL Open Font License 1.1. https://github.com/rsms/inter/releases/download/v4.1/Inter-4.1.zip
- JetBrains Mono 2.304 by The JetBrains Mono Project Authors, SIL Open Font License 1.1. https://github.com/JetBrains/JetBrainsMono/releases/download/v2.304/JetBrainsMono-2.304.zip

License texts are kept next to the font files in `media-src/video-audit/fonts/`.

## Sound

Music and sound design: original, made for this film. Synthesized in numpy (detuned pad, Karplus-Strong plucks, filtered noise and sine effects). No samples or stock audio.

## Tools

skia-python 144.1, numpy, scipy, ffmpeg 8.1.2, and the cinetic-studio `stage.py` render and mix helpers.

## Rebuild

From `media-src/video-audit/`:

```
python film.py --movie work/picture.mp4
python audio.py
```

`film.py` renders the 1920x1080, 60 fps picture. `audio.py` synthesizes the effects and the bed, then muxes them into `store-audit-master.mp4` (kept in media-src, not shipped). The web, loop and poster files are encoded from that master with ffmpeg; the commands are in `media-src/video-audit/export.sh`.
