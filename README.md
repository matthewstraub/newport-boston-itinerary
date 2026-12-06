# New England: Newport to Boston

Our May 2026 trip itinerary from Newport, Rhode Island to Boston, Massachusetts — 6 days and 5 nights, with a day trip to Salem. Every stop is mapped, linked to its official website plus Apple Maps and Google Maps, and paired with practical tips.

**Live site:** <https://matthewstraub.github.io/newport-boston-itinerary/>

## Editing

All the content lives in [`js/data.js`](js/data.js): days, places, notes and tips. Each place needs `name`, `cat` (category), `town`, `lat` and `lng`; everything else is optional. The comment at the top of the file lists every field.

## Previewing locally

```bash
python3 -m http.server 8767 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8767/>.

## Publishing

The site is served by GitHub Pages from the root of the `main` branch. Push to `main` and Pages redeploys within a minute or two.

## Re-rendering the share card

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --no-first-run --user-data-dir="$(mktemp -d)" --window-size=1200,630 \
  --virtual-time-budget=8000 --screenshot="$PWD/og-image.png" "file://$PWD/tools/og-card.html"
```

## Credits

- Map: [MapLibre GL JS](https://maplibre.org) with the free [OpenFreeMap](https://openfreemap.org) "Liberty" style (colors nudged toward Apple Maps in `js/app.js`), © [OpenMapTiles](https://www.openmaptiles.org/), data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Icons: [Lucide](https://lucide.dev) (ISC license)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter)
