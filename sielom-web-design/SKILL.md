---
name: sielom-web-design
description: "Use when building or reviewing a responsive interface in the SIELOM.WEB homepage style, with handwritten headings, ink outlines, hard shadows and paired actions."
---

# SIELOM.WEB

[Homepage](https://sielom-web.ru/) · [Design report](references/sielom-web-ru-design-language.md) · [Token preview](references/sielom-web-ru-preview.html) · [Offline workshop demo](references/demo.html)

## Do

- Use the measured body stack `"Montserrat", "Segoe UI", system-ui, sans-serif` at 16px/400. Use `"Caveat", "Segoe UI", cursive` for expressive display text. The measured h1 is 56px/700 with 67.2px line height. The demo uses local fonts and falls back to Segoe UI or the browser defaults. Letter widths and wrapping vary offline.
- Pair #111111 ink with #ffffff paper, reversing them for a filled action. Use #444444 for secondary copy. White on the #2c68f0 accent measures 4.83:1 in the semantic palette. The automated text contrast score covers three observations with two distinct pairs listed, both 18.88:1.
- Work in 4px increments. Start with the site's 24px container padding and 48–72px section gap. For a workshop grid, try 24px gutters and a single column on narrow screens.
- Follow the two measured 16px/600 button variants. Use 12px vertical and 24px horizontal padding, a 2px ink border and 12px corners. Keep the secondary action white. Reserve circles for avatars and 999px ends for switches or pills.
- For the demo's paper cards, combine the measured 20px radius and hard 4px offset shadow. Give focused controls a visible blue outline.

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
