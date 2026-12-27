# Design Language: Главная - SIELOM.WEB

> Extracted from `https://sielom-web.ru/` on December 27, 2026
> 362 elements analyzed

## Homepage reconstruction

Open the [workshop example](demo.html) and locate the selectors below in its inline style and script. The homepage has a seasonal dark treatment and a rotating announcement. Capture a chosen frame and the decision dialog separately. In the initial loading state the status reads Загружаем сайт beside the mark. The visible headline belongs to the artwork. The semantic h1 occupies a clipped 1 × 1 box.

### Entry and first viewport

Measured at 1440 × 900. With the prompt open the page uses all 1440 px. After Нет, 1425 px remain for layout. Center a 1200 px column at x112–113, leaving the ruled background visible through the margins. The near-black sheet has fine horizontal rules about every 32 px, small irregular points of white light and faint margin drawings. Keep decoration behind controls.

1. Header. At y16 draw an 82 px capsule with a thin pale double contour. Put a small winter avatar, vertical separator and outlined СИЕЛОМ.ВЕБ on the left. Center Главная, О нас, Портфолио, Участия, Команда, Контакты. Finish with a line portrait and small chevron. Preserve the active link's second displaced white contour. A scalloped wire hangs under the header. Each span holds red, violet, green and blue bulbs with black sockets. The handwritten Тут расписание and its purple arrow overlap the top right of the poster. See header, #links, .logo, header::after and em.
2. Prompt. Вы пришли за расписанием? is a single 32/35.2 handwritten line, 368 px wide near x536 y401. The centered ink panel measures about 420 × 160. Dim the entire composition including the header to about 30% brightness. Use a white 2 px outline, 20 px round corners and a hard lower-right echo. Да (594,456) and Нет (726,456) measure 120 × 47 each. First filled light with ink type, second reversed. See dialog, ::backdrop, modal.showModal and the yes/no handlers.
3. Poster. At (112,130) the paper is about 1190 × 638. Set a shallow 23 px corner and hard 4 px light edge. Anchor round 44 px controls 16 px inside the sides and a three-segment black indicator at bottom right. The DIZIGNERI frame has tiny top labels, nearly white squared paper, a hairline angular star, a compressed heavy black word across the middle, a centered tracking line under it and a small closing capsule. Clip the globe at lower left and curved speed marks at right. Another frame is a busy black outline classroom, with a window on the left and overlapping figures at the table. Preserve a clear route between the arrows. See .poster, its inline SVG, .headline and .progress. Replace the event name and drawings as one unit.
4. Phone. At 390 × 844 the 375 px body uses a header at y10 of height 62. The logo and burger replace the link row. Keep the hanging wire. The poster near (16,100) is about 343 × 181. Scale the art, drop the annotation, retain both edge buttons. The entire hero section runs from 72 to 329. The next heading starts at y377. Two clipped cards are visible before the following section enters around y747. The demo collapses at 980 px to protect the wordmark. This breakpoint is a fitting choice.

### Scroll map

- Наша команда starts at y812. The heading line is 40/48 inside a 1200 × 61 box at (112,868). Mobile uses 28/33.6 inside 343 × 48. A purple wavy underline is a separate stroke. The moving row begins around y1009 at the portraits. Keep a 202 px pitch with 111 px circular portraits, flat white discs and black single-line drawings, spaced uppercase surnames, larger slanted given names and a short violet mark. Round double contours, heavy offset lower edges and an edge fade let the row leave the viewport. Шинкевич Диана and Юрченко Богдан are examples. See [#teachers](demo.html#teachers), .track, the generated portrait buttons and travel.
- Мы представляем проекты и учимся работать публично comes next visually. The block spans y1296–1774. Left heading at x154 y1400 measures 464 × 109. Place the supporting graphic on the opposite side inside the outlined field. At narrow widths the block extends from 747 to 1589 with heading (42,821), 291 × 120. Stack the two halves. See [#about](demo.html#about) and .paper.
- Портфолио команды только начинается occupies y1773–2034. Its heading begins at x112 y1859 with a 602 × 61 box. Both Назад and Вперёд were disabled. Preserve the empty state and avoid dead hover feedback. At phone width the heading moves to x16 y1637 and wraps into 84 px. See [#works](demo.html#works) and button:disabled.
- Footer spans y2034–2464. Навигация, Обратная связь and Контакты start around x187,561,935. Use 16/19.2 headings. Group Задать вопрос, Оставить отзыв, Социальные сети, ВКонтакте and MAX with their destinations and end with the copyright. In the [example](demo.html#contacts) use local navigation. [#schedule](demo.html#schedule) is an extra workshop destination with the original session plan.

### Motion and input

Measured durations below come from computed browser styles. Unless specified, the measured transitions have zero delay and repeat on state changes. The distances, scroll threshold and drawing paths in the demo are adaptations.

| Target and trigger | Observed behavior | Offline recipe |
| --- | --- | --- |
| First visit | Loading status gives way to the poster and a blocking question. Да leads to /schedule. Нет exposes the current slide. The prompt appeared again on a fresh visit. | Open a native dialog, focus Да, trap Tab, route to #schedule or dismiss with Нет or Escape. Lock the root while open. Reuse the dialog for teacher details and restore the question on close. |
| Header as the page scrolls | Transform, width, height and corner shape use 620 ms cubic-bezier(.25,.9,.35,1). Opacity has a separate 220 ms transition. Navigation transform and opacity take 450 ms cubic-bezier(.22,1,.36,1) and ease, color takes 350 ms. | In mark toggle compact past 60 px, reverse on return and recalculate the current item from the closest section top. Use a separate layer for the moving selection ring. The specimen changes the border immediately. |
| Account and burger | Меню пользователя reveals Расписание. Открыть меню changes to Закрыть меню with expanded state. Escape restores the opener. Header icon transform uses 200 ms. | In expand synchronize the panel and aria-expanded. Outside click and a link collapse it. Keep native links and a visible focus ring. Account destinations use local choices. |
| Header decoration | Garland advances four discrete frames over 2 s, steps(4,jump-none), indefinitely. Decoration enters over 500 ms ease and both fill. Floating accents run for 9, 11 reversed and 13 s ease-in-out, repeating. | header::after cycles hue. The example uses one 11 s float with vertical displacement peaking at 10 px midway and reversing on the second half. |
| Announcement mount and advance | Settle once over 850 ms cubic-bezier(.33,1,.68,1), retain the final pose. Transform transition 280 ms cubic-bezier(.22,.61,.36,1). Linear progress fills for 8 s. Three positions. | settle starts slightly tilted and undersized, ends level. In move, wrap indices, replace the label, rotate the drawing and rebuild the meter. Completing fill advances one position. Pointer hover pauses. Arrows, Left/Right and a horizontal swipe over 40 px select again. A pause button stops continuous motion. |
| Arrow or action hover | Transform and hard shadow transition over 200 ms. The raw live shadow sampled near 4.002 × 4.003 px during interpolation. | Translate up and left 2 px, grow the shadow from 4 to 6, press down to zero shadow and release to the hovered or resting position. Keyboard activation uses native buttons. |
| Team and reveal | Marquee 42 s linear infinite. Transform transition 350 ms. Border drawing 650 ms ease forwards. Content reveal starts 300 ms later and takes 500 ms ease forwards. | Duplicate one equal-width sequence, animate to minus half the track, pause on hover or focus. Open a workshop description on click or Enter. In .drawn use an intersection observer once. Fade the border in, then bring the child from 10 px below to rest. |
| Plan extension | Local workshop behavior | Toggle aria-pressed on a session, recalculate count, hide unselected sessions in Мой план, focus the filter after removal, announce empty and restore through Все занятия. The plan lasts for the open page. |

### Comparison and limits

The offline header at (113,16) measured 1200 × 82. The poster at (113,130) measured 1200 × 638. The team starts at y816, four pixels below the reference. Both 390 px views had a 375 px page, two cropped cards and the next outlined panel visible. Checked the first decision, arrows, Page Down to 787, End and Home, Escape, burger expansion, pause and restart, plan count, filtering and last removal. The schedule action reached the local anchor. Screenshots compare the closed state after settling, the open prompt, the moving row and the phone layout. Slide phase and card order vary during capture.

Use Montserrat and Caveat when installed. Segoe UI and Segoe Print or Comic Sans MS are offline substitutes. The visible poster type uses a stretched Arial Black fallback. The hidden 56/67.2 h1 in the extraction cannot determine the lettering inside raster artwork. The screen's purple ink is visually estimated. The #2c68f0 token belongs to the light palette. The automated contrast sample covers two distinct text pairs and omits the poster and modal dimming.

The workshop uses original SVG portraits and a reusable graph-paper poster. The classroom illustration, loader, falling specks, seasonal props, exact contour drawing, title paths, individual bios and the complete route list are approximate or omitted. Clicking a source portrait kept its name in the tree. The precise expansion, replay, swipe threshold, source hover pause, touch hardware, source reduced-motion override and source keyboard focus return remain unverified. For reduced motion the demo stops CSS animations, hides duplicate faces and makes the row manually scrollable. Keep manual arrows enabled.

Fresh extraction matched the previously recorded sizes. Preserve the hand-resolved keys below. The raw export reuses xl and full. A measured 20 px panel and a 23 px poster must coexist, as must 50, 64, 99 and 999 px. Use the specific CSS names for the smaller members and keep the existing semantic aliases.

### Implementation checkpoints

- Use the hidden h1 to name the announcement. Set the visible heading on .headline b. For long Cyrillic words test the widest slide at 390 px before assigning scaleX. Reserve at least the 36 px side targets plus 16 px each side on mobile. Select art with the round arrows or focus .poster and press ArrowLeft or ArrowRight. A manual selection restarts the meter at zero. The demo's three titles come from the original workshop tags Графика, Коллаж and Переплёт.
- In .track use 182 px cards with 10 px margins. Seven masters give a 1414 px repeat unit. Moving this distance in 42 s gives about 34 px/s. At the narrow size 158 px plus two 6 px margins gives about 28 px/s. Use exactly two equal groups to avoid a visible jump. Hide the copy from assistive technology. In keyboard mode expose horizontal scrolling and center the focused original. Touch users can use the standing plan buttons below.
- Test the moving strip after the dialog closes. Stop all three clocks with .freeze, advance manually and resume. At reduced motion load, the strip and fill stay still and fade effects finish immediately. A mobile menu should announce Закрыть меню when expanded and put focus back on the trigger on Escape. Navigate to the bottom and verify that the feedback columns and empty state do not share the motion track.
- In the workshop, choose Да, activate Мой план with zero sessions, return to Все занятия, add a session and remove it while filtering. Confirm that the counter returns to zero and the status is readable. Compare with the [local section](demo.html#schedule). The offline replacement for /schedule keeps this action on the same page.

The shadow samples in the new designlang pass differ during button interpolation. The radius scale and sampled colors were retained. Preserve the normalized hard edges in the existing exports when using the [preview](sielom-web-ru-preview.html).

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
