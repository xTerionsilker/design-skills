# Design Language: Главная - SIELOM.WEB

> Extracted from `https://sielom-web.ru/` on December 27, 2026
> 362 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#2c68f0` | rgb(44, 104, 240) | hsl(222, 87%, 56%) | 17 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#c8f5ff` | `#b8e9ff` | `#a1d7ff` | `#81bcff` | `#5998ff` | `#3977ff` | **`#2c68f0`** | `#184abd` | `#0f3aa1` | `#072d87` | `#011654` |
| neutral | `#f5f5f5` | `#eaeaea` | `#d9d9d9` | `#c0c0c0` | `#9f9f9f` | `#828282` | `#6c6c6c` | `#575757` | **`#444444`** | `#393939` | `#1f1f1f` |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#ffffff` | `#000000` | 21:1 | AAA |
| `surface.raised` | `#111111` | `#ffffff` | 18.88:1 | AAA |
| `action.primary` | `#2c68f0` | `#ffffff` | 4.83:1 | AA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#ffffff` — 73%
- `#111111` — 27%
- `#2c68f0` — 0%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#111111` | hsl(0, 0%, 7%) | 646 |
| `#ffffff` | hsl(0, 0%, 100%) | 67 |
| `#000000` | hsl(0, 0%, 0%) | 56 |
| `#444444` | hsl(0, 0%, 27%) | 4 |

### Background Colors

Used on large-area elements: `#ffffff`, `#111111`, `#0d0d0d`

### Text Colors

Text color palette: `#111111`, `#444444`, `#ffffff`, `#000000`, `#a9bddf`, `#101010`

### Gradients

```css
background-image: repeating-linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 31px, rgba(17, 17, 17, 0.1) 31px, rgba(17, 17, 17, 0.1) 32px);
```

```css
background-image: linear-gradient(135deg, color(srgb 0.906667 0.906667 0.906667), color(srgb 0.981333 0.981333 0.981333));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#111111` | text, border, background | 646 |
| `#ffffff` | background, text, border | 67 |
| `#000000` | text, border | 56 |
| `#2c68f0` | background | 17 |
| `#444444` | text, border | 4 |
| `#a9bddf` | text, border | 2 |

## Typography

### Font Families

- **Montserrat** — used for all (49 elements)
- **Caveat** — used for all (21 elements)

### Type System

- **Scale ratio** — irregular (11 distinct sizes, no modular ratio fits)
- **Measure** — ~63 characters per line (comfortable, low confidence from 1 sample)
- **Fluid type** — 39 clamp/viewport font sizes, 13px → 96px

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h1` | 56px / 3.5rem | 700 | 67.2px | normal |
| `title-1` | 41.6px / 2.6rem | 700 | 47.84px | 0.416px |
| `h2` | 40px / 2.5rem | 700 | 48px | normal |
| `title-2` | 32px / 2rem | 700 | 35.2px | normal |
| `h3` | 26.4px / 1.65rem | 700 | 25.08px | normal |
| `body` | 16px / 1rem | 400 | normal | normal |
| `body-sm` | 15.36px / 0.96rem | 400 | 23.808px | 0.1536px |
| `micro` | 14.72px / 0.92rem | 400 | 26.496px | normal |
| `sm-3` | 14.08px / 0.88rem | 500 | 16.896px | 0.1408px |
| `sm-4` | 13.3333px / 0.8333rem | 400 | normal | normal |
| `sm-5` | 9.92px / 0.62rem | 700 | 15.872px | 1.7856px |

### Fluid Declarations

```css
._code_147pc_8 { font-size: clamp(4rem, 12vw, 6rem); }
.seo-fallback h1 { font-size: clamp(2rem, 6vw, 4.5rem); }
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
._continueTitle_149no_39 { font-size: clamp(2rem, 4vw, 3.4rem); }
._stage_t6ryl_1111:fullscreen ._boardClock_t6ryl_1541 { font-size: clamp(26px, 2.3vw, 52px); }
._personName_xz9ui_888 { font-size: clamp(1.9rem, 2.6vw, 2.75rem); }
._partContinueTitle_149no_505 { font-size: clamp(1.8rem, 3.5vw, 2.7rem); }
._continueTitle_149no_39 { font-size: clamp(2rem, 11vw, 2.65rem); }
h2 { font-size: clamp(1.75rem, 4vw, 2.5rem); }
._sectionHeadingText_xz9ui_377 h2 { font-size: clamp(1.75rem, 3.4vw, 2.5rem); }
```

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 56px | 3.5rem | 700 | 67.2px | normal | h1 |
| 41.6px | 2.6rem | 700 | 47.84px | 0.416px | span, svg, path |
| 40px | 2.5rem | 700 | 48px | normal | h2 |
| 32px | 2rem | 700 | 35.2px | normal | h2 |
| 26.4px | 1.65rem | 700 | 25.08px | normal | h3 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, script |
| 15.36px | 0.96rem | 400 | 23.808px | 0.1536px | p |
| 14.72px | 0.92rem | 400 | 26.496px | normal | p, a, span, svg |
| 14.08px | 0.88rem | 500 | 16.896px | 0.1408px | a |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path |
| 9.92px | 0.62rem | 700 | 15.872px | 1.7856px | p |

### Heading Scale

```css
h1 { font-size: 56px; font-weight: 700; line-height: 67.2px; }
h2 { font-size: 40px; font-weight: 700; line-height: 48px; }
h2 { font-size: 32px; font-weight: 700; line-height: 35.2px; }
h3 { font-size: 26.4px; font-weight: 700; line-height: 25.08px; }
h2 { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`400` (283x), `700` (48x), `600` (23x), `500` (8x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-8 | 8px | 0.5rem |
| spacing-12 | 12px | 0.75rem |
| spacing-16 | 16px | 1rem |
| spacing-24 | 24px | 1.5rem |
| spacing-28 | 28px | 1.75rem |
| spacing-32 | 32px | 2rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 3 |
| lg | 12px | 7 |
| xl20 | 20px | 1 |
| xl | 23px | 4 |
| full50 | 50px | 20 |
| full64 | 64px | 1 |
| full99 | 99px | 4 |
| full | 999px | 12 |

## Elevation

3 levels from 12 raw shadows · neutral tint

**xs** — blur 0px, y 2px, used 6×
```css
box-shadow: rgb(17, 17, 17) 2px 2px 0px 0px;
```

**sm** — blur 0px, y 4px, used 16×
```css
box-shadow: rgb(17, 17, 17) 4px 4px 0px 0px;
```

**md** — blur 18px, y 8px, used 1× · 2 layers
```css
box-shadow: rgb(17, 17, 17) 2px 2px 0px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.06) 0px 8px 18px 0px;
```

## Inset Shadows

```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 10px 30px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.1) 0px 0px 0px 1px inset;
```

```css
box-shadow: rgba(0, 0, 0, 0.04) 0px 18px 44px 0px, color(srgb 0.0666667 0.0666667 0.0666667 / 0.04) 0px 0px 0px 1px inset;
```

## CSS Custom Properties

### Colors

```css
--color-bg: #fff;
--color-text: #111;
--color-text-secondary: #444;
--color-border: #111;
--color-card: #fff;
--color-paper: #fff;
--color-line-rule: #1111111a;
--color-surface-muted: #f5f5f5;
--color-accent: #2c68f0;
--color-danger: #fa3928;
--color-success: #48990a;
--color-on-accent: #fff;
--color-on-status: #0d0d0d;
--color-fill: var(--color-text);
--color-on-fill: var(--color-bg);
--color-scrim: #0d0d0d73;
--color-accent-soft: color-mix(in srgb, var(--color-accent) 12%, var(--color-card));
--border-width: 2px;
--border: var(--border-width) solid var(--color-border);
```

### Spacing

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 48px;
--space-8: 64px;
--space-9: 96px;
--container-padding: 24px;
--page-content-top-gap: clamp(40px, 5vw, 66px);
--page-eyebrow-gap: clamp(12px, 1.4vw, 18px);
--page-lead-gap: clamp(18px, 2.2vw, 28px);
--section-gap: clamp(48px, 7vw, 72px);
```

### Typography

```css
--font-family: "Montserrat", "Segoe UI", system-ui, sans-serif;
--font-display: "Caveat", "Segoe UI", cursive;
--text-xs: .75rem;
--text-sm: .85rem;
--text-md: .92rem;
--text-base: 1rem;
--text-lg: 1.15rem;
--text-xl: 1.3rem;
--text-2xl: 1.5rem;
--text-3xl: 1.75rem;
--text-display: clamp(2rem, 4vw, 2.8rem);
--text-hero: clamp(2.4rem, 6vw, 5.2rem);
--leading-display: 1.05;
--tracking-display: -.02em;
--leading-tight: 1.15;
--leading-snug: 1.35;
--leading-body: 1.6;
--notebook-line-height: 32px;
```

### Shadows

```css
--shadow-sketch: 4px 4px 0 var(--color-border);
--shadow-sketch-sm: 2px 2px 0 var(--color-border);
--shadow-sketch-3: 3px 3px 0 var(--color-border);
--shadow-sketch-5: 5px 5px 0 var(--color-border);
--shadow-sketch-8: 8px 8px 0 var(--color-border);
```

### Radii

```css
--radius-pill: 999px;
--radius-capsule: 40px;
--radius-sm: 12px;
--radius-md: 20px;
--radius-lg: 32px;
```

### Other

```css
--title-1: clamp(2.25rem, 6vw, 4rem);
--title-2: clamp(1.9rem, 3.4vw, 2.6rem);
--title-3: clamp(1.3rem, 2vw, 1.6rem);
--inset-hairline: inset 0 0 0 1px color-mix(in srgb, var(--color-text) 4%, transparent);
--container-max: 1200px;
--page-inline-gutter: calc(var(--container-padding) * 2);
--shell-width: min(var(--container-max), calc(100% - var(--page-inline-gutter)));
--header-height: 72px;
--z-header: 100;
--z-menu-header: 200;
--z-menu-overlay: 201;
--z-menu-panel: 202;
--z-menu-toggle: 203;
--z-modal: 1000;
--transition: .2s ease;
--ease-out: cubic-bezier(.16, 1, .3, 1);
--duration-fast: .15s;
--duration-base: .3s;
--duration-slow: .6s;
```

### Dependencies

```css
0: --color-text;
0: --color-bg;
0: --color-accent;
1: --color-card;
0: --border-width;
1: --color-border;
0: --color-border;
0: --color-border;
0: --color-border;
0: --color-border;
0: --color-border;
0: --color-text;
0: --container-padding;
0: --container-max;
1: --page-inline-gutter;
```

### Semantic

```css
--color-success: #48990a;
--color-danger: #fa3928;
```

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.25, 0.9, 0.35, 1)`, `cubic-bezier(0.22, 1, 0.36, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.22, 0.61, 0.36, 1)`

**Durations:** `0.2s`, `0.62s`, `0.22s`, `0.45s`, `0.35s`, `0.3s`, `0.28s`, `0.5s`, `0.65s`, `0.4s`, `0.55s`

### Common Transitions

```css
transition: all;
transition: transform 0.2s;
transition: transform 0.62s cubic-bezier(0.25, 0.9, 0.35, 1), width 0.62s cubic-bezier(0.25, 0.9, 0.35, 1), height 0.62s cubic-bezier(0.25, 0.9, 0.35, 1), opacity 0.22s;
transition: border-radius 0.62s cubic-bezier(0.25, 0.9, 0.35, 1);
transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s;
transition: transform 0.2s, box-shadow 0.2s;
transition: background 0.2s;
transition: color 0.35s, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
```

### Keyframe Animations

**seo-fallback-stars-drift**
```css
@keyframes seo-fallback-stars-drift {
  0% { transform: translate(-51%, -49%) rotate(-1deg) scale(1.02); }
  100% { transform: translate(-49%, -51%) rotate(1deg) scale(1.06); }
}
```

**seo-fallback-logo-breathe**
```css
@keyframes seo-fallback-logo-breathe {
  0% { opacity: 0.82; transform: scale(0.99); }
  100% { opacity: 1; transform: scale(1.01); }
}
```

**_skeletonPulse_2kcnq_84**
```css
@keyframes _skeletonPulse_2kcnq_84 {
  50% { opacity: 0.5; }
}
```

**_menuIn_2vrjh_321**
```css
@keyframes _menuIn_2vrjh_321 {
  0% { opacity: 0; transform: translateY(-6px) scale(0.97); }
}
```

**_indicatorSettle_nj0os_708**
```css
@keyframes _indicatorSettle_nj0os_708 {
  0% { transform: scaleX(1) scaleY(1); }
  35% { transform: scaleX(1.05) scaleY(0.97); }
  70% { transform: scaleX(0.99) scaleY(1.01); }
  100% { transform: scaleX(1) scaleY(1); }
}
```

**_mobileNavItemIn_nj0os_708**
```css
@keyframes _mobileNavItemIn_nj0os_708 {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**_overlayFadeIn_nj0os_708**
```css
@keyframes _overlayFadeIn_nj0os_708 {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**_garland-frames_1wfrm_109**
```css
@keyframes _garland-frames_1wfrm_109 {
  0% { background-position-x: 0%; }
  100% { background-position-x: 100%; }
}
```

**_decor-in_1wfrm_109**
```css
@keyframes _decor-in_1wfrm_109 {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**_fadeIn_ye698_150**
```css
@keyframes _fadeIn_ye698_150 {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (29 instances)

```css
.buttons {
  background-color: rgb(255, 255, 255);
  color: rgb(17, 17, 17);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (53 instances)

```css
.cards {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgb(255, 255, 255) 0px 0px 0px 4px, rgb(17, 17, 17) 0px 0px 0px 6px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (25 instances)

```css
.links {
  color: rgb(17, 17, 17);
  font-size: 14.72px;
  font-weight: 400;
}
```

### Navigation (16 instances)

```css
.navigation {
  color: rgb(17, 17, 17);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: relative;
}
```

### Footer (2 instances)

```css
.footer {
  color: rgb(17, 17, 17);
  padding-top: 48px;
  padding-bottom: 28px;
  font-size: 16px;
}
```

### Modals (2 instances)

```css
.modals {
  background-color: rgba(13, 13, 13, 0.45);
  border-radius: 0px;
  box-shadow: rgb(17, 17, 17) 4px 4px 0px 0px;
  padding-top: 24px;
  padding-right: 24px;
}
```

### Badges (3 instances)

```css
.badges {
  color: rgb(17, 17, 17);
  font-size: 14.72px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Avatars (16 instances)

```css
.avatars {
  border-radius: 50%;
  background-color: rgb(255, 255, 255);
}
```

### ProgressBars (5 instances)

```css
.progressBars {
  background-color: color(srgb 0.813333 0.813333 0.813333);
  color: rgb(17, 17, 17);
  border-radius: 99px;
  font-size: 16px;
}
```

### Switches (3 instances)

```css
.switches {
  background-color: rgb(44, 104, 240);
  border-radius: 999px;
  border-color: rgb(17, 17, 17);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 5 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(17, 17, 17);
  padding: 0px 0px 0px 0px;
  border-radius: 999px;
  border: 0px none rgb(17, 17, 17);
  font-size: 13.3333px;
  font-weight: 400;
```

**Variant 2** (4 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(17, 17, 17);
  padding: 0px 0px 0px 0px;
  border-radius: 50%;
  border: 2px solid rgb(17, 17, 17);
  font-size: 13.3333px;
  font-weight: 400;
```

### Button — 19 instances, 1 variant

**Variant 1** (19 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(17, 17, 17);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(17, 17, 17);
  font-size: 16px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(17, 17, 17);
  color: rgb(255, 255, 255);
  padding: 12px 24px 12px 24px;
  border-radius: 12px;
  border: 2px solid rgb(17, 17, 17);
  font-size: 16px;
  font-weight: 600;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(17, 17, 17);
  padding: 12px 24px 12px 24px;
  border-radius: 12px;
  border: 2px solid rgb(17, 17, 17);
  font-size: 16px;
  font-weight: 600;
```

## Layout System

**5 grid containers** and **96 flex containers** detected.

### The System

- **Content column** — 1199px wide
- **Column system** — 3 columns
- **Section rhythm** — 72px vertical padding (ladder: 24px · 28px · 32px · 48px · 72px)
- **Gap scale** — 2px · 4px · 10px · 12px · 16px · 24px · 40px · 48px
- **Fluid layout** — 12 clamp/viewport declarations

```css
.seo-fallback__stars { width: min(1100px, 145vw); }
.seo-fallback__stars { width: 190vw; }
._brand_aqfk5_1 { gap: clamp(6px, 1.1vw, 10px); }
._logoImage_aqfk5_38 { width: clamp(132px, 14vw, 194px); }
._brandFooter_aqfk5_45 ._logoImage_aqfk5_38 { width: clamp(138px, 15vw, 204px); }
._brandAuth_aqfk5_58 ._logoImage_aqfk5_38 { width: clamp(146px, 34vw, 230px); }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 1200px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 3-column | 3x |
| 2-column | 2x |

### Grid Templates

```css
grid-template-columns: 464.094px 627.906px;
gap: 40px;
grid-template-columns: 321.203px 321.203px 321.219px;
gap: 48px 51.2px;
grid-template-columns: 198.625px 198.641px 198.641px;
gap: 16px;
grid-template-columns: 234.188px 767.812px 74px;
gap: normal 24px;
grid-template-columns: 150.594px 150.609px;
gap: 10px 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 42x |
| row/nowrap | 53x |
| row/wrap | 1x |

**Gap values:** `normal 24px`, `2px`, `4px`, `5px`, `8px`, `9px`, `10px 20px`, `10px`, `12px`, `12.8px`, `16px`, `24px`, `40px`, `48px 51.2px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 3 passing, 0 failing color pairs

The extractor counts three passing observations and lists two distinct foreground/background combinations. This checks text contrast only.

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#111111` | 18.88:1 | AAA |
| `#111111` | `#ffffff` | 18.88:1 | AAA |

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 90/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 8 !important rules — prefer specificity over overrides
- 93% of CSS is unused — consider purging
- 11747 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| repeating-linear | — | 4 | bold |
| linear | 135deg | 2 | brand |

```css
background: repeating-linear-gradient(rgb(255, 255, 255) 0px, rgb(255, 255, 255) 31px, rgba(17, 17, 17, 0.1) 31px, rgba(17, 17, 17, 0.1) 32px);
background: linear-gradient(135deg, color(srgb 0.906667 0.906667 0.906667), color(srgb 0.981333 0.981333 0.981333));
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | a._.s.k.i.p.L.i.n.k._.8.1.5.l.y._.1, div._.o.v.e.r.l.a.y._.1.n.j.d.q._.1 |
| dropdown | 100,100 | header._.h.e.a.d.e.r._.n.j.0.o.s._.1 |
| sticky | 99,99 | canvas._.s.n.o.w._.1.w.f.r.m._.3 |
| base | -1,4 | div._.g.a.r.l.a.n.d.s._.1.w.f.r.m._.2.0, div._.d.e.c.o.r._.1.w.f.r.m._.8.5, span._.i.n.d.i.c.a.t.o.r._.n.j.0.o.s._.7.4. ._.i.n.d.i.c.a.t.o.r.P.i.l.l._.n.j.0.o.s._.1.1.2. ._.i.n.d.i.c.a.t.o.r.C.a.n.M.o.v.e._.n.j.0.o.s._.8.7. ._.i.n.d.i.c.a.t.o.r.F.r.o.m.R.i.g.h.t._.n.j.0.o.s._.1.2.4 |

## SVG Icons

**7 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| sm | 2 |
| md | 5 |

**Icon colors:** `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Architects Daughter | google-fonts | 400 | normal |
| Caveat | google-fonts | 500, 600, 700 | normal |
| Montserrat | google-fonts | 400, 500, 600, 700, 800 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 29 | objectFit: contain, borderRadius: 0px, shape: square |
| hero | 5 | objectFit: cover, borderRadius: 0px, shape: square |
| general | 3 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (27x), 16:9 (5x), 3:4 (3x), 2.99:1 (2x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `280ms` | 280 |
| `lg` | `450ms` | 450 |

### Easing Families

- **ease-out** (47 uses) — `cubic-bezier(0.25, 0.9, 0.35, 1)`, `cubic-bezier(0.22, 1, 0.36, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `_garland-frames_1wfrm_109` | custom | background-position-x | 9 |
| `_heroSlideProgress_1p6rp_190` | scale | transform | 1 |
| `_sketchRevealContent_3ennv_164` | slide-y | opacity, transform | 16 |
| `_sketchCardBorder_3ennv_164` | custom | border-color, box-shadow | 16 |
| `_heroSketchSettle_3ennv_164` | slide | border-color, box-shadow, transform | 1 |
| `_decorFloat_132n7_75` | slide-y | transform | 6 |
| `_teamMarquee_1q1yr_169` | slide | transform | 1 |

## Component Anatomy

### button — 26 instances

**Slots:** label, icon

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Button Copy Patterns

- "да" (1×)
- "нет" (1×)

### Sample Headings

> SIELOM.WEB — студенческое веб-сообщество
> Наша команда
> Диана
> Богдан
> Антон
> SIELOM.WEB — студенческое веб-сообщество
> Наша команда
> Диана
> Богдан
> Антон

## Page Intent

**Type:** `landing` (confidence 0.75)
**Description:** SIELOM.WEB — студенческое сообщество веб-разработчиков при СИЭУиП: портфолио, участия, команда и проекты.

## Section Roles

Reading order (top→bottom): nav → nav → content → hero → content → hero → content → footer → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | content | SIELOM.WEB — студенческое веб-сообщество | 0.3 |
| 3 | hero | SIELOM.WEB — студенческое веб-сообщество | 0.85 |
| 4 | content | Наша команда | 0.3 |
| 5 | content | Портфолио команды только начинается | 0.3 |
| 6 | hero | Мы представляем проекты и учимся работать публично | 0.4 |
| 7 | footer | Навигация | 0.95 |
| 8 | nav | — | 0.9 |
| 9 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.176 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `photography` (confidence 0.838)
**Counts:** total 37, svg 13, icon 7, screenshot-like 0, photo-like 22
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Montserrat` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
