# RAMANPATRA Brand Assets

**Status:** v1 (December 2026)
**What this is:** the single source of truth for the website's colors and fonts.
**Companion files:** `product-brief.md`, `website-content-and-structure.md`

---

## 1. Colors

Four colors, built from one seed (hue 77°, lime) on a black base.

| Role | Name | Hex | RGB | HSB |
|---|---|---|---|---|
| Page background | Main | `#12140A` | 18, 20, 10 | 77°, 50%, 8% |
| Deepest layer | Dark shade | `#070804` | 7, 8, 4 | 77°, 50%, 3.06% |
| Text | Light shade | `#C3CFA7` | 195, 207, 167 | 77°, 19.1%, 81% |
| Highlights and buttons | Accent | `#F179F2` | 241, 121, 242 | 299.5°, 50%, 95% |

### How they were made

1. **Main:** black base with hue 77°, saturation 50%, brightness 8%.
2. **Accent:** hue 77° − 137.5° = 299.5°. Brightness 95%.
3. **Light shade:** same hue. Saturation cut by 61.8% (50% × 0.382 = 19.1%). Brightness 81%.
4. **Dark shade:** same hue and saturation. Brightness × 0.382 (8% × 0.382 = 3.06%).

### Where each color goes

| Color | Use it for |
|---|---|
| Main | Page background, nav, most sections |
| Dark shade | Footer, recruiters section, input fields, text on accent buttons |
| Light shade | All text, headings included |
| Accent | Primary buttons, links, one highlighted word in a headline, focus rings, the availability dot, the bold CTA block |

**Extra layers without extra colors:** use the light shade at low opacity.

| Token | Value | Use |
|---|---|---|
| `--text-muted` | light shade at 65% | Captions and secondary text |
| `--surface` | light shade at 6% | Card backgrounds |
| `--border` | light shade at 12% | Borders and dividers |

### Contrast (all pass WCAG AA)

| Pair | Ratio |
|---|---|
| Light on main | 11.33 : 1 |
| Accent on main | 7.75 : 1 |
| Dark on accent | 8.38 : 1 |
| Light at 65% on main | 5.40 : 1 |

Don't drop muted text below 60% opacity.

---

## 2. Fonts

Two families, both from Google Fonts.

| Use | Font | Weights available |
|---|---|---|
| **Headings** (`h1` to `h6`, every kind of heading) | **Archivo Black** | One weight only (400, which is already the black weight) |
| **Body text** (everything else) | **Manrope** | Variable, 200 to 800 |

### Import

One import loads both fonts. Put it at the very top of the main CSS file, before any other rule.

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@200..800&display=swap');
```

Faster alternative: put these three tags in the `<head>` of `index.html` instead of the `@import`.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@200..800&display=swap" rel="stylesheet">
```

Use one or the other, not both.

### Font stacks

```css
--font-heading: 'Archivo Black', 'Arial Black', Impact, sans-serif;
--font-body: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
```

### Manrope weights

| Weight | Name | Use |
|---|---|---|
| 400 | Regular | Body text, captions |
| 500 | Medium | Nav links, labels, form fields |
| 600 | SemiBold | Buttons |
| 700 | Bold | Emphasis inside text |
| 200, 300 | Thin, Light | Avoid. Too thin on a dark background |

### Suggested type scale (a starting point)

| Element | Font | Size | Line height |
|---|---|---|---|
| `h1` | Archivo Black | `clamp(2.5rem, 8vw, 5rem)` | 1.1 |
| `h2` | Archivo Black | `clamp(2rem, 5vw, 3.25rem)` | 1.1 |
| `h3` | Archivo Black | `1.5rem` | 1.15 |
| `h4` | Archivo Black | `1.25rem` | 1.2 |
| `h5` | Archivo Black | `1.125rem` | 1.2 |
| `h6` | Archivo Black | `1rem` | 1.2 |
| Body | Manrope 400 | `1rem` | 1.6 |
| Small and captions | Manrope 400 | `0.875rem` | 1.5 |

---

## 3. Drop-in CSS

Colors and fonts together. Paste this at the top of the main CSS file.

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Manrope:wght@200..800&display=swap');

:root {
  --color-main: #12140A;
  --color-dark: #070804;
  --color-light: #C3CFA7;
  --color-accent: #F179F2;

  --text: var(--color-light);
  --text-muted: rgba(195, 207, 167, 0.65);
  --surface: rgba(195, 207, 167, 0.06);
  --border: rgba(195, 207, 167, 0.12);

  --font-heading: 'Archivo Black', 'Arial Black', Impact, sans-serif;
  --font-body: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

body {
  margin: 0;
  background: var(--color-main);
  color: var(--text);
  font-family: var(--font-body);
  font-weight: 400;
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 400;
  line-height: 1.1;
  color: var(--text);
}
```

**Why `font-weight: 400` on headings:** browsers make headings bold by default. Archivo Black only has one weight, so without this the browser fakes a bolder version and the letters look smeared.

---

## 4. Rules

**Do**

- Use Archivo Black for every heading (`h1` to `h6`) and for big display words, like the three big words in the About section.
- Use Manrope for everything else: paragraphs, nav, buttons, forms, captions.
- Keep headlines mostly lowercase, to match the copy. Archivo Black looks good that way.
- Use the light shade for all text. Use accent for things people should click or notice.
- Use a 2px accent outline for focus states.

**Don't**

- Don't use any other font. If a section still uses another one (for example Clash Display in the About section), switch it to Archivo Black for the big words and Manrope for everything else.
- Don't use Archivo Black for paragraphs, buttons or form fields.
- Don't make headings bold. It's already the heaviest weight.
- Don't use pure `#000000` or `#FFFFFF`.
- Don't add a fifth color. Use opacity tints of the light shade instead.
- Don't put accent text on the light shade. They are too close in brightness to read.
- Don't let accent cover more than about 10% of a screen, except in the bold CTA block.
