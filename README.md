# New England: Newport to Boston

Our May 2026 trip itinerary from Newport, Rhode Island to Boston, Massachusetts — 6 days and 5 nights, with a day trip to Salem. Every stop is mapped, linked to its official website plus Apple Maps and Google Maps, and paired with practical tips.

**Live site:** <https://matthewstraub.github.io/newport-boston-itinerary/>

## Local preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/>.

## Re-rendering the share card

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --no-first-run --user-data-dir="$(mktemp -d)" --window-size=1200,630 \
  --virtual-time-budget=8000 --screenshot="$PWD/og-image.png" "file://$PWD/tools/og-card.html"
```
