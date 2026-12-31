---
name: halftone-editorial-print
description: Design and implement editorial websites inspired by halftone photography, duotone printing, vintage print layouts, and structured poster grids. Use for photography portfolios, project showcases, editorial landing pages, and print-inspired web design.
---

# Halftone Editorial & Print Design

## Design intent

Create a restrained, print-inspired digital experience using structured editorial grids, monochromatic halftone photographs, expressive serif headlines, fine rules, and compact metadata. Treat the supplied poster reference as visual inspiration, not a template to reproduce literally.

## Reference characteristics

- Light neutral-gray paper background.
- Oversized two-line uppercase serif headline, alternating dusty blue and dark olive.
- Compact editorial paragraph aligned beside the headline.
- Fine horizontal rules separating sections.
- Three-column gallery with alternating tall and short framed photographs.
- Blue and olive halftone photographs with dark ink tones and pale paper highlights.
- Thin dark image borders and consistent narrow gutters.
- Small serial numbers, captions, logos and barcode-like decorative marks.
- Four-column footer grid with bordered cells.
- Restrained, geometric composition with generous outer margins.

## Color tokens

```css
:root {
  --print-paper: #dededc;
  --print-ink: #171d27;
  --print-blue: #7897b7;
  --print-blue-dark: #132e56;
  --print-olive: #354b12;
  --print-olive-light: #b6c17e;
  --print-rule: #3d4036;
  --print-muted: #647c98;
}
```

These are approximate starting colors. Use one ink family per image and adjust the palette for the website's brand. Avoid glossy gradients, saturated neon accents and excessive shadows.

## 1. Halftone image treatment

Halftone printing represents tonal variation using dots of varying size. The reference also contains fine horizontal line patterns and visibly distressed ink. Preserve these as distinct effects.

### CSS prototype

```css
.halftone {
  position: relative;
  overflow: hidden;
  background: var(--print-blue);
  isolation: isolate;
}

.halftone img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.2);
  mix-blend-mode: multiply;
}

.halftone::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: radial-gradient(
    circle,
    var(--print-blue-dark) 1px,
    transparent 1.5px
  );
  background-size: 4px 4px;
  mix-blend-mode: multiply;
  opacity: 0.55;
}
```

This is a visual approximation, not true luminance-dependent halftoning. Do not claim it produces a physically accurate print screen.

### Preferred production implementation

Generate a real halftone image using Canvas, an image-processing script, or a preprocessed SVG/PNG asset.

Algorithm:

1. Load an appropriately licensed source photograph.
2. Convert pixels to luminance using linearized RGB where practical.
3. Adjust brightness, contrast and tonal curve.
4. Divide the image into fixed-size cells.
5. Sample average luminance in each cell.
6. Map darkness to dot radius.
7. Draw dots using a selected ink color on a paper-colored background.
8. Optionally add a separate line-screen layer or subtle deterministic ink distress.
9. Export at sufficient resolution for the intended display size.

Pseudocode:

```text
for each cell:
    luminance = average_luminance(cell)
    darkness = 1 - luminance
    radius = sqrt(darkness) * cell_size * 0.5
    draw_circle(cell_center, radius, ink_color)
```

The square root mapping approximately preserves perceived area coverage. Clamp the radius to the available cell geometry and test highlights and shadows visually.

### Canvas implementation considerations

- Use devicePixelRatio for crisp rendering.
- Cache processed output instead of recalculating every frame.
- Debounce resize operations.
- Avoid expensive per-pixel processing during scroll.
- Use a Web Worker if processing many high-resolution photographs.
- Respect reduced-data preferences and provide a static fallback.
- Do not require JavaScript for the underlying page content.

## 2. Duotone color direction

Create blue and olive variations using the same halftone pipeline.

- Blue: dark navy ink, muted blue midtones, pale blue-gray paper.
- Olive: deep olive ink, desaturated yellow-green midtones, warm pale paper.
- Keep portraits recognizable and preserve facial detail.
- Do not add unrelated colors inside a single halftone image unless intentional.

For simple CSS prototypes, use grayscale plus color overlays. For accurate output, map luminance through a two- or three-stop color palette during preprocessing.

## 3. Editorial image grid

Use a consistent three-column grid with staggered image heights. Do not rely on absolute positioning for the main gallery.

```css
.editorial-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  align-items: start;
}

.editorial-gallery__column {
  display: grid;
  gap: 12px;
}

.editorial-gallery figure {
  margin: 0;
  border: 2px solid var(--print-ink);
  overflow: hidden;
}

.editorial-gallery .portrait {
  aspect-ratio: 3 / 5;
}
.editorial-gallery .short {
  aspect-ratio: 3 / 4;
}

@media (max-width: 760px) {
  .editorial-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .editorial-gallery {
    grid-template-columns: 1fr;
  }
}
```

Preserve logical DOM order and keyboard navigation order. If using masonry-style columns, avoid a visual sequence that contradicts the reading order. Keep meaningful captions outside image overlays.

## 4. Editorial typography

Use a high-contrast serif or stencil-like serif for the headline. Pair it with a narrow sans-serif for captions and compact metadata.

Suggested font directions:

- Headline: Bodoni Moda, Didone-style serif, or an appropriately licensed stencil serif.
- Metadata: IBM Plex Sans Condensed, Roboto Condensed, or another compact sans-serif.
- Optional numeric labels: bold extended sans-serif.

```css
.editorial-title {
  font-family: "Bodoni Moda", Georgia, serif;
  font-size: clamp(3.5rem, 9vw, 9rem);
  line-height: 0.83;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

.editorial-title__line:first-child {
  color: var(--print-blue);
}
.editorial-title__line:last-child {
  color: var(--print-olive);
}

.editorial-caption {
  font-family: "IBM Plex Sans Condensed", sans-serif;
  font-size: 0.8rem;
  line-height: 1.35;
  text-transform: uppercase;
}
```

Do not use an entire page of tiny uppercase text. The reference is a poster; web content needs comfortable body sizing and line length.

## 5. Fine rules and borders

- Use thin horizontal rules to divide the hero, metadata, gallery and footer.
- Use 1–2px borders around photographs and footer cells.
- Keep border colors consistent.
- Avoid rounded cards, soft drop shadows and glass effects.
- Let spacing and alignment establish hierarchy.

## 6. Print metadata and micrographics

Use small serial numbers, section indices, dates and category labels as real content when meaningful.

Decorative barcode-like marks can be built with CSS:

```css
.barcode-decoration {
  width: 72px;
  height: 28px;
  background: repeating-linear-gradient(
    to right,
    var(--print-blue) 0 2px,
    transparent 2px 4px,
    var(--print-blue) 4px 5px,
    transparent 5px 8px
  );
}
```

Mark purely decorative bars as aria-hidden="true". If representing a real barcode, use an appropriate barcode generator and do not present arbitrary decorative bars as scannable data.

## 7. Structured footer

Create a bordered metadata grid for dates, project information, short statements or navigation.

```css
.print-footer-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 2px solid var(--print-rule);
}

.print-footer-grid > * {
  min-width: 0;
  padding: 1rem;
  border-inline-end: 1px solid var(--print-rule);
}

.print-footer-grid > :last-child {
  border-inline-end: 0;
}

@media (max-width: 720px) {
  .print-footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 420px) {
  .print-footer-grid {
    grid-template-columns: 1fr;
  }
}
```

Use semantic lists or sections rather than an HTML table unless the content is genuinely tabular.

## 8. Accessibility and performance

- Maintain WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text.
- Dusty blue may not provide enough contrast on gray paper; darken it for small text.
- Provide descriptive alt text for meaningful photographs.
- Hide decorative halftone overlays and barcode graphics from assistive technology.
- Do not use color alone to identify image categories.
- Preserve a readable unfiltered image or accessible alternative when image detail matters.
- Use responsive image sizes and lazy-load below-the-fold media.
- Avoid animation by default. If adding subtle transitions, respect prefers-reduced-motion.
- Test high-contrast mode and ensure focus indicators remain visible.

## 9. Relationship to the other skills

- Use cozy-vintage-anime-web-design for warm, nostalgic illustration direction.
- Use vintage-frames-stamps for decorative paper borders and stickers.
- Use organic-shapes-scrapbook for expressive cutouts and handmade compositions.
- Use this skill when the page calls for a more disciplined editorial grid, photographic halftones and restrained print typography.
- Do not force scrapbook decorations onto every editorial page. The strength of this reference is its controlled hierarchy and consistent grid.

## Implementation workflow

1. Inspect existing page structure and preserve functionality.
2. Select one or two ink families and a paper background.
3. Establish headline, metadata and gallery hierarchy.
4. Build the semantic responsive grid.
5. Prototype halftone treatment with CSS.
6. Replace approximations with preprocessed luminance-dependent assets where needed.
7. Add fine rules and selective metadata.
8. Verify contrast, reading order, performance and mobile layout.

## Quality checklist

- Halftone dots preserve photographic detail.
- Blue and olive images share consistent tonal treatment.
- Gallery gutters and borders are consistent.
- Headline typography remains readable.
- Small captions have sufficient contrast.
- Mobile layout preserves logical reading order.
- Decorative graphics do not imply false functionality.
- Processing is cached or performed ahead of time.
- Images are original or appropriately licensed.
