---
name: organic-shapes-scrapbook
description: Design and implement playful artist scrapbook websites using hand-drawn shapes, paper cutouts, expressive typography, graphic portraits, and analog notebook layouts. Use when creating artist portfolios, personal websites, about pages, or scrapbook-inspired editorial interfaces.
---

# Organic Shapes & Graphic Scrapbook

## Purpose

Create playful, expressive web interfaces inspired by handmade artist profile pages. Combine notebook paper, irregular decorative shapes, graphic portraits, layered paper objects, and bold typography. Preserve modern usability while making the interface feel physically assembled.

## Visual reference

The reference is a portrait-oriented artist profile with:

- Warm cream graph-paper background with thin muted blue-gray grid lines.
- Large stacked cobalt-blue lettering on an irregular white paper cutout.
- Yellow offset lettering beneath blue text, producing a printed registration effect.
- A tilted cream profile card with rounded corners, blue dashed inner border, portrait, and handwritten metadata.
- A large overlapping Polaroid portrait in the lower-left section.
- Bright yellow and cobalt-blue hand-drawn stars and asterisks.
- Paperclips crossing the edges of cards.
- Subtle paper grain, distressed lettering, and soft physical-paper shadows.
- Handwritten profile details placed directly over the grid background.

## Design tokens

Use these as starting points, not fixed brand colors:

```css
:root {
  --paper: #f3eddb;
  --paper-light: #faf7eb;
  --ink: #20262a;
  --blue: #1745ac;
  --yellow: #f6c916;
  --cyan: #17a6c3;
  --grid: rgba(45, 75, 100, 0.16);
  --paper-shadow: rgba(39, 39, 28, 0.2);
  --font-display: "Lilita One", "Fredoka", sans-serif;
  --font-hand: "Kalam", "Patrick Hand", cursive;
  --space-unit: 1rem;
}
```

Keep the palette limited. The reference uses cream, cobalt, yellow, cyan, and dark ink. Avoid adding unrelated accent colors without a reason.

## 1. Organic decorative shapes

Build irregular starbursts and asterisks using original SVG paths, CSS clip paths, or hand-drawn assets. Avoid perfect, symmetrical stock stars.

- Vary arm length, width, angle, and curvature.
- Use a solid flat fill, not glossy gradients.
- Place large stars partly outside the page or card boundary.
- Use small four-arm marks near headings and between text groups.
- Keep decorative shapes behind content and disable pointer events.
- Do not use random positioning on every render. Store fixed layout coordinates or use deterministic CSS.

```css
.doodle-star {
  position: absolute;
  width: clamp(2rem, 8vw, 6rem);
  color: var(--yellow);
  pointer-events: none;
  z-index: 0;
}
```

Use SVG for irregular shapes that must remain crisp at any resolution. Do not depend on text glyphs for prominent visual shapes.

## 2. Paper-cutout typography

Use heavy, playful display fonts for hero headings. Favor compact stacked words and deliberate line breaks. Use handwritten fonts for short annotations and profile details.

```css
.cutout-heading {
  color: var(--blue);
  font-family: var(--font-display);
  font-size: clamp(3rem, 8vw, 7rem);
  line-height: 0.86;
  letter-spacing: -0.035em;
  text-shadow: 0.045em 0.07em 0 var(--yellow);
  transform: rotate(-2deg);
}
```

- Prefer subtle CSS or SVG texture masks for distressed edges.
- Do not apply aggressive clipping that makes letters unreadable.
- Use one visual offset direction consistently.
- Avoid duplicating heading text in the DOM for shadow effects.
- Keep long-form copy in a highly readable font, not a decorative display face.

## 3. Graph-paper backgrounds

```css
.graph-paper {
  background-color: var(--paper);
  background-image:
    linear-gradient(to right, var(--grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid) 1px, transparent 1px);
  background-size: 24px 24px;
}
```

Layer a subtle paper-grain asset over the background if available. Keep the grain and grid behind the content. Do not use a full-screen texture that reduces text contrast or obscures focus indicators.

## 4. Layered scrapbook cards

Cards should resemble physical paper objects rather than modern glass panels.

- Use warm off-white surfaces.
- Apply small rotations, typically between -4deg and 4deg.
- Add soft, directional shadows to suggest paper lifted from the page.
- Use dashed inner borders for profile or identity cards.
- Create irregular paper cutouts with SVG masks or clip paths.
- Let portraits overlap card boundaries where intentional.

```css
.paper-card {
  position: relative;
  background: var(--paper-light);
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: 4px 7px 0 var(--paper-shadow);
  transform: rotate(2deg);
}

.paper-card__inner {
  border: 2px dashed var(--blue);
  border-radius: 12px;
  padding: 1rem;
}
```

Do not put every section inside a rotated card. Use flat grid-paper sections to balance the composition.

## 5. Polaroid portrait frames

```css
.polaroid {
  margin: 0;
  background: var(--paper-light);
  padding: 0.75rem 0.75rem 2.5rem;
  box-shadow: 3px 5px 0 var(--paper-shadow);
  transform: rotate(-6deg);
}

.polaroid img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}
```

Add handwritten captions in the lower border. Allow the frame to overlap nearby cards on large screens, but keep all content within the viewport.

## 6. Graphic portrait treatment

The reference uses flat cyan skin tones, deep blue or near-black hair, yellow backgrounds, and halftone shading.

When original portrait assets are available:

- Prefer a limited-color duotone or posterized treatment.
- Use halftone dots for selected shadows, not the entire image.
- Keep faces recognizable and avoid over-processing.
- Provide meaningful alt text for portraits.
- Preserve the original photo separately from the processed asset.

A simple CSS duotone approximation:

```css
.duotone {
  background: var(--blue);
  overflow: hidden;
}
.duotone img {
  display: block;
  width: 100%;
  filter: grayscale(1) contrast(1.15);
  mix-blend-mode: luminosity;
}
```

For accurate cyan/yellow separations, use an authored SVG, canvas-based image processing, or preprocessed artwork. Do not claim that a basic CSS filter reproduces full halftone illustration.

## 7. Paperclips and physical accessories

Use original SVG paperclip illustrations, transparent PNGs, or CSS shapes. Place them across the top or side edges of cards.

- Paperclips should be decorative, not mistaken for functional buttons.
- Use subtle metallic shading only when it fits the illustration.
- Set aria-hidden="true" and pointer-events: none.
- Avoid covering interactive controls or text.

## 8. Layout and composition

### Desktop

- Use a two-column editorial layout with deliberate overlaps.
- Place the stacked heading and large portrait in one column.
- Place the identity card and profile details in the other.
- Keep decorative elements around the outer edges.
- Use a centered max-width container, typically 1100–1280px.
- Give overlapping items explicit stacking order.

### Mobile

- Convert to a single-column layout.
- Preserve visual hierarchy: heading, identity card, portrait, profile details.
- Reduce rotation and overlap.
- Prevent horizontal overflow and clipped text.
- Keep decorative elements small and away from screen edges.

Do not flatten every element into identical rectangular cards.

```css
.scrapbook-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  max-width: 72rem;
  margin-inline: auto;
  padding: clamp(1rem, 4vw, 3rem);
  position: relative;
}

@media (max-width: 720px) {
  .scrapbook-layout {
    grid-template-columns: 1fr;
  }
  .polaroid {
    transform: rotate(-2deg);
  }
  .paper-card {
    transform: rotate(1deg);
  }
  .cutout-heading {
    font-size: clamp(3rem, 12vw, 5rem);
  }
}
```

## 9. Accessibility and interaction

- Maintain WCAG AA contrast for normal text (4.5:1).
- Use semantic headings, lists, links, and buttons.
- Keep interactive targets at least 44×44 CSS pixels.
- Provide visible keyboard focus with a solid contrasting outline.
- Decorative layers must not intercept clicks or touch.
- Never rely on color, handwritten style, or rotation alone to convey meaning.
- Respect prefers-reduced-motion.
- If adding motion, use subtle hover lifts or small rotations; no continuous shaking.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 10. Asset strategy

Create original SVG decorations and reusable CSS components rather than copying a reference image as a website background.

Suggested component structure:

```text
src/
  components/
    ScrapbookLayout
    GraphPaper
    PaperCutoutHeading
    OrganicStarburst
    PaperCard
    PolaroidFrame
    Paperclip
    GraphicPortrait
  assets/
    textures/
    decorations/
```

If a required illustration is unavailable, use an original SVG placeholder or a licensed asset. Do not hotlink Pinterest assets or copy identifiable artwork without permission.

## 11. Relationship to other design skills

- Use cozy-vintage-anime-web-design for warm illustration direction and nostalgic atmosphere.
- Use vintage-frames-stamps for postage borders, badges, tickets, and sticker collage.
- Use this skill for bold blue/yellow shapes, graph paper, cutout typography, Polaroids, and artist-profile compositions.
- When combining all three, retain a coherent palette. Avoid mixing the dark forest-green anime palette and bright cobalt palette in equal proportions. Choose one as the primary page identity and use the other selectively.

## Implementation workflow

1. Inspect the existing site and identify content hierarchy and interactions.
2. Define the palette, typography, and paper tokens.
3. Build the semantic page structure before adding decoration.
4. Add grid-paper background and major paper layers.
5. Create original SVG shapes and portrait treatments.
6. Add typography offsets, paperclips, and selective overlap.
7. Test desktop and mobile layouts.
8. Check keyboard navigation, contrast, reduced motion, and overflow.

## Quality checklist

- Shapes look hand-drawn rather than mechanically symmetrical.
- Paper layers and rotations are intentional.
- Blue/yellow offset typography remains legible.
- Grid and grain do not compete with text.
- Portraits have meaningful alt text.
- Decorative SVGs are hidden from assistive technology.
- No content is clipped on mobile.
- Existing website functionality remains intact.
- Assets are original or appropriately licensed.
