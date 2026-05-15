# Pittsburgh Planning Atlas — Story Map Prototype

This package is an ESRI-style, scrolling story map prototype for the Pittsburgh planning corpus.

## Open locally

Double-click `index.html` for a quick preview.

For the full interactive data layer, run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Structure

- `index.html` — single-page story map application
- `assets/style.css` — visual design, responsive layout, scrollytelling behavior
- `assets/script.js` — scroll observer, active hero switching, concept bars, correlations, phrase cloud
- `assets/images/` — story map hero images
- `data/storymap_narratives.json` — narrative/content layer for the app
- `data/concept_counts.json` — concept frequency output
- `data/concept_correlations.json` — concept co-occurrence output
- `data/phrase_counts_narrative_top150.json` — recurring phrase output
- `docs/` and `analysis/` — supporting process and analysis files

## Narrative structure

1. The Patchwork Plan
2. Neighborhoods as Planning Engines
3. Equity + Climate + Land Use
4. Mobility + Public Realm
5. Culture, Heritage, and Memory
6. PGH2050 Readiness

## Design note

The app uses a sticky visual panel and scroll-triggered narrative cards so it behaves like a story map rather than a slide deck. The LLM data appears as an analytical layer after the narrative sequence.


Revision notes:
- Executive summary headline updated to use “a single document.”
- Cover eyebrow and extra prototype/footer language removed.
- Cover inset image removed.
- Narrative sticky visuals now use raw hero images from the photo dump rather than the generated slide composites.


Image clarity revision:
- All hero/sticky visuals now use enhanced 16:9 versions of the raw photo-dump images.
- Images were upscaled, fit to wide story-map framing, and lightly sharpened/contrasted for clarity.
- No narrative text is baked into the images; the text remains in the side narrative carousel.

## Final image refactor

This version replaces the prior blurry raw photo assets with rebuilt 16:9 story-map hero images.

- `hero-patchwork.jpeg`
- `hero-neighborhoods.jpeg`
- `hero-mobility.jpeg`
- `hero-landuse.jpeg`
- `hero-heritage.jpeg`
- `hero-pgh2050.jpeg`

The images are textless, 1920 × 1080, and intended to sit in the sticky visual panel while the narrative remains in the side carousel/card.
