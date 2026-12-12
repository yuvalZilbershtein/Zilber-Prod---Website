# Zilber Prod — Website

Yuval Zilbershtein's music production / mix & mastering portfolio site.

Plain HTML/CSS/JS, no build step.

## Editing content
- Contact info, portfolio tracks/covers, and background images: [data.js](data.js)
- Text/layout: [index.html](index.html)
- Styling: [style.css](style.css)
- Phone, WhatsApp and Instagram are also written into [index.html](index.html): in the page itself, and (phone and Instagram) in the Google data block near the top. Change them there too.
- Pictures are WebP files. A new JPG also works; it is just heavier.

## Running locally
Open `index.html` directly, or serve the folder:

```
python3 -m http.server 5173
```

## Deploying
Hosted via GitHub Pages from this repo (branch: `main`, folder: `/root`).
