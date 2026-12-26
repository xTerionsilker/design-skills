---
name: sr3da-design
description: "Use when building or reviewing a responsive dark community, event or membership page in the visual style of Среда (sr3da.ru), or applying its tokens to components."
---

# Среда

The [homepage](https://sr3da.ru/) pairs oversized, tightly set headlines with translucent navy cards and luminous mint actions. Use the [design report](references/sr3da-ru-design-language.md) for measurements and the [token preview](references/sr3da-ru-preview.html) for swatches.

## Do

- Set display text in Space Grotesk 700 with -0.04em tracking and 0.95 line height. The desktop hero uses clamp(3rem, 7vw, 6.2rem). Use Manrope at 16px for body text and 700 for actions. Provide a Cyrillic-capable sans-serif fallback.
- Use the measured body background #040b14, text #f4f7fb and supporting copy #9eb4cf. Keep #07111f available as the original --bg property. Use #4d8dff for glows and #ff7a59 sparingly for emphasis.
- Start with the detected 2px grid. The site uses an 1180px container and breakpoints at 1080px and 720px. Try 16px gaps and 32px section insets when composing new layouts.
- Give cards 24px corners, 22.4px padding, a fine cool border and a 0 24px 60px rgba(3,8,18,.42) shadow. Use the 32px radius for larger groups. The source CSS uses --radius-lg for 24px and --radius-xl for 32px. Framework scales use lg for 16px and xl for 24px.
- Use 999px pills with 12.8px by 20px padding. Pair #041018 labels with the 135deg gradient from #4cf2c5 through #88ffe3 at 60% to #d8fff7. Use #f4f7fb on 4% white with a 14% white border for secondary actions.

## Don't

- Avoid the desktop heading size on narrow screens. For long Cyrillic words try clamp(2rem, 14vw, 4rem) and allow wrapping.
- Avoid white labels on mint or blue. Check text against the rendered panel when layering glows. The extractor evaluated zero text pairs.
- Avoid rounding every component into a pill or treating the 2px base as a card gutter. Keep cards rectangular and group related controls more closely than sections.
- Avoid promoting every action with a bright gradient. Reserve it for the main action in each group.

## Composition and behavior

Use the [live page measurements](references/sr3da-ru-design-language.md#live-page-observations) with the [offline implementation](references/demo.html). Preserve the following relationships as content changes.

- Frame the page with one sticky glass navigation bar. Place a luminous sphere and two-line identity at left, five anchors in the middle and a compact mint action at right. Keep the same container edges through every section.
- Build a balanced two-column hero. In the wider left column place a short line and tracked label, a compact multiline heading with the emphasis on its final phrase, supporting copy, paired actions and three metrics. On the right use a tall inset panel with a status row, an illustrated lead card beside three stacked cards and a two-cell footer. See `.hero`, `.stage` and `.inside` in the demo.
- Alternate editorial splits and full-width grids. Follow the introduction with three numbered panels, a six-card grid, four numbered outcomes, a formats grid, a diagram and list beside three panels, a large media feature beside four previews, three quotations, a split FAQ and a wide closing action. Adapt the subject, quantities and copy to the brief.
- Keep light behind the content. Layer blue and teal washes, faint grid and grain, sparse coral highlights, luminous connected particles and thin rotating rings. Use translucent fills and hairline borders so the light carries through panels. Draw graphs and network diagrams inside dark inset screens.
- Match motion to its trigger. Use the report's timing table and the demo's `.sky`, `.orbit`, `draw`, `.enter`, `#ring` and `details` implementations. Reveal each group on entry, enlarge the cursor ring over controls, animate answer height, and keep anchor targets clear of the sticky bar.
- At 1080px stack the copy before the stage. At 720px collapse nested grids and stack the actions. Check heading wraps, card content and all anchor destinations on a phone. Keep keyboard focus visible and suppress continuous motion, smooth scroll and delayed reveals under reduced motion.


## Implementation

The [offline example](references/demo.html) applies the measurements to an original meetup schedule. Use it as a working reference for the layered background, nested dashboard, keyboard controls and responsive layouts. The filters and workshop programs are demo choices. It uses locally available fonts with Arial and generic sans-serif fallbacks.

- Web — [CSS variables](references/sr3da-ru-variables.css), [Tailwind](references/sr3da-ru-tailwind.config.js), [shadcn/ui](references/sr3da-ru-shadcn-theme.css)
- React and CSS-in-JS — [theme](references/sr3da-ru-theme.js)
- Design tools — [Figma variables](references/sr3da-ru-figma-variables.json), [DTCG tokens](references/sr3da-ru-design-tokens.json)
