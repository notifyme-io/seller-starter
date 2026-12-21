# Seller Starter hero film: credits and sources

Files in this folder:

- `seller-starter-hero-720p.mp4`: 1280x720, 60 fps, H.264 and AAC, 28 s. For the web.
- `seller-starter-hero-loop.webp` and `seller-starter-hero-loop.gif`: silent README loop, 960x540, 20 fps, 10 s (0:05 to 0:15 of the film: audit, blockers, dry run and approval).
- `seller-starter-hero-poster.png`: poster frame (the end card).

The 1920x1080 master and the full source live in `media-src/video-hero/` and are not part of this package.

## Type

- Inter 4.1 by Rasmus Andersson, SIL Open Font License 1.1. https://github.com/rsms/inter/releases/tag/v4.1
- JetBrains Mono 2.304 by JetBrains, SIL Open Font License 1.1. https://github.com/JetBrains/JetBrainsMono/releases/tag/v2.304

The license texts are kept next to the fonts in `media-src/video-hero/fonts/`. Checked December 2026.

## Sound

Original score and sound design made for this film in Python (numpy and scipy). No third-party audio, samples or loops.

## Picture

Everything on screen is drawn in code (Python, Skia). The chat, audit grid, dry run, product card and plan cards are reconstructions in the Seller Starter colors. They are not screen captures of Shopify, of any AI chat app or of a live store.

The Seller Starter mark is redrawn from `docs/media/brand/seller-starter-mark.svg`. There is no Shopify logo, and nothing here is made, endorsed or reviewed by Shopify.

## Where the content comes from

The pasted prompt comes from this repository. Every other line of copy and every number comes from the run data of a real test-store run in the maintainers' workspace (not shipped):

- The pasted prompt is the paste prompt from `seller-starter/README.md`, word for word, wrapped at 80 columns.
- The 64 check IDs, their states, the score (63, grade C, then 67) and the IM3 and PD4 changes come from the run's before and after audit data. The score is the skill's own heuristic, not a Shopify metric.
- The three top fixes (LG1, PY3, IM1) come from the run's audit report data.
- The 15 approved changes, the product "Cedar & Moss Soy Candle" and its SEO title, description and category come from the run's action log and report data.
- WELCOME10, the margin check and the 32% safe maximum come from the run's offers plan.
- The welcome subject line and the 10 hour abandoned checkout timing come from the run's lifecycle plan.
- The ad test numbers ($15 a day cap, $150 total, 10 days, one channel, pause at about $40 with no sales) come from the run's launch plan. They were simulated merchant inputs.

Limits, also stated on screen where it matters:

- The run used a lab test store. Its name and domain are not shown.
- Approvals in that run were simulated. The "yes" in the film stands for the merchant's approval.
- The discount, emails and ad test are drafts. Nothing went live, nothing was sent and no money was spent.

## Rebuild

From `media-src/video-hero/` with Python 3.13, numpy, scipy, opencv-python, skia-python, uharfbuzz and ffmpeg 8 on the path:

```
python film.py render work/picture.mp4
python audio_build.py
python audio_build.py finish work/picture.mp4 master.mp4
```

The web cut, loop and poster commands are in `media-src/video-hero/deliver.sh`.
