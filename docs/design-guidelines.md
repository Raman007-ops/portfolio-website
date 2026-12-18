# RAMANPATRA Website Design Guidelines

**Status:** v1 (December 2026)
**What this is:** the rules every build prompt follows. Read this file first, every time.

---

## 1. Docs to read with this file

| File | What it gives you |
|---|---|
| `product-brief.md` | Goals, audiences, the three offerings, v1 scope |
| `website-content-and-structure.md` | Section order, on-page copy, button map, placeholders |
| `brand-assets.md` | Colors, fonts and the drop-in CSS |
| `design-guidelines.md` | This file: stack, folders, code rules, workflow |

---

## 2. Stack and hard rules

- **Vite + React in JavaScript** (not TypeScript).
- **Plain CSS only. No Tailwind.** That means no `tailwind.config`, no `@tailwind` or `@apply`, and no utility classes (`flex`, `p-4`, `text-xl`) in the JSX.
- **No animation libraries** (no GSAP, no motion or framer). Keep it static. Simple CSS hover and focus states are fine.
- **One CSS file per component or section**, plus one `global.css` for everything shared.

---

## 3. Folder structure

```
<frontend folder>/
├── docs/                       the planning docs (section 1)
└── src/
    ├── assets/                 images, portrait, backgrounds
    ├── components/             shared pieces, one folder each
    │   ├── nav/
    │   │   ├── nav.jsx
    │   │   └── nav.css
    │   └── footer/
    │       ├── footer.jsx
    │       └── footer.css
    ├── sections/               one folder per page section
    │   ├── hero/
    │   │   ├── hero.jsx
    │   │   └── hero.css
    │   ├── about/
    │   ├── what-i-do/
    │   ├── cta/
    │   ├── recruiters/
    │   └── contact/
    ├── styles/
    │   └── global.css          brand tokens, base styles, shared classes
    ├── App.jsx                 puts nav, sections and footer in page order
    └── main.jsx                imports global.css once
```

### Section and component map

| Page part | Folder | Component | Anchor id |
|---|---|---|---|
| Nav | `components/nav` | `Nav` | none |
| Hero | `sections/hero` | `Hero` | `#top` |
| About | `sections/about` | `About` | `#about` |
| What I do for you | `sections/what-i-do` | `WhatIDo` | `#what-i-do` |
| Bold CTA | `sections/cta` | `Cta` | `#lets-build` |
| For recruiters | `sections/recruiters` | `Recruiters` | `#recruiters` |
| Contact | `sections/contact` | `Contact` | `#contact` |
| Footer | `components/footer` | `Footer` | none |

### Folder rules

- Every folder holds its own `.jsx` and `.css`, both named after the folder (`hero/hero.jsx`, `hero/hero.css`).
- Folder and file names are lowercase, with dashes for spaces (`what-i-do`). Component functions are PascalCase with a default export.
- A `.jsx` imports its own `.css` (`import './hero.css'`). Nothing else imports that CSS file.
- Anything used by two or more sections (a button, a section heading block) goes in `components/`, one folder each. Never copy it.
- Any file that already exists under another name (for example `aboutSection.jsx` or `heroSection.css`) is renamed to this pattern when that section is refactored.
- Page copy comes from `website-content-and-structure.md`.

---

## 4. Code rules: optimal and less code

Always write the smallest code that does the job well.

**CSS**

- Every color and font comes from a CSS variable. Never write the same value twice.
- Mobile-first: base styles are for phones, then add `min-width` media queries only where the layout truly changes. Usually one breakpoint is enough.
- Prefer grid and flex. Use `clamp()` for fluid font sizes and spacing instead of piling up breakpoints.
- Prefix class names with the section name in lowercase with dashes (`.hero`, `.hero-title`, `.hero-actions`), so styles never collide.
- Shared styles (container width, buttons, spacing variables) live in `global.css`, defined once and reused. If two sections need the same rule, move it there.
- No unused rules, no commented-out code, no `!important`.

**JSX**

- Semantic HTML: `section`, `nav`, `footer`, `h1` to `h6`, `button`, `a`. No div soup, and no wrapper element without a reason.
- Repeated items come from a data array and `.map()` (for example the three product cards), not copy-paste.
- No inline styles, unless a value is truly dynamic.
- No unused imports, props or state. One job per component.
- Don't add a library for something CSS or plain React can do.
- Basics every time: alt text on images, a label on every form field, visible focus states.

---

## 5. Brand rules

These apply everywhere, in every section. Full details are in `brand-assets.md`.

| Rule | How |
|---|---|
| Colors | Only through variables: `--color-main`, `--color-dark`, `--color-light`, `--color-accent`, `--text-muted`, `--surface`, `--border`. No hex or rgb in a section's CSS. |
| Fonts | Only through `--font-heading` and `--font-body`. Headings (`h1` to `h6`) are set once in `global.css` as Archivo Black, weight 400. Section CSS never sets a heading font again. |
| Accent | About 10% of any screen. The bold CTA block is the one place it can take over. |
| New colors | None. For extra layers, use the opacity tints of the light shade. |
| Copy | Casual, short, mostly lowercase, as written in the content doc. Never rewrite it in a corporate tone. |

---

## 6. Design principles

- **Short, minimal, aesthetic, built to convert.**
- One idea and one clear action per section.
- Big type and lots of space. Let the dark background breathe.
- Clear hierarchy: heading, then one line, then the action.
- Design the phone layout first.
- Keep spacing and corner radius consistent across all sections.
- The accent is the only loud thing. It marks what to click or notice.
- A little personality in the copy, but never at the cost of clarity.

---

## 7. Reference photos

Every section prompt comes with one or more reference photos.

- **Look at the photos before writing any code.**
- **Take from them:** layout, composition, spacing, proportions, hierarchy and mood.
- **Don't take from them:** colors, fonts, copy, logos or images. Brand assets and the content doc always win.
- Map any color in a photo to the nearest brand color.
- If a photo conflicts with a rule in these docs, follow the docs and say so in one line.
- If a section prompt comes without a photo, ask for one before building.

---

## 8. Workflow

### Stage 1: first draft, in one prompt

Build the whole one-page website in a single prompt: nav, all six sections, footer.

- Follow the folder structure in section 3.
- Create `global.css` first, from the drop-in CSS in `brand-assets.md`.
- Use the section order, copy and button map from the content doc.
- The design can be rough at this stage. The structure, brand colors, fonts and anchors must be right.

### Stage 2: refactor, one section at a time

Refactor in multiple steps, **one section per prompt**, in page order:

1. Hero
2. About
3. What I do for you
4. Bold CTA
5. For recruiters
6. Contact
7. Nav
8. Footer

For each section:

- The prompt includes the reference photo for that section.
- Only that section's folder changes. Touch `global.css` only if a shared style is truly needed.
- Finish and check the section before starting the next one.
- Never refactor two sections in one prompt.

### Section prompt template

```
Section: <name>   (folder: src/sections/<name>/)
Reference: <attached photo(s)>
Read first: docs/design-guidelines.md, docs/brand-assets.md, docs/website-content-and-structure.md
Task: refactor this section only, to match the reference.
Rules: brand variables only, plain CSS, no Tailwind, keep the code short.
Don't touch: any other section.
```

### Done checklist (per section)

- [ ] Layout matches the reference photo
- [ ] Only brand variables used (no hex or rgb)
- [ ] Copy matches the content doc
- [ ] Looks right on a phone first, then on desktop
- [ ] No Tailwind, no unused code, no duplicated styles
- [ ] Files named `<folder>/<folder>.jsx` and `.css`, with the CSS imported by its own `.jsx`
- [ ] Page builds with no console errors
