---
name: movavika-design
description: "Use when building or reviewing landing pages, product cards, navigation, and buttons in the Movavika style. Includes design tokens from www.movavika.ru and exports for CSS, Tailwind, React, shadcn/ui, and Figma."
---

# Movavika

Start with the [design report](references/movavika-ru-design-language.md) extracted from the [Movavika homepage](https://www.movavika.ru/). Use the [HTML preview](references/movavika-ru-preview.html) to compare color combinations, typography, and component shapes.

## Rebuild the homepage

1. Use the [first viewport](references/movavika-ru-design-language.md#first-viewport) to place a slim white navigation row, notice and full blue panel. Give the copy 42.4% and the 16:9 silent stage 57.6%. Place a two-line extended title above the lead, three bullets, a lime primary and a white outline. See .hero, .intro, .actions and .stage in the [editor](references/demo.html#example).
2. Follow the [section map](references/movavika-ru-design-language.md#section-map). Leave a full heading-sized gap twice over, center a two-line heading, expose four pastel [product cards](references/demo.html#tools) and alternate white demonstrations on grey. Change back to white for [template choices](references/demo.html#templates), then offers, ideas, features, proof, subscription and utility links.
3. At phone widths keep a single full-width CTA between list and preview. Let a partial next card signal horizontal scrolling. Keep the desktop purchase path reachable through local editor actions. Use the demo's compact header, scroll-snap and stacked .showcase rules as starting points.
4. Implement [motion and input](references/movavika-ru-design-language.md#motion-and-input) with trackScroll, drawDemo, step and choices from [the working demo](references/demo.html). Pause offscreen loops, let manual input take over, expose hover controls on focus and touch, keep selected periods independent and respect reduced motion.
5. Check the [comparison and limits](references/movavika-ru-design-language.md#comparison-and-limits) before applying tokens. Keep the type width, clipped moving media and action hierarchy. Change campaign colors, product count and subjects to fit the new project.

## Do

- Set body copy in Aeroport and large headings in normalidad-ultraextended. End both font stacks with sans-serif. Pair each font size with its line height from the Typography table.
- Use white text on blue #0034f5 for primary actions and black text on green #75fb6d for the primary download inside a blue hero. Use #2373f2 for additional blue accents.
- Separate groups with spacing and changes in background color. Choose values from the Spacing scale to suit the density of the layout. Start with 8 px within a group and 16 px between groups.
- Use 16 or 21 px corners for cards and 60 px for pill actions. Fit the hero to its media using the larger curves documented in the report.
- Check text contrast in each button state. The WCAG score covers only the color pairs tested in the report.

## Don't

- Don't use the wide display font for long paragraphs.
- Don't place white text on #75fb6d. Keep the label dark on hover.
- Don't use heavy shadows to separate cards. The extractor detected no shadows on the homepage.

## Implementation files

Choose the export for your target platform.

- [DTCG tokens](references/movavika-ru-design-tokens.json) and [CSS custom properties](references/movavika-ru-variables.css)
- [Tailwind v3](references/movavika-ru-tailwind.config.js) and [Tailwind v4](references/movavika-ru-tailwind-v4.css)
- [React](references/movavika-ru-theme.js), [shadcn/ui](references/movavika-ru-shadcn-theme.css), and [Figma](references/movavika-ru-figma-variables.json)
- [Motion tokens](references/movavika-ru-motion-tokens.json) and [gradients](references/movavika-ru-gradients.json)
