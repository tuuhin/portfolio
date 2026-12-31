---
name: cozy-vintage-anime-web-design
description: Design and implement cozy, nostalgic, illustration-driven websites inspired by vintage anime, retro editorial posters, warm earthy colors, hand-drawn art, and analog paper textures. Use when creating or redesigning websites, landing pages, portfolios, blogs, or UI components with this visual direction.
---

# Cozy Vintage Anime Web Design

## Design intent

Create websites that feel like a beloved vintage illustrated book or anime poster, not a glossy modern SaaS template. Preserve modern usability, accessibility, responsiveness, and maintainability underneath the nostalgic visual layer.

## Visual language

- Warm, quiet, playful, intimate, and nostalgic.
- Illustration-led rather than dashboard-led.
- Organic shapes, subtle asymmetry, and generous breathing room.
- Printed-paper grain and softly imperfect edges.
- Avoid cyberpunk, neon, glassmorphism, glossy gradients, oversized shadows, and generic corporate layouts.

## Color system

Use these as starting tokens, not mandatory colors for every project:

```css
:root {
  --color-background: #1E2D1C;
  --color-surface: #283823;
  --color-paper: #D8BD8D;
  --color-text: #F1E5C9;
  --color-muted: #B9A98A;
  --color-accent: #873E3B;
  --color-secondary: #C7A451;
  --color-outline: #4D4934;
}
```

- Forest green, cream, earthy brown, muted red, and mustard are the core palette.
- Use one dominant color, one contrasting surface, and one or two accents.
- Keep colors slightly desaturated. Avoid pure white and pure black unless contrast requires them.
- Check actual text/background contrast; normal text should generally reach WCAG AA 4.5:1, large text 3:1.
- Adapt the palette to existing branding when appropriate.

## Typography

- Headlines: expressive serif, vintage display serif, or restrained handwritten lettering.
- Body: highly readable humanist sans-serif or serif. Favor legibility over novelty.
- Metadata: optional typewriter-style monospace.
- Suggested pairings: Fraunces + Nunito Sans; DM Serif Display + Source Sans 3; Playfair Display + Lato.
- Handwritten fonts are accents only, not long paragraphs or navigation.
- Use moderate headline sizes, clear hierarchy, and comfortable line-height (about 1.5–1.7 for body).

## Layout and components

- Build editorial compositions with clear reading order and restrained asymmetry.
- Use a centered content container, responsive grid, and intentional whitespace.
- Hero sections may pair a short headline with a large illustration.
- Cards should resemble paper panels or printed illustrations, with thin outlines and subtle corner rounding.
- Buttons should feel tactile: cream or muted red fills, fine borders, minimal shadows, clear hover and focus states.
- Navigation should remain simple and readable; do not turn essential controls into decorative drawings.
- On mobile, stack sections naturally, retain touch targets of at least 44px, and avoid horizontal overflow.

## Texture and illustration

- Apply subtle grain through a lightweight local texture, SVG filter, or CSS layer. Keep text crisp.
- Decorative texture must not intercept pointer events or obscure content.
- Use hand-drawn or painterly illustrations with warm shading, organic outlines, and imperfect details.
- Illustrations should share a coherent palette and line quality across a site.
- Generate original artwork or use properly licensed assets. Do not reproduce an existing artist's exact artwork or distinctive characters.
- Use CSS for borders, simple decorative shapes, and texture; use image assets for detailed character or scene illustrations.
- Provide meaningful alt text for informative images and empty alt text for purely decorative images.

## Motion

- Prefer subtle fades, gentle vertical reveals, and small tactile hover movements.
- Avoid exaggerated bounces, parallax-heavy pages, and constant motion.
- Respect prefers-reduced-motion and remove nonessential animation when requested.

## Implementation workflow

1. Inspect the existing project, framework, components, and design tokens before editing.
2. Identify the page purpose and primary user action. Do not sacrifice them for decoration.
3. Establish palette, typography, spacing, and illustration direction before implementing components.
4. Reuse existing architecture and dependencies where possible.
5. Implement the page with responsive layouts and semantic HTML.
6. Add grain and illustrations after the underlying layout is usable.
7. Check contrast, keyboard navigation, focus states, mobile overflow, and image loading.
8. Run available build, lint, and test commands. Report anything not verified.

## Quality checklist

- Feels warm, analog, and nostalgic rather than generic.
- Colors are muted but text remains readable.
- Texture is subtle and does not reduce legibility.
- Illustrations are cohesive and appropriately licensed or original.
- Typography has a clear hierarchy.
- Layout works on mobile and desktop.
- Buttons, links, forms, and focus states remain accessible.
- No unnecessary dependencies or unrelated refactors were introduced.

## Agent behavior

- When asked to apply this skill, treat the user's reference images and existing brand as higher-priority design inputs.
- Adapt the style to the page's function rather than forcing every page into a poster composition.
- Preserve the project's existing functionality.
- Explain any important design assumptions or implementation limitations in the final response.
