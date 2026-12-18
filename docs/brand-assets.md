# RAMANPATRA Brand Assets

**Status:** v1, black and white palette (December 2026)
**What this is:** the single source of truth for the website's colors and fonts.
**Companion files:** `product-brief.md`, `website-content-and-structure.md`, `design-guidelines.md`

---

## 1. Colors

Four colors, all neutral grays. Built from the brand formula with the color removed (saturation 0%, so hue has no effect).

| Role | Name | Hex | RGB | Brightness |
|---|---|---|---|---|
| Page background | Main | `#141414` | 20, 20, 20 | 8% |
| Deepest layer | Dark shade | `#080808` | 8, 8, 8 | 3.06% |
| Text | Light shade | `#CFCFCF` | 207, 207, 207 | 81% |
| Highlights and buttons | Accent | `#F2F2F2` | 242, 242, 242 | 95% |

### How they were made

1. **Main:** black base, saturation 0%, brightness 8%.
2. **Accent:** brightness 95%. (The hue rotation of 137.5° has no effect without color.)
3. **Light shade:** brightness 81%. (Saturation cut by 61.8% of 0% is still 0%.)
4. **Dark shade:** brightness × 0.382 (8% × 0.382 = 3.06%).

### Where each color goes

| Color | Use it for |
|---|---|
| Main | Page background, nav, most sections |
| Dark shade | Footer, recruiters section, input fields, text on accent buttons |
| Light shade | All body text and headings |
| Accent | Filled primary buttons, key words, the availability dot, focus rings, the bold CTA block |

**Extra layers without extra colors:** use the light shade at low opacity.

| Token | Value | Use |
|---|---|---|
| `--text-muted` | light shade at 65% | Captions and secondary text |
| `--surface` | light shade at 6% | Card backgrounds |
| `--border` | light shade at 12% | Borders and dividers |

### Contrast (all pass WCAG AA)

| Pair | Ratio |
|---|---|
| Light on main | 11.82 : 1 |
| Accent on main | 16.46 : 1 |
| Dark on accent | 17.89 : 1 |
| Light at 65% on main | 5.62 : 1 |

Don't drop muted text below 60% opacity.

### Making the accent stand out

The accent is only slightly brighter than the light shade (1.39 : 1), so it works through brightness, not color. To make it noticeable:

- **Dim the surroundings.** Around a highlighted word or phrase, set the rest of the text in `--text-muted` and the highlight in `--color-accent`.
- **Use fills.** A filled accent button or block stands out more than accent-colored text.
- **Add weight or an underline** to a highlighted word when dimming is not possible.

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
  --color-main: #141414;
  --color-dark: #080808;
  --color-light: #CFCFCF;
  --color-accent: #F2F2F2;

  --text: var(--color-light);
  --text-muted: rgba(207, 207, 207, 0.65);
  --surface: rgba(207, 207, 207, 0.06);
  --border: rgba(207, 207, 207, 0.12);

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
- Use the light shade for body text. Use accent for things people should click or notice.
- Use a 2px accent outline for focus states.

**Don't**

- Don't use any other font. If a section still uses another one (for example Clash Display in the About section), switch it to Archivo Black for the big words and Manrope for everything else.
- Don't use Archivo Black for paragraphs, buttons or form fields.
- Don't make headings bold. It's already the heaviest weight.
- Don't use pure `#000000` or `#FFFFFF`.
- Don't add a fifth color, and don't add any hue. Use opacity tints of the light shade for extra layers.
- Don't rely on accent text color alone to mark emphasis next to light text. They are too close in brightness. See "Making the accent stand out" in section 1.
- Don't put accent text on the light shade, or light text on the accent. They are too close to read.
- Don't let accent fills cover more than about 10% of a screen, except in the bold CTA block.
