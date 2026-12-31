---
name: vintage-frames-stamps
description: Create retro scrapbook-style website components using postage frames, illustrated stamps, ticket labels, stickers, paper grain, and layered editorial compositions. Use when designing portfolio, about, contact, or landing pages with a vintage ephemera aesthetic.
---

# Vintage Frames and Stamps

## Design direction

Build on the existing cozy vintage anime skill. This reference adds playful printed ephemera: scalloped postage edges, cutout portraits, circular stamps, colorful stickers, tickets, and layered collage. The visual should feel assembled by hand, not generated from identical cards.

## Palette

Use warm paper `#F2EEE3`, golden yellow `#E8B83F`, leaf green `#47875C`, muted blue `#397CA1`, orange `#D9853F` and ink `#24211C`. Use the existing forest-green and cream palette when integrating with the rest of the site. Keep colors flat and limited; avoid glossy gradients.

## Frames

- Use scalloped postage edges for featured images or profile cards. Prefer SVG paths or CSS masks for clean responsive rendering.
- Use double ink outlines for tickets and labels, with clipped corners or small notches.
- Apply slight rotations (-5deg to 5deg) only to decorative items; preserve readable text alignment.
- Give frames generous inner padding and visible paper texture. Do not put every section in a frame.
- Avoid clipping focus outlines, text or interactive content when using masks.

## Stamps and badges

- Circular stamps may contain curved text, a central icon and tiny stars. Use SVG textPath where appropriate, or keep text horizontal for accessibility.
- Treat decorative stamp artwork as aria-hidden; provide accessible labels for functional links.
- Use irregular rounded sticker silhouettes with dark outlines, limited colors and small offset shadows only when they resemble paper layers.
- Design stamps as independent reusable components for contact links, social links, project tags and dates.
- Keep badges large enough to read and click; do not encode essential information only in decorative lettering.

## Collage layout

- Layer a cutout portrait or illustration over one or two paper panels. Add a small number of stickers around the edges.
- Establish one dominant subject, one supporting panel and a few accent elements. Avoid uniformly scattering stickers.
- Use absolute positioning only inside a bounded decorative collage container. Keep the main page layout in normal document flow.
- On small screens, simplify or hide secondary decorative layers; never overlap primary text or controls.
- Use four-point sparkles, sunbursts and hand-drawn arrows as occasional accents. Keep them out of the reading path.

## Typography

- Use a bold retro display serif or slab serif for short headings, with dark ink and optional offset outline treatment.
- Pair it with a readable typewriter or monospaced font for short labels and metadata. Use a legible body font for paragraphs.
- Keep all essential text selectable and accessible; do not bake it into images.

## Implementation

- Prefer CSS variables for palette, outline width, rotations and spacing.
- Use inline SVG for scallops, stars, arrows and curved stamp text; use CSS clip-path for simple ticket corners.
- Use transparent PNG/WebP or SVG for portrait cutouts and illustrations. Optimize assets and include meaningful alt text where needed.
- Add subtle grain through a lightweight SVG noise overlay with pointer-events:none. Keep texture contrast low.
- Respect prefers-reduced-motion. If animated, use small hover rotations or gentle movement only; avoid continuous motion.
- Verify keyboard focus, contrast, touch targets, zoom, and responsive layouts.

## Avoid

Generic glassmorphism, heavy gradients, neon palettes, perfectly uniform card grids, excessive stickers, unreadable curved text, and decorative overlays covering content. Do not reproduce the reference's identity or branding; use original assets.

## Workflow

1. Identify the primary content and hierarchy.
2. Select one hero collage and a restrained set of reusable frames and stamps.
3. Implement normal-flow responsive structure first.
4. Add decorative layers, then test narrow screens and keyboard navigation.
5. Confirm that the page still feels like printed ephemera without sacrificing usability.
