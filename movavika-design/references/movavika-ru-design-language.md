# Design Language: Скачать видеоредактор на русском и другие программы Мовавика 2026 - официальный сайт | Movavi Video Editor

> Extracted from `https://www.movavika.ru/` on December 26, 2026
> 1157 elements analyzed

## Homepage reconstruction

Use the [offline editor](demo.html) as a working specimen. Search its inline styles and script for the selectors and functions below. Measurements are CSS pixels on the Windows desktop site. Read left, top, width, height in document coordinates. Campaigns, OS detection and scroll restoration change the first view.

### First viewport

At 1440 × 900 the scrollbar leaves 1425 usable pixels. The white masthead occupies 71 px. Align the black wordmark, ВИДЕО / ХИТ, ВСЕ ПРОГРАММЫ, МАГАЗИН, ПОДДЕРЖКА, ИНСТРУКЦИИ, ДЛЯ РАБОТЫ, seasonal offer and account glyph on a single baseline. The navigation starts around x330. Keep the red hit badge tight against its trigger. The grey cookie strip below is 28 high with small centered copy and an independent close target. Allow it to disappear without leaving a gap.

- Hero. A blue field begins near (18,107), with roughly 80 px outer corner curves and a tighter internal join. White copy begins near (102,160). Break НОВАЯ МОВАВИКА / СУПЕРВИДЕО 2027 into two extended uppercase lines. Leave about 24 px before the lead, 40 before three spaced bullets with bold openings, then 36 before actions. The main 200 × 54 lime control at (102,447) carries black text and an OS glyph. Купить is an approximately 85 × 53 transparent white outline at x320. Display 27.75/34.6875, link label 14.25/17.8125, paragraph about 15/21. Match the two lines before adjusting font weight.
- Stage. Video at (607,107) measures 800 × 450. Reserve that rectangle before decoding. Clip a second radius into the blue, crop to fill, and keep the eye on one large subject. The moving art cycles between cyan fields, acid green cuts, red and blue blocks, wide black lettering and a real dark editing timeline. A soft aqua glow on the subject and saturated masks supply depth. Avoid a floating laptop frame. See .hero, .intro, .stage, .viewer and drawDemo in the [example](demo.html#example).
- At 390 × 844 the usable width is 375. Header 67, menu at right, seasonal graphic beside the logo, notice wrapping over the opening copy. The exposed heading ends in 2027. Body leads the list, each bullet wraps, then Купить at (17,525), 341 × 54, and video (17,603), 341 × 192. Blue reaches both edges. Next h2 at (17,871), 341 × 121, 24.11/30.14. The example uses 940 px as a content-driven collapse point, reserves notice space and keeps the editor action full width. The secondary playback control remains in the video. Preserve the order even when labels change.

### Section map

1. УДОБНЫЕ ПРОГРАММЫ ДЛЯ / КЛАССНОГО КОНТЕНТА at (304,683), 816 × 69. Leave 120 px above and about 52 below. Four cards start near x102/417/732/1047, each about 291 wide, 24 gap, with the next clipped. Use a pale grey body, inset pastel art in blue, cyan, lilac or yellow, a small dimensional package centered against the tint, then 20 px bold title and three lines of copy. At narrow widths expose the edge of the next slide. See [#tools](demo.html#tools), .cards, .art, step and updateArrows.
2. ЧТО ВНУТРИ КАЖДОЙ ПРОГРАММЫ. Grey band begins near y1181. Center the title above five white alternating spreads. First left video (138,1428) 669 × 376, right underlined МОВАВИКА ВИДЕО at x867 y1446, width 420. Overlap an angled toolbar, masked portrait and smaller inset against a blue silhouette. Follow with МОВАВИКА ФОТО, КОНВЕРТЕР, ЗАПИСЬ ЭКРАНА and МАКСИМУМ. Restore media-first reading order in a narrow stack. See .inside and .showcase.
3. ШАБЛОНЫ ДЛЯ ЛЮБОГО СЛУЧАЯ at y3421. Five choices in one grey capsule, white active fill, red emphasis. Влог at (604,3510) 69 × 42. A feature spread follows, then ВЛОГИ И СОЦСЕТИ, СЕМЕЙНЫЕ ВИДЕО, РАБОТА И БИЗНЕС and ОБУЧАЮЩИЕ ВИДЕО. A compact МОВАВИКА ШАБЛОНЫ price band closes the group. See [#templates](demo.html#templates), choices, .switch and #period.
4. МОВАВИКА ИДЕИ at y4918. Nine short demonstration captions and clips precede the second period selector. ПОНЯТНЫЕ ФУНКЦИИ / ДЛЯ КРАСИВЫХ ВИДЕО at y6585 introduces six feature descriptions. Follow with download and Mac alternative, testimonials at y7471 with four named people, repeat the download pair and finish with Ваш email, Подписаться, consent and footer columns. The loaded footer was 707 high. Lazy media changes the lower offsets. Use [#ideas](demo.html#ideas), [#faq](demo.html#faq), form.offer and footer for the compressed offline ending.

### Motion and input

- Header. Clicking Все программы exposes Всё и сразу and product links over the page. Escape left the text in the accessibility tree. Verify actual visibility before assuming dismissal. Use .menu and nav.open for the demo disclosure, close on link or Escape and return focus. Clicking × removes the notice. Header promotion and company links are destinations. The compact white strip with a product icon and gradient Скачать бесплатно was visible by scrollY 787. A separate round up control appeared lower down. In trackScroll, swap hidden when the stage bottom crosses zero and reverse on return. This threshold is an adaptation.
- Media. On the first screen the silent loop measured 30.3 seconds. The first feature loop measured 4.7 seconds. No shared heading entrance was established. The editor uses an eight-second animation frame clock on two embedded stills, restarts at the end, pauses outside view and hands control to play or seek on input. Hover or keyboard focus fades the controls in over 300 ms and leaving reverses it. Coarse pointers see them continuously. The original CTA transition measured 300 ms. The demo darkens on hover, depresses while active, and uses an outline for focus. No timed cascade was observed on these links.
- Product rail. A grey 54 px disc overlaps the right edge. Use native horizontal scrolling with snap and advance by one card plus gutter. Hide each arrow at its boundary and recompute after resize. Allow dragging by touch and tabbing to offscreen cards. The demo's hover lift and smooth browser scroll are adaptations. Editor actions open a modal, Escape cancels. Local clips enable trim and frame export.
- Choosing Влог changed the following heading and moved the 1 год control from y4488 to 4160. Replace the active panel in flow, retain focus and update the selected pill. Selecting another category reverses the selection. Keep the two price selectors independent. In choices set aria-pressed on one sibling and change image, copy or amount synchronously. A backend purchase becomes a local editor entry. The final form uses native email validation and a local status. No personal data is submitted.

### Comparison and limits

At 1440 × 900 the editor stage was 800 × 450 at x607 and the title occupied two lines. At 390 × 844 the 375 px document fit the viewport. The full-width action and inset media follow the same reading order. The notice is shorter. The mobile image sits higher and remains usable without dismissal. The catalog moved 312 px on next and returned on previous. Selecting the vlog updated the corresponding panels. Enter opened the editor and Escape closed it. Mobile menu expansion and the narrow layout were checked. Desktop screenshots use the same viewport with different scroll offsets for the catalog.

The demo uses Aeroport and normalidad-ultraextended when present, then Arial or system sans with horizontal scaling. Embedded surfing and skating frames replace the seasonal footage and packaging. Capture and playback timing, sticky threshold, breakpoints, the #2571f1 field and outer curves are visual approximations. The catalog has six items, three tool spreads and a shorter ideas, FAQ and email ending. Separate review videos, OS downloads, commerce, remote validation, account navigation and full desktop mega-menu content are omitted. Physical touch, actual system reduced motion on the source, full editor export with a user clip, intermediate transition frames and exact rail timing remain unverified. In the demo use reduced motion to disable autoplay and smooth scrolling and retain manual controls.

Fresh homepage extraction retained the existing scale. The fresh radius labels collide. Read the nine numeric values below in ascending order and retain the corrected size keys. Use full for 60px. The extractor score applies only to its sampled pairs. Recheck white over the CTA gradient and every moving frame individually.

### Implementation checkpoints

- In the [hero](demo.html#example) apply the system text stack to the body and use transform-origin left on a narrower display box before stretching it horizontally. For a 1.45 scale reserve 69% width. Center the origin when centering section titles. The two 54 px actions need 200 + 18 + 135 px before wrapping. Keep the primary readable when a keyboard ring surrounds it.
- In .card:hover move the inset art up by 8 px and rotate the arrow by 45 degrees. Reverse both on exit. The demo's lift is 250 ms. When a product CTA opens the local editor, stop the animation clock. On dialog close resume only if the preview remains in automatic mode. A chosen local file supplies the trimming range. Keep the save action disabled until a valid frame is available.
- In [#templates](demo.html#templates) select Влог, verify the heading and photo change, then change the offer from 1 месяц to 1 год. The active option is white on a pale rail. Its dark red label and pressed state distinguish it. The price changes in place without resetting the category. Check the first and last item, keyboard focus and the empty email case at the foot of the page.
- Use the existing [preview](movavika-ru-preview.html) to check flat controls. The new designlang pass and committed export have the same primitive dimensions. The extractor generated an elevated reference to a nonexistent shadow. The semantic value below the primitive scale is now explicitly transparent. This fallback keeps the public name and reflects the zero detected elevations.

The blue hero and green download establish a context-specific pair. Use black on lime, white over the deeper blue button and an outline over the hero. The CTA gradient in the demo is decorative and its light end requires a separate contrast check.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0034f5` | rgb(0, 52, 245) | hsl(227, 100%, 48%) | 2 |
| Secondary | `#75fb6d` | rgb(117, 251, 109) | hsl(117, 95%, 71%) | 2 |
| Accent | `#2373f2` | rgb(35, 115, 242) | hsl(217, 89%, 54%) | 1 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#bcf3ff` | `#aae6ff` | `#92d3ff` | `#6fb6ff` | `#458eff` | `#2469ff` | `#1350ff` | **`#0034f5`** | `#012abc` | `#001e9f` | `#000964` |
| secondary | `#c2ffbb` | `#b0ffa9` | **`#75fb6d`** | `#70dd69` | `#39be34` | `#009f00` | `#008700` | `#006e00` | `#005b00` | `#004a00` | `#002a00` |
| accent | `#c5f7ff` | `#b4ebff` | `#9cdaff` | `#7abfff` | `#4f9bff` | **`#2373f2`** | `#1664db` | `#034eb9` | `#003e9d` | `#003084` | `#001852` |
| neutral | `#f5f5f5` | `#eaeaea` | `#d9d9d9` | `#c0c0c0` | `#9f9f9f` | `#828282` | `#6c6c6c` | `#575757` | `#464646` | `#393939` | **`#232323`** |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#ffffff` | `#000000` | 21:1 | AAA |
| `surface.raised` | `#2373f2` | `#000000` | 4.81:1 | AA |
| `action.primary` | `#0034f5` | `#ffffff` | 7.47:1 | AAA |
| `action.secondary` | `#75fb6d` | `#000000` | 15.78:1 | AAA |
| `action.accent` | `#2373f2` | `#000000` | 4.81:1 | AA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#ffffff` — 73%
- `#f3f3f3` — 21%
- `#d0e5ff` — 3%
- `#2373f2` — 2%
- `#232323` — 1%
- `#cfcfcf` — 0%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#1a1a1a` | hsl(0, 0%, 10%) | 841 |
| `#232323` | hsl(0, 0%, 14%) | 726 |
| `#ffffff` | hsl(0, 0%, 100%) | 399 |
| `#f3f3f3` | hsl(0, 0%, 95%) | 196 |
| `#000000` | hsl(0, 0%, 0%) | 182 |
| `#a8a8a8` | hsl(0, 0%, 66%) | 42 |
| `#cfcfcf` | hsl(0, 0%, 81%) | 3 |
| `#767676` | hsl(0, 0%, 46%) | 3 |
| `#4f4f4f` | hsl(0, 0%, 31%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#2373f2`, `#f3f3f3`, `#d0e5ff`

### Text Colors

Text color palette: `#232323`, `#f3f3f3`, `#ffffff`, `#a8a8a8`, `#161616`, `#000000`, `#ff0000`, `#1a1a1a`, `#0000ee`, `#efefef`

### Gradients

```css
background-image: linear-gradient(113deg, rgb(45, 53, 255) 16.17%, rgb(23, 128, 255) 49.14%, rgb(13, 181, 255) 74.28%, rgb(12, 237, 170) 95.37%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#1a1a1a` | text, border | 841 |
| `#232323` | text, border, background | 726 |
| `#ffffff` | background, text, border | 399 |
| `#f3f3f3` | text, border, background | 196 |
| `#000000` | text, border | 182 |
| `#a8a8a8` | text, border | 42 |
| `#d0e5ff` | background | 12 |
| `#ff0000` | text, border | 8 |
| `#0000ee` | text, border | 4 |
| `#cfcfcf` | background | 3 |
| `#767676` | border | 3 |
| `#75fb6d` | background | 2 |
| `#0034f5` | background | 2 |
| `#ff4545` | background | 1 |
| `#2373f2` | background | 1 |
| `#4f4f4f` | border | 1 |

## Typography

### Font Families

- **Aeroport** — used for body (210 elements)
- **normalidad-ultraextended** — used for all (31 elements)

### Type System

- **Scale ratio** — irregular (10 distinct sizes, no modular ratio fits)
- **Measure** — ~90 characters per line (wide)
- **Fluid type** — none; sizes are fixed per breakpoint

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `display` | 53.3333px / 3.3333rem | 700 | 64px | 2.66667px |
| `h2` | 24.6667px / 1.5417rem | 700 | 30.8333px | 1.23333px |
| `title-1` | 20.6667px / 1.2917rem | 700 | 26.8667px | normal |
| `title-2` | 19px / 1.1875rem | 400 | 28px | normal |
| `title-3` | 16.6667px / 1.0417rem | 700 | 21.6667px | normal |
| `title-4` | 16px / 1rem | 400 | normal | normal |
| `title-5` | 13.3333px / 0.8333rem | 400 | normal | normal |
| `body` | 12.6667px / 0.7917rem | 400 | 18.3667px | normal |
| `body-sm` | 11.3333px / 0.7083rem | 400 | 16.4333px | 0.566667px |
| `micro` | 10px / 0.625rem | 700 | 14.5px | 0.566667px |
| `sm-3` | 0px / 0rem | 400 | 28px | normal |

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 53.3333px | 3.3333rem | 700 | 64px | 2.66667px | div, span, svg, use |
| 24.6667px | 1.5417rem | 700 | 30.8333px | 1.23333px | div, p, h2, h1 |
| 20.6667px | 1.2917rem | 700 | 26.8667px | normal | div, p, strong |
| 19px | 1.1875rem | 400 | 28px | normal | body, div, style, link |
| 16.6667px | 1.0417rem | 700 | 21.6667px | normal | p |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, span, svg, use |
| 12.6667px | 0.7917rem | 400 | 18.3667px | normal | button, svg, use, a |
| 11.3333px | 0.7083rem | 400 | 16.4333px | 0.566667px | button, span, svg, use |
| 10px | 0.625rem | 700 | 14.5px | 0.566667px | span, p, a, strong |
| 0px | 0rem | 400 | 28px | normal | div |

### Heading Scale

```css
h2 { font-size: 24.6667px; font-weight: 700; line-height: 30.8333px; }
```

### Body Text

```css
body { font-size: 12.6667px; font-weight: 400; line-height: 18.3667px; }
```

### Font Weights in Use

`400` (742x), `700` (415x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-5 | 5px | 0.3125rem |
| spacing-8 | 8px | 0.5rem |
| spacing-11 | 11px | 0.6875rem |
| spacing-15 | 15px | 0.9375rem |
| spacing-16 | 16px | 1rem |
| spacing-18 | 18px | 1.125rem |
| spacing-21 | 21px | 1.3125rem |
| spacing-24 | 24px | 1.5rem |
| spacing-32 | 32px | 2rem |
| spacing-43 | 43px | 2.6875rem |
| spacing-53 | 53px | 3.3125rem |
| spacing-80 | 80px | 5rem |
| spacing-91 | 91px | 5.6875rem |
| spacing-171 | 171px | 10.6875rem |
| spacing-187 | 187px | 11.6875rem |
| spacing-280 | 280px | 17.5rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 3px | 1 |
| md | 7px | 1 |
| r11 | 11px | 2 |
| lg | 16px | 24 |
| xl | 21px | 46 |
| r32 | 32px | 21 |
| r37 | 37px | 6 |
| r50 | 50px | 7 |
| full | 60px | 51 |

## CSS Custom Properties

### Other

```css
--m: .5ch;
--16: calc((100vw - var(--15)) / 2);
--17: calc((100vw - var(--15)) / -2);
--18: #323232;
--19: #000;
--1a: rgba(0, 0, 0, .15);
--1b: #fff;
--1c: rgba(255, 255, 255, .9);
--1d: rgba(255, 255, 255, .4);
--1e: rgba(255, 255, 255, .64);
--1f: rgba(255, 255, 255, .46);
--1g: rgba(255, 255, 255, .15);
--1h: rgba(255, 255, 255, .06);
--1i: rgba(255, 255, 255, .08);
--1j: #f3f3f3;
--1k: rgba(243, 243, 243, .8);
--8: #e8e8e8;
--1l: rgba(232, 232, 232, .8);
--b: #cfcfcf;
--1m: rgba(207, 207, 207, .15);
--1n: rgba(207, 207, 207, .48);
--1o: #e1e1e1;
--1p: #a8a8a8;
--1q: rgba(168, 168, 168, .64);
--1r: rgba(127, 127, 127, .06);
--1s: #858585;
--1t: #4f4f4f;
--1u: #2c2c2c;
--1v: rgba(44, 44, 44, .8);
--1w: #232323;
--1x: rgba(35, 35, 35, .64);
--1y: rgba(35, 35, 35, .48);
--1z: rgba(35, 35, 35, .9);
--k: #161616;
--20: rgba(22, 22, 22, .64);
--21: rgba(22, 22, 22, .46);
--22: rgba(22, 22, 22, .8);
--23: rgba(22, 22, 22, .06);
--24: rgba(22, 22, 22, .08);
--25: #000;
--26: #f3f6ff;
--27: #5f82ff;
--28: #3862f6;
--29: rgba(0, 52, 245, .15);
--2a: #1e1f23;
--2b: #002b77;
--2c: rgba(0, 43, 119, .06);
--2d: #f6eefb;
--2e: #d95aff;
--2f: #cc24ff;
--2g: rgba(204, 36, 255, .06);
--2h: rgba(204, 36, 255, .48);
--2i: #261c2c;
--2j: #f0f9f6;
--c: #1edf77;
--2k: #00c85c;
--2l: rgba(0, 200, 92, .06);
--2m: #1c1f1e;
--2n: #f9efef;
--d: #f66;
--2o: #ff4545;
--2p: rgba(255, 69, 69, .06);
--2q: #292121;
--2r: #f6efe3;
--2s: #ff9e2d;
--2t: #ff8a00;
--2u: #27241e;
--2v: #fff5d3;
--2w: #ffdf76;
--2x: #ffd139;
--2y: #fee000;
--2z: #2c281c;
--30: #ecf8ff;
--31: #11a3ff;
--32: rgba(17, 163, 255, .06);
--33: rgba(17, 163, 255, .48);
--34: #ffe0fe;
--35: #f797ff;
--36: #fc7eff;
--37: #f50062;
--38: #44242d;
--39: #d0e5ff;
--3a: #2150ff;
--3b: #0034f5;
--3c: rgba(0, 52, 245, .06);
--3d: rgba(0, 52, 245, .08);
--3e: rgba(0, 52, 245, .48);
--3f: #002ed9;
--3g: rgba(0, 46, 217, .9);
--3h: #002bc9;
--3i: rgba(0, 43, 201, .8);
--3j: #0026b3;
--3k: #fffedb;
--3l: #ffef7a;
--3m: rgba(255, 239, 122, .06);
--3n: #ffe000;
--3o: rgba(255, 224, 0, .06);
--3p: rgba(255, 224, 0, .48);
--3q: #edd000;
--3r: #dfc400;
--3s: rgba(223, 196, 0, .8);
--3t: #ccb300;
--3u: #dbfaff;
--3v: #2d36ff;
--3w: radial-gradient(110.72% 110.72% at 100% 100%, #0cedaa 16.26%, rgba(61, 250, 165, .61) 50.79%, rgba(80, 255, 163, 0) 100%), linear-gradient(199deg, #2d35ff 23.66%, #1780ff 49.64%, #0db5ff 70%, #00bdff 91.06%);
--3x: linear-gradient(113deg, #2d35ff 16.17%, #1780ff 49.14%, #0db5ff 74.28%, #0cedaa 95.37%);
--3y: #fff;
--3z: #f2f7ff;
--40: rgba(242, 247, 255, .8);
--41: #e6edfa;
--42: #deffe3;
--43: #8bffca;
--44: rgba(139, 255, 202, .06);
--45: #00ff8a;
--46: rgba(0, 255, 138, .06);
--47: rgba(0, 255, 138, .48);
--48: #00ec80;
--49: #00e07a;
--4a: rgba(0, 224, 122, .8);
--4b: #00cf70;
--4c: #deffe3;
--4d: #ebfef9;
--4e: rgba(235, 254, 249, .06);
--4f: #00f4ba;
--4g: rgba(0, 244, 186, .06);
--4h: rgba(0, 244, 186, .48);
--4i: #02e8b3;
--4j: #10d5a7;
--4k: rgba(16, 213, 167, .8);
--4l: #08c99c;
--4m: #f5deff;
--4n: #ee7fff;
--4o: rgba(238, 127, 255, .06);
--4p: #de00ff;
--4q: rgba(222, 0, 255, .06);
--4r: rgba(222, 0, 255, .48);
--4s: #cb00e9;
--4t: #b800d3;
--4u: rgba(184, 0, 211, .8);
--4v: #9f00b7;
--4w: #fffedb;
--4x: #ffb9bf;
--4y: rgba(255, 185, 191, .06);
--4z: #fe7f8a;
--50: rgba(254, 127, 138, .06);
--51: rgba(254, 127, 138, .48);
--52: #ef6c77;
--53: #dc5964;
--54: rgba(220, 89, 100, .8);
--55: #cd4e59;
--56: #fff0de;
--57: #ffc05c;
--58: rgba(255, 192, 92, .06);
--59: #ff9c00;
--5a: rgba(255, 156, 0, .06);
--5b: rgba(255, 156, 0, .48);
--5c: #e98e00;
--5d: #d88400;
--5e: rgba(216, 132, 0, .8);
--5f: #c97b00;
--5g: #ffdcea;
--5h: #fb79ad;
--5i: rgba(251, 121, 173, .06);
--5j: #f50062;
--5k: rgba(245, 0, 98, .06);
--5l: rgba(245, 0, 98, .48);
--5m: #e8005d;
--5n: #d90057;
--5o: rgba(217, 0, 87, .8);
--5p: #c80050;
--5q: #ffe6d6;
--5r: #ffac77;
--5s: rgba(255, 172, 119, .06);
--5t: #ff6400;
--5u: rgba(255, 100, 0, .06);
--5v: rgba(255, 100, 0, .48);
--5w: #ef5e00;
--5x: #de5700;
--5y: rgba(222, 87, 0, .8);
--5z: #cd5000;
--60: #cfedff;
--61: #97dcff;
--62: rgba(151, 220, 255, .06);
--63: #42bfff;
--64: rgba(66, 191, 255, .06);
--65: rgba(66, 191, 255, .48);
--66: #33b1f2;
--67: #2bacee;
--68: rgba(43, 172, 238, .8);
--69: #21a1e2;
--6a: #d8dcff;
--6b: #6571d5;
--6c: rgba(101, 113, 213, .06);
--6d: #0013bb;
--6e: rgba(0, 19, 187, .06);
--6f: rgba(0, 19, 187, .48);
--6g: #0011a8;
--6h: #00109a;
--6i: rgba(0, 16, 154, .8);
--6j: #000e8d;
--6k: #fbe9ff;
--6l: #cc24ff;
--6m: url("data:image/svg+xml,%3Csvg preserveAspectRatio='none' viewBox='0 0 210 131' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='url(%23a)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23b)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23c)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23d)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23e)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23f)' d='M0 0h210v131H0z'/%3E%3Cpath fill='url(%23g)' d='M0 0h210v131H0z'/%3E%3Cdefs%3E%3CradialGradient id='b' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(11.166 -364.95 -937.609) scale(474.553 92.2734)'%3E%3Cstop offset='.063' stop-color='%23002BCA'/%3E%3Cstop offset='.506' stop-color='%232721F2' stop-opacity='.9'/%3E%3Cstop offset='1' stop-color='%238F00FF' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='c' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(-9.058 983.175 1065.631) scale(478.041 69.2729)'%3E%3Cstop offset='.365' stop-color='%2300BCFF'/%3E%3Cstop offset='.65' stop-color='%2300E0FF' stop-opacity='.45'/%3E%3Cstop offset='1' stop-color='%230FF' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='d' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(-115.048 122.427 -45.94) scale(186.749 108.415)'%3E%3Cstop stop-color='%23FF8F27'/%3E%3Cstop offset='.998' stop-color='%23FFD84F' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='e' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='matrix(-245.27975 -9.43127 3.04333 -79.14801 161.805 138.008)'%3E%3Cstop offset='.104' stop-color='%2300FFA3'/%3E%3Cstop offset='.495' stop-color='%2300FFF0' stop-opacity='.61'/%3E%3Cstop offset='.732' stop-color='%230FF' stop-opacity='.2'/%3E%3Cstop offset='1' stop-color='%2300F0FF' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='f' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(-168.722 113.427 36.321) scale(146.361 80.282)'%3E%3Cstop stop-color='%23FFD84D'/%3E%3Cstop offset='.684' stop-color='%23FCF618' stop-opacity='.28'/%3E%3Cstop offset='1' stop-color='%23FAFF00' stop-opacity='0'/%3E%3C/radialGradient%3E%3CradialGradient id='g' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='rotate(-168.448 126.065 51.863) scale(195.587 39.104)'%3E%3Cstop stop-color='%2305FF00'/%3E%3Cstop offset='.323' stop-color='%2305FF00'/%3E%3Cstop offset='.66' stop-color='%230F6' stop-opacity='.43'/%3E%3Cstop offset='1' stop-color='%239EFF00' stop-opacity='0'/%3E%3C/radialGradient%3E%3ClinearGradient id='a' x1='126' y1='43.164' x2='103.317' y2='138.402' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%23FF02DC'/%3E%3Cstop offset='.545' stop-color='%23D145F4'/%3E%3Cstop offset='1' stop-color='%2300C3FD'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E");
--6n: #fff;
--6o: #f3f3f3;
--6p: #e8e8e8;
--6q: #d0e5ff;
--6r: #a8deff;
--6s: rgba(168, 222, 255, .06);
--6t: #87d1ff;
--6u: rgba(135, 209, 255, .48);
--6v: #6fc5fa;
--6w: #5bb9f3;
--6x: rgba(91, 185, 243, .8);
--6y: #45aded;
--6z: #89fe00;
--70: #b2ff58;
--71: rgba(178, 255, 88, .06);
--72: #89fe00;
--73: rgba(137, 254, 0, .48);
--74: #82f100;
--75: #79e000;
--76: rgba(121, 224, 0, .8);
--77: #6fce00;
--78: #17faec;
--79: rgba(23, 250, 236, .4);
--7a: #daebff;
--7b: #adceff;
--7c: rgba(173, 206, 255, .06);
--7d: #06f;
--7e: rgba(0, 102, 255, .48);
--7f: #297eff;
--7g: #4f96ff;
--7h: rgba(79, 150, 255, .8);
--7i: #7db1ff;
--7j: #ffd4d4;
--7k: #f00;
--7l: var(--2x);
--7m: var(--28);
--7n: var(--26);
--7o: var(--2f);
--7p: var(--2d);
--7q: var(--2k);
--7r: var(--2j);
--7s: var(--2o);
--7t: var(--2n);
--7u: var(--2x);
--7v: var(--2v);
--7w: var(--2t);
--7x: var(--2r);
--7y: var(--1b);
--7z: var(--30);
--80: var(--31);
--4: var(--22);
--81: var(--1a);
--82: var(--19);
--83: var(--1b);
--9v: #fff;
--9u: #1a1a1a;
--r: calc(32 * .0520833333vw);
--w: calc(calc(108 * .0520833333vw) * 3 + calc(32 * .0520833333vw) * 2);
--12: calc(calc(108 * .0520833333vw) * 9 + calc(32 * .0520833333vw) * 8);
--a: calc(calc(108 * .0520833333vw) * 10 + calc(32 * .0520833333vw) * 9);
--v: calc(calc(108 * .0520833333vw) * 2 + calc(32 * .0520833333vw) * 1);
--z: calc(calc(108 * .0520833333vw) * 6 + calc(32 * .0520833333vw) * 5);
--y: calc(calc(108 * .0520833333vw) * 5 + calc(32 * .0520833333vw) * 4);
--os-viewport-percent: 0;
--11: calc(calc(108 * .0520833333vw) * 8 + calc(32 * .0520833333vw) * 7);
--14: calc(calc(108 * .0520833333vw) * 12 + calc(32 * .0520833333vw) * 11);
--t: calc(108 * .0520833333vw);
--10: calc(calc(108 * .0520833333vw) * 7 + calc(32 * .0520833333vw) * 6);
--os-scroll-direction: 0;
--1: .0520833333vw;
--os-scroll-percent-directional: 0;
--15: calc(calc(108 * .0520833333vw) * 12 + calc(32 * .0520833333vw) * 11);
--q: calc(136 * .0520833333vw);
--13: calc(calc(108 * .0520833333vw) * 11 + calc(32 * .0520833333vw) * 10);
--os-scroll-percent: 0;
--u: calc(calc(108 * .0520833333vw) * 1 + calc(32 * .0520833333vw) * 0);
--x: calc(calc(108 * .0520833333vw) * 4 + calc(32 * .0520833333vw) * 3);
```

### Dependencies

```css
0: --15;
0: --15;
0: --2x;
0: --28;
0: --26;
0: --2f;
0: --2d;
0: --2k;
0: --2j;
0: --2o;
0: --2n;
0: --2x;
0: --2v;
0: --2t;
0: --2r;
0: --1b;
0: --30;
0: --31;
0: --22;
0: --1a;
0: --19;
0: --1b;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| 575px | 575px | max-width |
| sm | 576px | min-width |
| md | 767px | max-width |
| md | 768px | min-width |
| undefined | 991px | max-width |
| undefined | 992px | min-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | min-width |
| xl | 1229px | max-width |
| xl | 1230px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.65, 0.05, 0.36, 1)`, `ease`

**Durations:** `0.3s`, `0.075s`, `0.2s`, `0.5s`, `0.17s`, `0.25s`

### Common Transitions

```css
transition: all;
transition: color 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: opacity 0.3s cubic-bezier(0.65, 0.05, 0.36, 1), transform 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: transform 0.075s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: opacity 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: opacity 0.3s cubic-bezier(0.65, 0.05, 0.36, 1), visibility 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: transform 0.3s ease-in-out;
transition: opacity 0.2s, background-color 0.2s;
transition: width 0.3s cubic-bezier(0.65, 0.05, 0.36, 1), left 0.3s cubic-bezier(0.65, 0.05, 0.36, 1);
transition: transform 0.5s ease-in-out;
```

### Keyframe Animations

**popmechanic-fadeIn**
```css
@keyframes popmechanic-fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**popmechanic-fadeIn**
```css
@keyframes popmechanic-fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**popmechanic-fadeInDown**
```css
@keyframes popmechanic-fadeInDown {
  0% { opacity: 0; transform: translate3d(0px, -100%, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInDown**
```css
@keyframes popmechanic-fadeInDown {
  0% { opacity: 0; transform: translate3d(0px, -100%, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInLeft**
```css
@keyframes popmechanic-fadeInLeft {
  0% { opacity: 0; transform: translate3d(-100%, 0px, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInLeft**
```css
@keyframes popmechanic-fadeInLeft {
  0% { opacity: 0; transform: translate3d(-100%, 0px, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInRight**
```css
@keyframes popmechanic-fadeInRight {
  0% { opacity: 0; transform: translate3d(100%, 0px, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInRight**
```css
@keyframes popmechanic-fadeInRight {
  0% { opacity: 0; transform: translate3d(100%, 0px, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInUp**
```css
@keyframes popmechanic-fadeInUp {
  0% { opacity: 0; transform: translate3d(0px, 100%, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

**popmechanic-fadeInUp**
```css
@keyframes popmechanic-fadeInUp {
  0% { opacity: 0; transform: translate3d(0px, 100%, 0px); }
  100% { opacity: 1; transform: translateZ(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (55 instances)

```css
.buttons {
  background-color: rgb(35, 35, 35);
  color: rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
  padding-top: 16px;
  padding-right: 16px;
  border-radius: 60px;
}
```

### Cards (24 instances)

```css
.cards {
  background-color: rgb(208, 229, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.inputs {
  color: rgb(35, 35, 35);
  border-color: rgb(35, 35, 35);
  border-radius: 10.6667px;
  font-size: 12.6667px;
  padding-top: 16px;
  padding-right: 48px;
}
```

### Links (105 instances)

```css
.links {
  color: rgb(243, 243, 243);
  font-size: 12.6667px;
  font-weight: 700;
}
```

### Navigation (44 instances)

```css
.navigation {
  background-color: rgb(255, 255, 255);
  color: rgb(35, 35, 35);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (1 instances)

```css
.footer {
  background-color: rgb(35, 35, 35);
  color: rgb(26, 26, 26);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 19px;
}
```

### Dropdowns (23 instances)

```css
.dropdowns {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  border-color: rgb(35, 35, 35);
  padding-top: 0px;
}
```

### Badges (1 instances)

```css
.badges {
  background-color: rgb(255, 69, 69);
  color: rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 700;
  padding-top: 1.33333px;
  padding-right: 8px;
  border-radius: 6.66667px 6.66667px 6.66667px 0px;
}
```

### Tabs (10 instances)

```css
.tabs {
  color: rgb(22, 22, 22);
  font-size: 12.6667px;
  font-weight: 700;
  padding-top: 10.6667px;
  padding-right: 16px;
  border-color: rgb(22, 22, 22);
  border-radius: 0px;
}
```

### Accordions (10 instances)

```css
.accordions {
  color: rgb(26, 26, 26);
  font-size: 19px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(26, 26, 26);
}
```

### Switches (1 instances)

```css
.switches {
  border-radius: 0px;
  border-color: rgb(35, 35, 35);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 19px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 5.33333px 10.6667px 5.33333px 10.6667px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 11.3333px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 5.33333px 10.6667px 5.33333px 10.6667px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 11.3333px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 19px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 19px;
  font-weight: 400;
```

### Other — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 19px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(22, 22, 22);
  padding: 1px 6px 1px 6px;
  border-radius: 0px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

### Button — 5 instances, 2 variants

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 26);
  font-size: 19px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 19px;
  font-weight: 400;
```

### Button — 23 instances, 4 variants

**Variant 1** (17 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 10.6667px 16px 10.6667px 16px;
  border-radius: 60px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 2** (1 instance)

```css
  background: rgb(117, 251, 109);
  color: rgb(0, 0, 0);
  padding: 16px 16px 16px 16px;
  border-radius: 60px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 3** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(22, 22, 22);
  padding: 14.6667px 14.6667px 14.6667px 14.6667px;
  border-radius: 60px;
  border: 1px solid rgb(35, 35, 35);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 4** (1 instance)

```css
  background: rgb(0, 52, 245);
  color: rgb(255, 255, 255);
  padding: 16px 16px 16px 16px;
  border-radius: 60px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
```

### Button — 14 instances, 2 variants

**Variant 1** (13 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12.6667px;
  font-weight: 700;
```

### Button — 24 instances, 2 variants

**Variant 1** (19 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 2** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 12.6667px;
  font-weight: 700;
```

### Button — 10 instances, 2 variants

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 2** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(22, 22, 22);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(22, 22, 22);
  font-size: 12.6667px;
  font-weight: 700;
```

### Card — 13 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 26);
  font-size: 19px;
  font-weight: 400;
```

**Variant 2** (12 instances)

```css
  background: rgb(208, 229, 255);
  color: rgb(35, 35, 35);
  padding: 5.33333px 5.33333px 5.33333px 5.33333px;
  border-radius: 21.3333px;
  border: 0px none rgb(35, 35, 35);
  font-size: 19px;
  font-weight: 400;
```

### Button — 9 instances, 1 variant

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 16px 16px 16px 16px;
  border-radius: 21.3333px;
  border: 0px none rgb(26, 26, 26);
  font-size: 19px;
  font-weight: 400;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(207, 207, 207);
  color: rgb(22, 22, 22);
  padding: 0px 0px 0px 0px;
  border-radius: 21.3333px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 12.6667px;
  font-weight: 700;
```

**Variant 2** (1 instance)

```css
  background: rgb(0, 52, 245);
  color: rgb(255, 255, 255);
  padding: 16px 16px 16px 16px;
  border-radius: 60px;
  border: 0px outset rgb(0, 0, 0);
  font-size: 12.6667px;
  font-weight: 700;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(22, 22, 22);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(22, 22, 22);
  font-size: 12.6667px;
  font-weight: 700;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 24.6667px;
  font-weight: 700;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 26);
  font-size: 19px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(35, 35, 35);
  font-size: 24.6667px;
  font-weight: 700;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 26);
  font-size: 12.6667px;
  font-weight: 700;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(26, 26, 26);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(26, 26, 26);
  font-size: 12.6667px;
  font-weight: 700;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(35, 35, 35);
  padding: 16px 48px 16px 16px;
  border-radius: 10.6667px;
  border: 0px none rgb(35, 35, 35);
  font-size: 12.6667px;
  font-weight: 700;
```

## Layout System

**22 grid containers** and **289 flex containers** detected.

### The System

- **Content column** — 1280px wide (full-bleed — no constrained container found), 16px gutters (1% edge density)
  - Widest constrained block inside it: 373px
  - Width ladder: 373px · 912px · 1280px
- **Column system** — 8 columns (canonical page grid)
- **Section rhythm** — 80px vertical padding (ladder: 16px · 21px · 32px · 53px · 80px)
- **Gap scale** — 2.66667px · 5.33333px · 8px · 10.6667px · 16px · 21.3333px · 32px · 53.3333px
- **Fluid layout** — 3 clamp/viewport declarations

```css
.popmechanic-ios-scroll-fix { width: var(--popmechanic-ios-scroll-fix-width, 100vw); }
.r-checkerboard-promo-item-wrapper._own-theme[data-v-d242f9b6]::before { width: 100vw; }
.sro-recording-screen[data-v-1daa2319] { max-width: 100vw; }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1920px | 16px |
| 100% | 0px |
| 373.333px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 8-column | 8x |
| 2-column | 8x |
| 3-column | 4x |
| 12-column | 1x |

### Grid Templates

```css
grid-template-columns: 90.6562px [full-content-start narrow-content-start] 732.438px [narrow-content-end] 366.219px [full-content-end] 90.6562px;
grid-template-columns: 352px 352px 352px;
gap: 21.3333px;
grid-template-columns: 90.6562px [full-content-start narrow-content-start] 732.438px [narrow-content-end] 366.219px [full-content-end] 90.6562px;
grid-template-columns: 90.6562px [full-content-start narrow-content-start] 732.438px [narrow-content-end] 366.219px [full-content-end] 90.6562px;
grid-template-columns: 538.656px 538.672px;
gap: 21.3333px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 104x |
| row/nowrap | 169x |
| row-reverse/nowrap | 3x |
| row/wrap | 11x |
| column-reverse/nowrap | 2x |

**Gap values:** `0px 21.3333px`, `normal 10.6667px`, `normal 16px`, `2.66667px`, `5.33333px`, `8px`, `8px normal`, `8px 16px`, `10.6667px`, `10.6667px normal`, `16px`, `16px 21.3333px`, `16px normal`, `16px 26.6667px`, `21.3333px`, `21.3333px normal`, `32px`, `53.3333px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 83/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 92/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Clean elevation system, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 152 !important rules — prefer specificity over overrides
- 90% of CSS is unused — consider purging
- 10309 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 113deg | 4 | bold |

```css
background: linear-gradient(113deg, rgb(45, 53, 255) 16.17%, rgb(23, 128, 255) 49.14%, rgb(13, 181, 255) 74.28%, rgb(12, 237, 170) 95.37%);
```

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,999 | header.r.-.h.e.a.d.e.r. .r.-.t.h.e.m.e.-.l.i.g.h.t. ._.c.l.i.e.n.t.-.s.i.d.e.-.r.e.a.d.y, nav.r.-.s.e.c.t.i.o.n. .r.-.t.o.p.-.s.p.a.c.i.n.g.-. .r.-.b.o.t.t.o.m.-.s.p.a.c.i.n.g.-. .r.-.t.h.e.m.e.-.v.i.d.e.o.-.s.u.i.t.e. .r.-.f.i.x.e.d.-.m.e.n.u. .f.i.x.e.d.-.m.e.n.u, div.n.o.t.i.f.i.c.a.t.i.o.n.s.-.a.r.e.a. .c.e.n.t.e.r. .n.o.t.i.f.i.c.a.t.i.o.n.-.a.r.e.a. .r.-.t.h.e.m.e.-.d.a.r.k. .h.a.s.-.f.i.x.e.d.-.m.e.n.u.-.b.l.o.c.k |
| sticky | 11,99 | div.r.-.c.a.r.d.s.-.s.c.r.o.l.l.a.b.l.e.-.w.i.t.h.-.c.o.n.t.r.o.l. ._.a.b.s.o.l.u.t.e. .z.o, div.u.0. .v.0. .q.e, footer.a. .r.-.t.h.e.m.e.-.d.a.r.k |
| base | 0,3 | div.b.1. .s.p.l.i.d.e.-.c.a.r.o.u.s.e.l.-.t.r.a.c.k. .s.p.l.i.d.e._._.t.r.a.c.k. .s.p.l.i.d.e._._.t.r.a.c.k.-.-.s.l.i.d.e. .s.p.l.i.d.e._._.t.r.a.c.k.-.-.l.t.r, div.r.-.b.u.t.t.o.n.-.c.o.l.l.e.c.t.i.o.n. .i.y, div.r.-.b.u.t.t.o.n.-.c.o.l.l.e.c.t.i.o.n. .i.y |

## SVG Icons

**14 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 2 |
| sm | 7 |
| md | 1 |
| lg | 2 |
| xl | 2 |

**Icon colors:** `rgb(35, 35, 35)`, `rgb(22, 22, 22)`, `rgb(255, 255, 255)`, `rgb(255, 0, 0)`, `rgb(243, 243, 243)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Normalidad | self-hosted | 700 | normal |
| Aeroport | self-hosted | 300, 400, 700 | normal, italic |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 8 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 7 | objectFit: fill, borderRadius: 50%, shape: circular |

**Aspect ratios:** 16:9 (7x), 1:1 (7x), 3.33:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `75ms` | 75 |
| `sm` | `170ms` | 170 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (101 uses) — `cubic-bezier(0.65, 0.05, 0.36, 1)`
- **ease-in-out** (12 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `marquee1-44886e64` | slide | transform | 1 |
| `marquee2-44886e64` | slide | transform | 1 |

## Component Anatomy

### button — 105 instances

**Slots:** label, icon
**Variants:** primary · secondary
**Sizes:** xl

| variant | count | sample label |
|---|---|---|
| default | 80 | ВИДЕО
ХИТ |
| primary | 20 | Скачать бесплатно |
| secondary | 5 | Купить |

### card — 18 instances

**Slots:** media

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **mac** (2)

### Button Copy Patterns

- "скачать бесплатно" (48×)
- "купить" (23×)
- "скачать бесплатно
купить" (5×)
- "подробнее" (4×)
- "купить со скидкой 80%" (4×)
- "подписаться" (3×)
- "видео
хит" (2×)
- "все программы" (2×)
- "1 месяц
1 год" (2×)
- "скачать бесплатно
версия для mac" (2×)

### Sample Headings

> УДОБНЫЕ ПРОГРАММЫ ДЛЯ КЛАССНОГО КОНТЕНТА
> МОВАВИКА ВИДЕО

> ШАБЛОНЫ ДЛЯ ЛЮБОГО СЛУЧАЯ
> Влоги и соцсети
> Семейные видео
> УДОБНЫЕ ПРОГРАММЫ ДЛЯ КЛАССНОГО КОНТЕНТА
> МОВАВИКА ВИДЕО

> ШАБЛОНЫ ДЛЯ ЛЮБОГО СЛУЧАЯ
> Влоги и соцсети
> Семейные видео

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Movavi → теперь Мовавика — те же удобные программы для работы с видео, фото и аудио — Официальный сайт

## Section Roles

Reading order (top→bottom): nav → nav → nav → content → content → content → content → nav → content → content → hero → hero → content → content → content → hero → feature-grid → content → content → content → content → footer → nav → nav → nav → nav → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | content | УДОБНЫЕ ПРОГРАММЫ ДЛЯ КЛАССНОГО КОНТЕНТА | 0.3 |
| 3 | nav | — | 0.9 |
| 4 | content | — | 0.3 |
| 5 | hero | УДОБНЫЕ ПРОГРАММЫ ДЛЯ КЛАССНОГО КОНТЕНТА | 0.4 |
| 6 | hero | МОВАВИКА ВИДЕО
 | 0.4 |
| 7 | content | ШАБЛОНЫ ДЛЯ ЛЮБОГО СЛУЧАЯ | 0.3 |
| 8 | content | — | 0.3 |
| 9 | content | Влоги и соцсети | 0.3 |
| 10 | content | Семейные видео | 0.3 |
| 11 | content | Работа и бизнес | 0.3 |
| 12 | content | Обучающие видео | 0.3 |
| 13 | content | — | 0.3 |
| 14 | hero | МОВАВИКА ИДЕИ – ЧТОБЫ ВСЕГДА БЫЛО, ЧТО МОНТИРОВАТЬ | 0.4 |
| 15 | feature-grid | ПОНЯТНЫЕ ФУНКЦИИ
ДЛЯ КРАСИВЫХ ВИДЕО | 0.8 |
| 16 | content | — | 0.3 |
| 17 | content | НАС ЛЮБЯТ БОЛЬШЕ 10 МИЛЛИОНОВ ЧЕЛОВЕК | 0.3 |
| 18 | content | — | 0.3 |
| 19 | content | — | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.333 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 60px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.233)
**Counts:** total 15, svg 1, icon 7, screenshot-like 0, photo-like 7
**Dominant aspect:** landscape
**Radius profile on images:** rounded

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Aeroport` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
