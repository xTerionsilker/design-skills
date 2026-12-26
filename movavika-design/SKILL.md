---
name: movavika-design
description: "Use when building or reviewing landing pages, product cards, navigation, and buttons in the Movavika style. Includes design tokens from www.movavika.ru and exports for CSS, Tailwind, React, shadcn/ui, and Figma."
---

# Movavika

Start with the [design report](references/movavika-ru-design-language.md) extracted from the [Movavika homepage](https://www.movavika.ru/). Use the [HTML preview](references/movavika-ru-preview.html) to compare color combinations, typography, and component shapes.

## Do

- Set body copy in Aeroport and large headings in normalidad-ultraextended. End both font stacks with sans-serif. Pair each font size with its line height from the Typography table.
- Use white text on blue #0034f5 for primary actions and black text on green #75fb6d for secondary actions. Use #2373f2 for additional blue accents.
- Separate groups with spacing and changes in background color. Choose values from the Spacing scale to suit the density of the layout. Start with 8 px within a group and 16 px between groups.
- Use 16 or 21 px corners for large panels and a 60 px radius for pill buttons. Check the [button recipe](references/movavika-ru-prompts/recipe-button.md) for detected variants.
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
