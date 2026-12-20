# S'Archiotta – Bed & Breakfast website

Website for **S'Archiotta**, a small family-run B&B in San Nicolò, Buggerru, in south-west Sardinia.
It replaces an old WordPress site with a fast static site served by Cloudflare Workers.

🔗 **Live:** https://www.sarchiotta.com

![Homepage on desktop](docs/desktop.jpg)

<p>
  <img src="docs/gallery.jpg" alt="Photo gallery with category filters" width="68%">
  <img src="docs/mobile.jpg" alt="Homepage on mobile" width="28%">
</p>

## Highlights

- **No framework, no runtime dependencies**: hand-written HTML, CSS and vanilla JavaScript
- **Tiny build step**: a Python script (`build.py`) generates the photo gallery and the "things to do" cards from a single list
- **Responsive images**: WebP in two sizes, with explicit dimensions, lazy loading and async decoding
- **Gallery** with category filters and a lightbox
- **Booking form without a backend**: it composes the request and opens a WhatsApp chat with the host
- **Motion that respects the user**: reveal-on-scroll and a light parallax, both disabled with `prefers-reduced-motion`
- **Mobile first**: sticky phone bar on small screens, checked at 390px and 1440px
- **Edge hosting**: a Cloudflare Worker serves the static assets and 301-redirects `http://` and the bare domain to `https://www.`

## Project structure

| Path | Purpose |
|------|---------|
| `sito-v2/index.src.html` | Page template |
| `sito-v2/build.py` | Fills the gallery and the cards, writes `index.html` |
| `sito-v2/css/`, `sito-v2/js/` | Styles and interactions |
| `sito-v2/img/` | Optimized photos and their metadata (`meta.json`) |
| `sito-v2/tools/` | Playwright screenshot script and contact-sheet helper used for visual review |
| `deploy/` | Cloudflare Worker (`worker.js`) and Wrangler config |
| `DESIGN.md` | Design notes |

## Build and deploy

```bash
cd sito-v2
python3 build.py                    # regenerates index.html
python3 -m http.server 8766         # preview at http://127.0.0.1:8766

# copy the built site into deploy/public/, then:
cd ../deploy
npx wrangler login                  # first time only
npx wrangler deploy
```

The domain is registered on Hostinger, with DNS on Cloudflare.

## Credits

Photos © S'Archiotta. Code by [Nicola Degortes](https://github.com/ndegy).
