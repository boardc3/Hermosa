# 448 Hermosa Place · Palm Springs

An editorial marketing site for **448 Hermosa Place** — a 1949 Spanish Colonial
Revival hacienda in Old Las Palmas, Palm Springs. Built with React +
TypeScript + Vite. Designed to feel like a privately-circulated book: slow
typography, careful negative space, deliberate material palette drawn from the
house itself.

## Sections

1. **Hero** — full-bleed autoplay video behind a slow Ken-Burns pan.
2. **Old Hollywood Heritage** — the house's provenance and restoration ethos.
3. **Curated Amenities** — three pillars (Restoration / Heirloom / Curation).
4. **The Art of Desert Living** — editorial masonry gallery with lightbox.
5. **Experience the Meticulous** — full-bleed CTA statement.
6. **The House: Heritage Reimagined** — wide hero + restoration details + Great Room.
7. **Curated Luxuries** — eight-amenity editorial grid.
8. **Neighborhood Map** *(flagship)* — interactive SVG map of Old Las Palmas with
   27 real hotspots across six filterable categories (Dining, Culture, Wellness,
   Outdoor, Shopping, Nightlife). Pins expand, pulse, draw a bearing line from
   the house, and update a live info card.
9. **The Ritual of the Stroll** — a day in four moments.
10. **Local Essentials** — curator's picks.
11. **Personal Concierge Request** — contact form.
12. **Footer**.

## Getting started

```bash
cd site
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → site/dist
```

Node 20+ recommended.

## Assets

The hero video at `site/public/video/hero.mp4` is a web-optimized H.264 encode
(1280p, CRF 28, faststart) of the HEVC master `ps-0.1.mp4`. The master is
git-ignored; see `.gitignore`. To regenerate:

```bash
ffmpeg -i ps-0.1.mp4 -vcodec libx264 -crf 28 -preset medium \
  -vf "scale=1280:-2" -an -movflags +faststart \
  -y site/public/video/hero.mp4
```

All stills under `site/public/images/` were extracted from the same master at
curated timestamps:

```bash
ffmpeg -ss $T -i ps-0.1.mp4 -frames:v 1 -vf "scale=1600:-2" -q:v 3 \
  -y site/public/images/<name>.jpg
```

## Design system

- **Type:** Cormorant Garamond (display / italic accents) + Inter (UI).
- **Palette:** ink `#1a1613`, cream `#f9f5ec`, bone, parchment, rust `#8a3a24`,
  olive, sage, brass/gold, sky-dusk — pulled from the restoration materials.
- **Treatments:** hairline rules, wide-tracked eyebrow labels, italic accents
  inside display headlines, 4% opacity SVG grain overlay, scroll-reveal on
  major sections, sticky blurred nav.

## Project structure

```
site/
├── public/
│   ├── favicon.svg
│   ├── images/         # optimized JPGs extracted from the hero video
│   └── video/hero.mp4  # web-friendly H.264 encode
└── src/
    ├── App.tsx
    ├── components/     # one folder-sibling CSS per component
    ├── data/hotspots.ts  # map hotspots (categories, coords, copy)
    ├── hooks/useReveal.ts
    └── index.css       # design tokens + global utilities
```

## License

Private editorial project. All content and photography reserved.
