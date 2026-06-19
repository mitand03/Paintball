# SplatZone Paintball Arena — Portfolio Demo Site

A fictional paintball arena site built as a static HTML/CSS/JS portfolio piece.
No build step, no backend, no dependencies — just open `index.html` or deploy as-is.

## Structure

```
index.html        main page (all sections)
css/style.css      all styling
js/script.js       interactivity (nav, reveal animations, gallery lightbox,
                    testimonial slider, FAQ accordion, photo auto-loader)
images/            drop real photos here (see images/README.md)
favicon.svg
```

## Adding real photos

See [images/README.md](images/README.md) for the exact filenames the site expects.
Each "photo slot" tries to load its image on page load — if the file exists, it's
shown; if not, a styled placeholder is shown instead. So you can deploy now and
swap in real photos later with zero code changes.

## Deploying to Render

1. Push this folder to a GitHub repo.
2. In Render: **New +** → **Static Site**.
3. Connect the repo.
4. Build command: leave empty (or `echo "no build"`).
5. Publish directory: `.` (the repo root).
6. Deploy — Render will serve `index.html` automatically.

## Local preview

Just open `index.html` directly in a browser, or serve it locally, e.g.:

```
npx serve .
```
