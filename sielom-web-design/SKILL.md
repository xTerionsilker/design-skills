---
name: sielom-web-design
description: "Use when building or reviewing a responsive interface in the SIELOM.WEB homepage style, with handwritten headings, ink outlines, hard shadows and paired actions."
---

# SIELOM.WEB

[Homepage](https://sielom-web.ru/) · [Design report](references/sielom-web-ru-design-language.md) · [Token preview](references/sielom-web-ru-preview.html) · [Offline workshop demo](references/demo.html)

## Rebuild the homepage

1. Read [entry and first viewport](references/sielom-web-ru-design-language.md#entry-and-first-viewport) before setting type. Fit a sticky double-contour capsule above a white graph-paper slide. Hide the semantic h1 visually. Draw the announcement with separate corners, ink burst, oversized compressed title, edge arrows and progress. See [.poster and move](references/demo.html#home).
2. Decide whether visitors need a shortcut. If so, pair the short handwritten question with equal opposite actions and a dim backdrop. Implement both routes and restore focus on dismissal. Follow [motion and input](references/sielom-web-ru-design-language.md#motion-and-input) and the native dialog in the [workshop example](references/demo.html#question).
3. Use the [scroll map](references/sielom-web-ru-design-language.md#scroll-map) for a moving team strip, outlined two-column mission, empty portfolio and three-column footer. Set the normal rhythm with a 32 px baseline and leave the drawings room to cross it. See [the double track](references/demo.html#teachers) and [the outlined spread](references/demo.html#about).
4. At phone widths collapse the capsule to a logo and burger, shrink the poster proportionally and leave two portraits visible. Keep names legible. Switch the spread and footer to one column. Copy expand, mark, move and the reduced-motion rule from the [offline demo](references/demo.html). Preserve manual controls and one accessible set of portraits.
5. Check [comparison and limits](references/sielom-web-ru-design-language.md#comparison-and-limits) before substituting fonts or artwork. Adapt event lettering and faces to the brief. Retain the ink ground, paper reversal, irregular underline and hard duplicate outlines.

## Do

- Use the measured body stack `"Montserrat", "Segoe UI", system-ui, sans-serif` at 16px/400. Use `"Caveat", "Segoe UI", cursive` for expressive display text. The measured h1 is 56px/700 with 67.2px line height. The demo uses local fonts and falls back to Segoe UI or the browser defaults. Letter widths and wrapping vary offline.
- Pair #111111 ink with #ffffff paper, reversing them for a filled action. Use #444444 for secondary copy. White on the #2c68f0 accent measures 4.83:1 in the semantic palette. The automated text contrast score covers three observations with two distinct pairs listed, both 18.88:1.
- Use the 1200 px column, 32 px rules and the measured 40/48 or 28/33.6 section titles. Reserve white for the poster, portrait discs and reversed actions.
- Follow the two measured 16px/600 button variants. Use 12px vertical and 24px horizontal padding, a 2px ink border and 12px corners. Keep the secondary action white. Reserve circles for avatars and 999px ends for switches or pills.
- Outline dark cards with white ink and a crisp 4 px offset. Use violet for small strokes and a visible focus ring.

## Don't

- Don't use Caveat for long instructions or crop the heading to a fixed height.
- Don't put blue body text on ink. Keep small copy on paper and check new color combinations independently.
- Don't compress section gaps to button padding or apply pill corners to every panel.
- Don't use blurred shadows for the outlined actions or rely on color alone to indicate selection.

## Implementation

- **Web** — [CSS variables](references/sielom-web-ru-variables.css), [reset](references/sielom-web-ru-reset.css), [gradients](references/sielom-web-ru-gradients.css), [Open Props](references/sielom-web-ru-open-props.css). Source variables keep their names. Use `--radius-md6` and `--radius-lg12` for the measured 6px and 12px sizes.
- **Tailwind and shadcn/ui** — [v3 config](references/sielom-web-ru-tailwind.config.js), [v4 theme](references/sielom-web-ru-tailwind-v4.css), [shadcn theme](references/sielom-web-ru-shadcn-theme.css).
- **React and TypeScript** — [theme](references/sielom-web-ru-theme.js), [types](references/sielom-web-ru-tokens.d.ts), [component anatomy](references/sielom-web-ru-anatomy.tsx).
- **Design tools and CMS** — [DTCG](references/sielom-web-ru-design-tokens.json), [Figma variables](references/sielom-web-ru-figma-variables.json), [WordPress](references/sielom-web-ru-wordpress-theme.json).
- **Motion** — [preview](references/sielom-web-ru-motion.html), [CSS](references/sielom-web-ru-motion.css), [Framer](references/sielom-web-ru-motion.framer.js), [GSAP](references/sielom-web-ru-motion.gsap.js), [Motion One](references/sielom-web-ru-motion.one.js), [Tailwind](references/sielom-web-ru-motion.tailwind.js), [Web Animations](references/sielom-web-ru-motion.waapi.js).
