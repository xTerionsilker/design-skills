# Design Language: Среда — IT-клуб для роста через окружение

> Extracted from `https://sr3da.ru/` on December 27, 2026
> 320 elements analyzed

## Live page observations

Manual follow-up to the extraction above. Measurements below come from the rendered [homepage](https://sr3da.ru/) in the in-app browser. Compare the [offline example](demo.html) at the same viewport widths. The existing exports supply the palette and scales. The layout and motion rules here supply the context for those values.

### First viewport

- **Header.** At 1366 × 900 the navigation glass measures 1180 × 79px, inset 16px from the top. It stays visible during anchor navigation. Its white overlay fades from 7% to 3% over blurred navy. Use a 40px orb with an off-center white glint, a two-line brand, muted 15.2px links and a luminous mint pill. The label "Вступить" points to the final section.
- **Hero.** At 1366px the columns measure 603 and 545px with a 32px gap. The left eyebrow starts near y=184. The title starts around y=217, spans five lines and measures 454px high. Keep the first phrase white, then apply a continuous 135° gradient through white, #91fff0 at 36%, #7caeff at 82% and #ffb08e. Let the line breaks convey emphasis. Body copy uses 17.28px/30.24px, 24px below the title. Leave 32px before actions and again before metrics. The three metrics measure about 190 × 199px each.
- **Stage.** At this width the glass shell is 545 × 941px. Place a thin divider below "Live ecosystem" and "Community sync 24/7". The lead card is 239 × 699px with a dark rounded waveform illustration, coral and blue curves, bright nodes, supporting text and three separated bullets. Three right cards are about 224px tall each, with copy aligned low. Finish with a 145px two-cell row. Use about 18px outer padding, 15px inner padding and 12–13px gaps.
- **Responsive behavior.** At 1083px the 527px copy and 477px stage still sit side by side. The illustrated column narrows to 171px beside 256px cards. At 390 × 844 the content measures 343px with 16px gutters inside the scrollbar. Only the brand remains in the compact header. The headline starts near y=165 at 54.6px, wraps to five lines and precedes stacked actions, three vertical metrics and the stage at y≈1321. Keep the 1080/720px breakpoints from the export. Protect long words with a smaller minimum when necessary.

### Section map

Desktop dimensions below are computed column widths at 1366px. Heights depend on copy and available Cyrillic fonts. Use roughly 75–80px vertical padding per section in a new layout (estimate).

| Source section | Composition and reading order | Demo |
| --- | --- | --- |
| hero | Header, asymmetric hero, dashboard, metrics | Орбита |
| about | 531px introduction beside a 623px stack of three numbered panels | О студии |
| benefits | Narrow heading, then six equal panels in three 383px columns | Практика |
| outcomes | 531/623 split, four horizontal rows with a 64px index lane | Результат |
| formats | Six entries in a three-column grid | Афиша марта uses three filterable workshops |
| values | 623px diagram and five points beside 531px of stacked commentary | Правила студии |
| media | 640px feature with inset caption, 524px gallery in two columns. Use 16px gaps and crop the small illustrations | Медиа |
| reviews | Three equal quote panels with quiet attribution below | После мастерской |
| faq | 531px explanatory column and five 623px disclosure panels | FAQ |
| cta | Single large illuminated panel, 655px copy and 437px actions | Запись в мастерскую |

### Motion and input

The durations and targets below were read from computed styles. Use the exported keyframes in [Transitions & Animations](#transitions--animations). Particle trajectories, pointer smoothing, reveal thresholds, hover distances and exact easing in the demo are approximations.

| Target | Trigger and behavior | Source timing |
| --- | --- | --- |
| Background grid and grain | Loop behind the whole page. Move grid lines by 48px and drift grain diagonally while scaling to 1.04 | 18s and 14s |
| Aurora and conic washes | On load, move blue by (64,32)px at 1.1 scale and mint by (−48,−32)px at 1.08 scale halfway through the cycle, then return. Rotate the two light fields in opposite directions | 18/22s drift, 24/19s rotation |
| Hero rings and pulses | Spin one turn in opposite directions. Mid-cycle, move the two glows up 20px and scale to 1.05, then return | 22/15s rings, 10s pulses, second pulse starts at −4s |
| Page particles | Connected blue, mint and occasional warm points drift across sections. Blur them behind glass and keep text above the canvas | Continuous, speed estimated |
| Hero copy, stage, section headings and cards | On entry fade from 0 to 1 and translate from 32px below to rest. Both hero groups have zero transition delay. The demo reveals once per load | 700ms |
| Fine pointer | Three trailing glows follow a ring that grows over links and shrinks on exit. Keep the native cursor and ignore touch input in the demo | 180ms opacity, 220ms size and color |
| Navigation and actions | Hover links to change color. Lift pills with a stronger glow and restore on leave. Glass elements adjust elevation and border. Anchor links scroll to sections, brand and return action go to the hero | 180ms links, 220ms pills, 240ms panels |
| Glass card entry | On mouse entry center a mint-to-blue radial wave on the contact point. Fade from .6 at scale .28 to .22 at 55% and scale 1, then zero at scale 1.18. Follow the pointer with a small two-axis tilt at 1100px perspective, rise 10px and scale to 1.01. Restore on leave and replay on re-entry | 620ms wave, 240ms transform |
| FAQ | First answer starts open. Activating the second closed the first. Animate answer height between zero and its content height, rotate the mint plus into a cross and reverse on close | 320ms height |
| Final actions | Primary action opens an email draft, secondary returns to the first section | Native email handler and anchor |

### Comparison and limits

At 1366px the demo measured 603/545px columns, a 454px title and a 943px stage. At 390px it measured a 343px text column, a 254px heading and a 1633px stage. Text wraps depend on local font availability. The demo uses original copy and inline SVG artwork. Its media feature links to the program and the email address is a placeholder for local demonstration. The schedule filters and individual programs are demo additions. At 1366px the title starts 4px lower and the stage starts about 21px lower. At 390px the stage starts about 23px lower. The demo uses a smaller type floor on very narrow screens.

The live comparison used browser measurements and the prior export. The designlang CLI was unavailable for a fresh automated export. The demo was checked at 320, 390 and 1366px for horizontal overflow. Selecting "Онлайн" showed one workshop. "Все" restored all three. Enter opened a program. The FAQ anchor landed 117px below the viewport top and switching questions left one answer open. The brand returned to the hero. Touch hardware, the source's reduced-motion mode and the precise particle algorithm were not verified. The demo uses native disclosures, focus outlines and a static background when reduced motion is requested.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#4cf2c5` | rgb(76, 242, 197) | hsl(164, 86%, 62%) | 1 |
| Secondary | `#4d8dff` | rgb(77, 141, 255) | hsl(218, 100%, 65%) | 2 |
| Accent | `#ff7a59` | rgb(255, 122, 89) | hsl(12, 100%, 67%) | 1 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#b7ffed` | `#a3ffe1` | **`#4cf2c5`** | `#58dbb5` | `#00bc93` | `#009d75` | `#008560` | `#006c4c` | `#005a3d` | `#004931` | `#002a19` |
| secondary | `#ccf7ff` | `#bcebff` | `#a6d9ff` | `#86bfff` | **`#4d8dff`** | `#3e7ced` | `#2b66cf` | `#1b50ae` | `#114093` | `#09337b` | `#011a4c` |
| accent | `#ffdec7` | `#ffcfb7` | `#ffbaa0` | `#ff9c7f` | **`#ff7a59`** | `#d35333` | `#b63e1f` | `#982b0d` | `#801e02` | `#6a1400` | `#400500` |

### Semantic Pairs

Body copy (#9eb4cf) on #040b14 measures 9.30:1 against the solid page background.

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#040b14` | `#f4f7fb` | 18.38:1 | AAA |
| `surface.raised` | `#4d8dff` | `#041018` | 6.01:1 | AA |
| `action.primary` | `#4cf2c5` | `#041018` | 13.56:1 | AAA |
| `action.secondary` | `#4d8dff` | `#041018` | 6.01:1 | AA |
| `action.accent` | `#ff7a59` | `#041018` | 7.49:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#041018` — 81%
- `#f4f7fb` — 9%
- `#091221` — 4%
- `#4d8dff` — 3%
- `#091a2f` — 2%
- `#4cf2c5` — 2%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 22 |
| `#041018` | hsl(204, 71%, 5%) | 5 |

### Background Colors

Used on large-area elements: `#040b14`, `#4d8dff`, `#4cf2c5`, `#ff7a59`, `#091221`, `#ffffff`, `#091a2f`

### Text Colors

Text color palette: `#f4f7fb`, `#9eb4cf`, `#9fd5ff`, `#041018`, `#c8fef0`, `#cae3ff`, `#000000`

### Gradients

```css
background-image: radial-gradient(circle, rgba(77, 141, 255, 0.18) 0%, rgba(77, 141, 255, 0.08) 32%, rgba(0, 0, 0, 0) 70%);
```

```css
background-image: radial-gradient(circle, rgba(76, 242, 197, 0.2) 0%, rgba(76, 242, 197, 0.08) 35%, rgba(0, 0, 0, 0) 72%);
```

```css
background-image: radial-gradient(circle, rgba(255, 255, 255, 0.24) 0%, rgba(145, 255, 240, 0.12) 38%, rgba(0, 0, 0, 0) 74%);
```

```css
background-image: radial-gradient(circle at 20% 15%, rgba(77, 141, 255, 0.18), rgba(0, 0, 0, 0) 28%), radial-gradient(circle at 85% 18%, rgba(76, 242, 197, 0.14), rgba(0, 0, 0, 0) 24%), linear-gradient(rgb(6, 16, 29), rgb(9, 21, 37) 35%, rgb(7, 17, 31) 78%, rgb(4, 11, 20));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, rgba(0, 0, 0, 0) 1px);
```

```css
background-image: radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.16) 0px, rgba(255, 255, 255, 0.16) 1.28px, rgba(0, 0, 0, 0) 1.44px), radial-gradient(circle at 80% 30%, rgba(255, 255, 255, 0.12) 0px, rgba(255, 255, 255, 0.12) 0.96px, rgba(0, 0, 0, 0) 1.12px), radial-gradient(circle at 40% 70%, rgba(255, 255, 255, 0.12) 0px, rgba(255, 255, 255, 0.12) 1.12px, rgba(0, 0, 0, 0) 1.28px), radial-gradient(circle at 65% 80%, rgba(255, 255, 255, 0.12) 0px, rgba(255, 255, 255, 0.12) 0.96px, rgba(0, 0, 0, 0) 1.12px);
```

```css
background-image: radial-gradient(circle at 30% 30%, rgba(76, 242, 197, 0.5), rgba(0, 0, 0, 0) 35%), radial-gradient(circle at 65% 60%, rgba(77, 141, 255, 0.38), rgba(0, 0, 0, 0) 44%);
```

```css
background-image: radial-gradient(circle at 30% 30%, rgba(255, 122, 89, 0.34), rgba(0, 0, 0, 0) 34%), radial-gradient(circle at 62% 58%, rgba(77, 141, 255, 0.34), rgba(0, 0, 0, 0) 40%);
```

```css
background-image: conic-gradient(from 180deg, rgba(0, 0, 0, 0), rgba(77, 141, 255, 0.6), rgba(0, 0, 0, 0), rgba(76, 242, 197, 0.5), rgba(0, 0, 0, 0));
```

```css
background-image: conic-gradient(from 120deg, rgba(0, 0, 0, 0), rgba(255, 122, 89, 0.54), rgba(0, 0, 0, 0), rgba(77, 141, 255, 0.44), rgba(0, 0, 0, 0));
```

```css
background-image: radial-gradient(circle, rgba(145, 255, 240, 0.18) 0%, rgba(77, 141, 255, 0.14) 25%, rgba(77, 141, 255, 0.06) 42%, rgba(0, 0, 0, 0) 68%);
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.03));
```

```css
background-image: radial-gradient(circle at 35% 35%, rgb(255, 255, 255), rgba(255, 255, 255, 0.1) 28%), linear-gradient(135deg, rgb(76, 242, 197), rgb(77, 141, 255) 70%, rgb(255, 122, 89));
```

```css
background-image: linear-gradient(135deg, rgb(76, 242, 197), rgb(136, 255, 227) 60%, rgb(216, 255, 247));
```

```css
background-image: linear-gradient(135deg, rgb(255, 255, 255), rgb(145, 255, 240) 36%, rgb(124, 174, 255) 82%, rgb(255, 176, 142));
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03)), radial-gradient(circle at 100% 0%, rgba(77, 141, 255, 0.18), rgba(0, 0, 0, 0) 28%), none;
```

```css
background-image: linear-gradient(160deg, rgba(77, 141, 255, 0.24), rgba(255, 255, 255, 0.02) 52%), radial-gradient(circle at 60% 10%, rgba(76, 242, 197, 0.16), rgba(0, 0, 0, 0) 32%), none;
```

```css
background-image: linear-gradient(90deg, rgba(76, 242, 197, 0.55), rgba(77, 141, 255, 0.18), rgba(0, 0, 0, 0) 92%);
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.067), rgba(255, 255, 255, 0.024)), none;
```

```css
background-image: linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.024)), none;
```

```css
background-image: linear-gradient(150deg, rgba(77, 141, 255, 0.26), rgba(4, 16, 24, 0.08) 45%), radial-gradient(circle at 75% 20%, rgba(255, 122, 89, 0.35), rgba(0, 0, 0, 0) 22%), radial-gradient(circle at 28% 70%, rgba(76, 242, 197, 0.32), rgba(0, 0, 0, 0) 28%), none;
```

```css
background-image: linear-gradient(135deg, rgba(77, 141, 255, 0.18), rgba(255, 255, 255, 0.04) 42%), linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#f4f7fb` | text, border, background | 388 |
| `#9eb4cf` | text, border | 150 |
| `#a1cbff` | border, text | 69 |
| `#000000` | text, border | 22 |
| `#c8fef0` | text, border | 20 |
| `#041018` | background, text | 5 |
| `#4d8dff` | background | 2 |
| `#cae3ff` | text, border | 2 |
| `#4cf2c5` | background | 1 |
| `#ff7a59` | background | 1 |
| `#091221` | background | 1 |
| `#091a2f` | background | 1 |

## Typography

### Font Families

- **Manrope** — used for all (140 elements)
- **Space Grotesk** — used for all (21 elements)

### Type System

- **Scale ratio** — irregular (16 distinct sizes, no modular ratio fits)
- **Measure** — ~64 characters per line (comfortable)
- **Fluid type** — 3 clamp/viewport font sizes, 32px → 99px

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h1` | 89.6px / 5.6rem | 700 | 85.12px | -3.584px |
| `h2` | 51.2px / 3.2rem | 700 | 52.224px | -2.048px |
| `title-1` | 25.6px / 1.6rem | 700 | normal | normal |
| `title-2` | 21.6px / 1.35rem | 800 | normal | 1.728px |
| `h3` | 20px / 1.25rem | 700 | normal | normal |
| `title-3` | 19.2px / 1.2rem | 700 | normal | normal |
| `title-4` | 18.88px / 1.18rem | 400 | 31.152px | normal |
| `title-5` | 17.28px / 1.08rem | 400 | 30.24px | normal |
| `title-6` | 16.32px / 1.02rem | 400 | 29.376px | normal |
| `body` | 16px / 1rem | 400 | normal | normal |
| `body-sm` | 15.52px / 0.97rem | 400 | 25.608px | normal |
| `micro` | 15.2px / 0.95rem | 400 | normal | normal |
| `sm-3` | 15.04px / 0.94rem | 400 | 23.312px | normal |
| `sm-4` | 14.08px / 0.88rem | 400 | normal | normal |
| `sm-5` | 13.3333px / 0.8333rem | 400 | 14px | normal |

### Fluid Declarations

```css
.hero-copy h1 { font-size: clamp(3rem, 7vw, 6.2rem); }
.hero-copy h1 { font-size: clamp(2.5rem, 14vw, 4rem); }
.section-heading h2, .cta-panel h2 { font-size: clamp(2rem, 4vw, 3.6rem); }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 89.6px | 5.6rem | 700 | 85.12px | -3.584px | h1, span |
| 51.2px | 3.2rem | 700 | 52.224px | -2.048px | h2 |
| 25.6px | 1.6rem | 700 | normal | normal | strong |
| 21.6px | 1.35rem | 800 | normal | 1.728px | span, strong |
| 20px | 1.25rem | 700 | normal | normal | h3 |
| 19.2px | 1.2rem | 700 | normal | normal | strong |
| 18.88px | 1.18rem | 400 | 31.152px | normal | p |
| 17.28px | 1.08rem | 400 | 30.24px | normal | p, summary |
| 16.32px | 1.02rem | 400 | 29.376px | normal | p |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 15.52px | 0.97rem | 400 | 25.608px | normal | p |
| 15.2px | 0.95rem | 400 | normal | normal | nav, a, span |
| 15.04px | 0.94rem | 400 | 23.312px | normal | p, li |
| 14.08px | 0.88rem | 400 | normal | normal | div, span, p |
| 13.3333px | 0.8333rem | 400 | 14px | normal | small |

### Heading Scale

```css
h1 { font-size: 89.6px; font-weight: 700; line-height: 85.12px; }
h2 { font-size: 51.2px; font-weight: 700; line-height: 52.224px; }
h3 { font-size: 20px; font-weight: 700; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (233x), `700` (61x), `800` (26x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-8 | 8px | 0.5rem |
| spacing-10 | 10px | 0.625rem |
| spacing-12 | 12px | 0.75rem |
| spacing-14 | 14px | 0.875rem |
| spacing-16 | 16px | 1rem |
| spacing-18 | 18px | 1.125rem |
| spacing-20 | 20px | 1.25rem |
| spacing-22 | 22px | 1.375rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-50 | 50px | 3.125rem |
| spacing-72 | 72px | 4.5rem |
| spacing-174 | 174px | 10.875rem |

## Border Radii

Computed values are rounded to whole pixels. CSS uses size suffixes to preserve the original site variables below.

| Label | Value | Count |
|-------|-------|-------|
| lg | 16px | 4 |
| r19 | 19px | 3 |
| xl | 24px | 40 |
| r32 | 32px | 2 |
| r50 | 50px | 15 |
| full | 999px | 6 |

## Elevation

3 levels from 6 raw shadows · colored tint

**xs** — blur 26px, y 0px, used 1× · 2 layers · tinted (hue 218°)
```css
box-shadow: rgba(76, 242, 197, 0.12) 0px 0px 0px 1px, rgba(77, 141, 255, 0.24) 0px 0px 26px 0px;
```

**sm** — blur 32px, y 12px, used 3× · tinted (hue 164°)
```css
box-shadow: rgba(76, 242, 197, 0.26) 0px 12px 32px 0px;
```

**md** — blur 60px, y 24px, used 35× · tinted (hue 220°)
```css
box-shadow: rgba(3, 8, 18, 0.42) 0px 24px 60px 0px;
```

## Inset Shadows

```css
box-shadow: rgba(255, 255, 255, 0.03) 0px 0px 0px 1px inset;
```

## CSS Custom Properties

### Colors

```css
--bg: #07111f;
--bg-soft: #0d1728;
--border: rgba(161, 203, 255, .18);
--muted: #9eb4cf;
--accent: #4cf2c5;
--accent-2: #4d8dff;
--accent-3: #ff7a59;
```

### Typography

```css
--text: #f4f7fb;
```

### Shadows

```css
--shadow: 0 24px 60px rgba(3, 8, 18, .42);
```

### Radii

```css
--radius-xl: 32px;
--radius-lg: 24px;
--radius-md: 18px;
```

### Other

```css
--panel: rgba(10, 20, 35, .7);
--panel-strong: rgba(12, 22, 40, .88);
--glow: 0 0 80px rgba(77, 141, 255, .22);
--container: 1180px;
--pointer-x: 50%;
--pointer-y: 50%;
--pointer-ratio-x: .5;
--pointer-ratio-y: .5;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| md | 720px | max-width |
| lg | 1080px | max-width |

## Transitions & Animations

**Durations:** `0.18s`, `0.22s`, `0.7s`, `0.24s`, `0.32s`

### Common Transitions

```css
transition: all;
transition: opacity 0.18s, transform 0.22s, width 0.22s, height 0.22s, border-color 0.22s, background 0.22s, box-shadow 0.22s;
transition: opacity 0.22s;
transition: color 0.18s;
transition: transform 0.22s, box-shadow 0.22s, border-color 0.22s, background 0.22s;
transition: opacity 0.7s, transform 0.7s;
transition: transform 0.24s, border-color 0.24s, background 0.24s, box-shadow 0.24s;
transition: height 0.32s;
```

### Keyframe Animations

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**spinReverse**
```css
@keyframes spinReverse {
  0% { transform: rotate(360deg); }
  100% { transform: rotate(0deg); }
}
```

**drift**
```css
@keyframes drift {
  0%, 100% { transform: translateZ(0px) scale(1); }
  50% { transform: translate3d(0px, -20px, 0px) scale(1.05); }
}
```

**auroraDriftA**
```css
@keyframes auroraDriftA {
  0%, 100% { transform: translateZ(0px) scale(1); }
  50% { transform: translate3d(4rem, 2rem, 0px) scale(1.1); }
}
```

**auroraDriftB**
```css
@keyframes auroraDriftB {
  0%, 100% { transform: translateZ(0px) scale(1); }
  50% { transform: translate3d(-3rem, -2rem, 0px) scale(1.08); }
}
```

**gridFloat**
```css
@keyframes gridFloat {
  0% { opacity: 0.12; background-position: 0px 0px, 0px 0px; }
  100% { opacity: 0.2; background-position: 0px 3rem, 3rem 0px; }
}
```

**grainDrift**
```css
@keyframes grainDrift {
  0% { transform: translateZ(0px) scale(1); }
  100% { transform: translate3d(-1.5rem, 1rem, 0px) scale(1.04); }
}
```

**cardImpact**
```css
@keyframes cardImpact {
  0% { opacity: 0.6; transform: translateZ(0px) scale(0.28); }
  55% { opacity: 0.22; transform: translateZ(0px) scale(1); }
  100% { opacity: 0; transform: translateZ(0px) scale(1.18); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (5 instances)

```css
.buttons {
  background: linear-gradient(135deg, #4cf2c5, #88ffe3 60%, #d8fff7);
  color: rgb(4, 16, 24);
  font-size: 16px;
  font-weight: 700;
  padding-top: 12.8px;
  padding-right: 20px;
  border-radius: 999px;
}
```

The secondary action uses the same dimensions with a 4% white fill, a 14% white 1px border and #f4f7fb text. The blue semantic swatch above is a suggested pairing.

### Cards (34 instances)

```css
.cards {
  background-color: rgba(255, 255, 255, 0.02);
  border-radius: 24px;
  box-shadow: rgba(3, 8, 18, 0.42) 0px 24px 60px 0px;
  padding-top: 22.4px;
  padding-right: 22.4px;
}
```

### Links (11 instances)

```css
.links {
  color: rgb(158, 180, 207);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (3 instances)

```css
.navigation {
  color: rgb(244, 247, 251);
  padding-top: 16px;
  padding-bottom: 16px;
  padding-left: 0px;
  padding-right: 0px;
  position: sticky;
  box-shadow: rgba(3, 8, 18, 0.42) 0px 24px 60px 0px;
}
```

### Footer (1 instances)

```css
.footer {
  color: rgb(158, 180, 207);
  padding-top: 1.6px;
  padding-bottom: 0px;
  font-size: 14.08px;
}
```

### Modals (1 instances)

```css
.modals {
  background-color: rgba(4, 16, 24, 0.5);
  border-radius: 19.2px;
  padding-top: 16px;
  padding-right: 17.6px;
}
```

### Badges (2 instances)

```css
.badges {
  color: rgb(159, 213, 255);
  font-size: 12px;
  font-weight: 800;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Accordions (10 instances)

```css
.accordions {
  background-color: rgba(255, 255, 255, 0.04);
  color: rgb(244, 247, 251);
  font-size: 16px;
  padding-top: 22.4px;
  padding-right: 22.4px;
  border-color: rgba(161, 203, 255, 0.18);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 5 instances, 2 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(4, 16, 24);
  padding: 12.8px 20px 12.8px 20px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 700;
```

**Variant 2** (2 instances)

```css
  background: rgba(255, 255, 255, 0.04);
  color: rgb(244, 247, 251);
  padding: 12.8px 20px 12.8px 20px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 16px;
  font-weight: 700;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.05);
  color: rgb(244, 247, 251);
  padding: 15.2px 15.2px 15.2px 15.2px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(255, 255, 255, 0.02);
  color: rgb(244, 247, 251);
  padding: 15.2px 15.2px 15.2px 15.2px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  font-size: 16px;
  font-weight: 400;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(255, 255, 255, 0.016);
  color: rgb(158, 180, 207);
  padding: 13.6px 14.4px 13.6px 14.4px;
  border-radius: 18.4px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 14.08px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(244, 247, 251);
  padding: 22.4px 22.4px 22.4px 22.4px;
  border-radius: 24px;
  border: 1px solid rgba(161, 203, 255, 0.18);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(159, 213, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(159, 213, 255);
  font-size: 12px;
  font-weight: 800;
```

### Card — 12 instances, 1 variant

**Variant 1** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(244, 247, 251);
  padding: 22.4px 22.4px 22.4px 22.4px;
  border-radius: 24px;
  border: 1px solid rgba(161, 203, 255, 0.18);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(244, 247, 251);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(244, 247, 251);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(255, 255, 255, 0.12);
  color: rgb(244, 247, 251);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  font-size: 16px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(244, 247, 251);
  padding: 22.4px 22.4px 22.4px 22.4px;
  border-radius: 24px;
  border: 1px solid rgba(161, 203, 255, 0.18);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(244, 247, 251);
  padding: 22.4px 22.4px 22.4px 22.4px;
  border-radius: 24px;
  border: 1px solid rgba(161, 203, 255, 0.18);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**28 grid containers** and **33 flex containers** detected.

### The System

- **Content column** — 832px wide
  - Width ladder: 531px · 603px · 704px · 832px
- **Column system** — 2 columns
- **Section rhythm** — 72px vertical padding (ladder: 32px · 64px · 72px · 96px)
- **Gap scale** — 4px · 8px · 9.6px · 12px · 14.4px · 16px · 20px · 22.4px

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 704px | 0px |
| 832px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 14x |
| 1-column | 10x |
| 3-column | 4x |

### Grid Templates

```css
grid-template-columns: 602.688px 545.297px;
gap: 32px;
grid-template-columns: 640.188px 523.812px;
gap: 16px;
grid-template-columns: 531.016px 623.391px;
gap: 25.6px;
grid-template-columns: 623.375px 531.031px;
gap: 25.6px;
grid-template-columns: 531.016px 623.391px;
gap: 25.6px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 24x |
| column/nowrap | 8x |
| row/wrap | 1x |

**Gap values:** `4px`, `8px`, `9.6px`, `12px`, `12.8px`, `14.4px`, `16px`, `20px`, `22.4px`, `25.6px`, `32px`

## Accessibility (WCAG 2.1)

The extractor reported 100% with zero pairs tested, so the page score is unavailable. The semantic pairs above describe solid swatches. They exclude live gradients, overlays and interaction states.

## Design System Score

**Overall: 93/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 82/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 90/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 472 duplicate CSS declarations

## Gradients

**35 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | circle | 3 | bold |
| radial | circle | 3 | bold |
| radial | circle | 3 | bold |
| radial | circle at 20% 15% | 2 | brand |
| radial | circle at 85% 18% | 2 | brand |
| linear | — | 4 | bold |
| linear | — | 2 | brand |
| linear | 90deg | 2 | brand |
| radial | circle at 20% 20% | 3 | bold |
| radial | circle at 80% 30% | 3 | bold |
| radial | circle at 40% 70% | 3 | bold |
| radial | circle at 65% 80% | 3 | bold |
| radial | circle at 30% 30% | 2 | brand |
| radial | circle at 65% 60% | 2 | brand |
| radial | circle at 30% 30% | 2 | brand |

```css
background: radial-gradient(circle, rgba(77, 141, 255, 0.18) 0%, rgba(77, 141, 255, 0.08) 32%, rgba(0, 0, 0, 0) 70%);
background: radial-gradient(circle, rgba(76, 242, 197, 0.2) 0%, rgba(76, 242, 197, 0.08) 35%, rgba(0, 0, 0, 0) 72%);
background: radial-gradient(circle, rgba(255, 255, 255, 0.24) 0%, rgba(145, 255, 240, 0.12) 38%, rgba(0, 0, 0, 0) 74%);
background: radial-gradient(circle at 20% 15%, rgba(77, 141, 255, 0.18), rgba(0, 0, 0, 0) 28%);
background: radial-gradient(circle at 85% 18%, rgba(76, 242, 197, 0.14), rgba(0, 0, 0, 0) 24%);
```

## Z-Index Map

**5 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,100 | div.c.u.r.s.o.r.-.r.i.n.g |
| sticky | 20,99 | header.s.i.t.e.-.h.e.a.d.e.r, div.c.u.r.s.o.r.-.t.r.a.i.l. .c.u.r.s.o.r.-.t.r.a.i.l.-.l.g, div.c.u.r.s.o.r.-.t.r.a.i.l. .c.u.r.s.o.r.-.t.r.a.i.l.-.m.d |
| base | 0,1 | div.b.a.c.k.g.r.o.u.n.d.-.f.x, div.a.m.b.i.e.n.t. .a.m.b.i.e.n.t.-.l.e.f.t, div.a.m.b.i.e.n.t. .a.m.b.i.e.n.t.-.r.i.g.h.t |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Manrope | google-fonts | 400, 500, 600, 700, 800 | normal |
| Space Grotesk | google-fonts | 400, 500, 700 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 5 | objectFit: cover, borderRadius: 19.2px, shape: rounded |
| general | 1 | objectFit: cover, borderRadius: 19.2px, shape: rounded |
| gallery | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 1.18:1 (4x), 4:3 (1x), 16:9 (1x), 1:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `180ms` | 180 |
| `md` | `320ms` | 320 |
| `lg` | `700ms` | 700 |

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `spin` | rotate | transform | 3 |
| `spinReverse` | rotate | transform | 1 |
| `drift` | slide | transform | 2 |
| `auroraDriftA` | slide | transform | 1 |
| `auroraDriftB` | slide | transform | 1 |
| `gridFloat` | fade | opacity, background-position | 1 |
| `grainDrift` | slide | transform | 1 |

## Component Anatomy

### card — 32 instances

**Slots:** media, footer

### button — 6 instances

**Slots:** label
**Variants:** primary · secondary

| variant | count | sample label |
|---|---|---|
| primary | 3 | Вступить |
| secondary | 2 | Посмотреть, как всё устроено |
| default | 1 |  |

## Brand Voice

**Tone:** technical · **Pronoun:** third-person · **Headings:** Title Case (tight)

### Button Copy Patterns

- "вступить" (1×)
- "стать частью клуба" (1×)
- "посмотреть, как всё устроено" (1×)
- "оставить заявку" (1×)
- "вернуться к началу" (1×)

### Sample Headings

> Среда, в которой
студенты в IT растут быстрее
> Клуб, в котором рост происходит не случайно, а по цепной реакции
> Не кружок по интересам, а среда ускорения
> Люди важнее, чем формат
> Рост не в вакууме
> Среда, в которой
студенты в IT растут быстрее
> Клуб, в котором рост происходит не случайно, а по цепной реакции
> Не кружок по интересам, а среда ускорения
> Люди важнее, чем формат
> Рост не в вакууме

## Page Intent

**Type:** `landing` (confidence 0.75)
**Description:** Среда — IT-клуб для студентов, где рост происходит через окружение, практику, общение, обмен опытом и совместные проекты.

## Section Roles

Reading order (top→bottom): faq → nav → testimonials → hero → testimonials → content → testimonial → content → testimonials → content → testimonial → faq → hero

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | faq | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | testimonials | Среда, в которой
студенты в IT растут быстрее | 0.4 |
| 3 | hero | Среда, в которой
студенты в IT растут быстрее | 0.85 |
| 4 | testimonials | Клуб, в котором рост происходит не случайно, а по цепной реакции | 0.4 |
| 5 | content | Почему в «Среде» развитие ощущается быстрее и глубже | 0.3 |
| 6 | testimonial | Не абстрактную мотивацию, а ресурсы для реального роста | 0.8 |
| 7 | content | Клуб живёт в ритме, где можно слушать, обсуждать, пробовать и собирать вместе | 0.3 |
| 8 | testimonials | — | 0.4 |
| 9 | content | Как выглядит атмосфера клуба, когда идеи становятся общими | 0.3 |
| 10 | testimonial | Что меняется, когда попадаешь в правильную среду | 0.8 |
| 11 | faq | Частые вопросы перед входом в сообщество | 0.85 |
| 12 | hero | Если тебе нужна не просто мотивация, а среда, которая реально собирает тебя силь | 0.4 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.455 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 35 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.69)
**Counts:** total 7, svg 7, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** soft

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Manrope` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
