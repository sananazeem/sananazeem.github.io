# Portfolio site

Static GitHub Pages site for Muhammad Sanan Azeem.

## Pages

- `index.html` — brief profile, dated news, and four featured engineering case studies.
- `projects/index.html` — all eight documented projects and the separate D2C-L2A proposal-status page.
- `projects/<slug>/index.html` — crawlable static project case studies.
- `archive/index.html` — searchable visual archive; only this route loads the full project gallery data.
- `academic.css` and `academic.js` — shared responsive academic/engineering presentation and theme/navigation behavior.
- `data.js` — existing curated project records used by the archive renderer only.
- `media-config.js` — empty YouTube-nocookie / Cloudflare R2 configuration point for a future click-to-load video facade.

## GitHub Pages / Jekyll

The root `.nojekyll` file is present and must stay at the published site root. It prevents GitHub Pages from applying Jekyll processing to this static asset tree. Before publishing, verify that `https://sananazeem.github.io/.nojekyll` is reachable after deployment.

## Owner-supplied assets still needed

- CV PDF: the requested `D:\Mechanical Engineering\Certificates\SananCV.pdf` was not present when checked. Several differently named CV PDFs exist in that directory, so none was selected or published. `academic.js` keeps `CV_PDF_URL` empty pending confirmation of the intended file.
- PDF slide deck. `PDF_SLIDE_DECK_URL` remains empty until supplied.
- Project-specific 1200×630 JPG/PNG social preview images. Current page metadata points to existing project WebP images (under 1 MB) at their actual dimensions; no image was upscaled or mislabeled as a 1200×630 JPG/PNG.
- D2C-L2A project visuals and a public paper/report URL. Its project page accurately describes the existing material as preliminary proposal/design development, not as a completed build.
- A one-line, fact-checked summary of the Sept 2026 hybrid CAD role. That timeline item is omitted from the concise public homepage until supplied.

## Media notes

The site retains the existing MP4s and posters. No video has been transcoded in this change; `ffmpeg`/`ffprobe` are unavailable in the workspace, so codec, pixel format, and fast-start metadata still need an audit. The `rise-lab-tumbling-robot.mp4` asset is 10,721,957 bytes (>10 MB decimal) and should be offloaded to a verified external video host or re-encoded when a media tool is available. Other existing MP4 assets are below 10 MB each. Use H.264, `yuv420p`, and `+faststart` for future self-hosted encodes, and load any external YouTube/R2 player only after a click.

No existing raster or video asset was changed or re-encoded, so before/after sizes are identical: raster images (including profile) 7,490,755 bytes; video posters 290,872 bytes; nine MP4 clips 43,188,215 bytes; these combined groups total 50,969,842 bytes. The five homepage/profile image files are 191,760 B (portrait), 74,354 B (AUV), 85,168 B (TVC), 62,046 B (AeroQuest), and 34,488 B (nozzle). No AVIF files, responsive thumbnails, lossless contour encodes, or 1200×630 JPG/PNG social cards were generated in this environment. Existing media can be converted after an image/video toolchain is available, comparing these recorded byte sizes before and after.
