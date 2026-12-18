# Ink & Signal — design system

Portfolio design direction: **A · Ink & Signal**. Warm paper, near-black ink, one
vermilion signal colour. Editorial rather than decorative: large serif type, thin rules,
generous space, no glass, gradients, violet or soft shadows.

## Layers

```
primitives (raw hex)  →  semantic aliases (purpose)  →  component tokens
app/assets/css/tokens.css
```

Components use semantic tokens or Tailwind utilities generated from them
(`bg-page`, `text-ink`, `border-rule`, `text-signal`); raw hex values belong in
`tokens.css` only.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--page` | `#f5f2ea` | page ground |
| `--surface` | `#fbfaf5` | cards, fields |
| `--surface-muted` | `#eae4d6` | quiet fills, hover rows |
| `--ink` | `#16150f` | text, dark bands |
| `--ink-muted` | `#5e594e` | secondary text (6.2:1 on page) |
| `--rule` | `#d9d2c3` | hairlines and borders |
| `--signal` | `#bf3a14` | accents, links, focus (4.9:1 on page) |
| `--signal-bright` | `#d94a1e` | large decoration only |
| `--signal-soft` | `#f6dfd4` | tags, selected rows |
| `--danger` | `#a01f1f` | errors (6.9:1 on page) |
| `--success` | `#1e5b3a` | confirmations |

Text on `--signal` bands is `--paper-50` (4.9:1). Never put muted text on the signal band.

## Type

| Role | Family | Size |
| --- | --- | --- |
| Display / h1 | Instrument Serif + Noto Serif Lao | `clamp(3.5rem, 9vw, 7.5rem)` |
| Headline / h2 | Instrument Serif + Noto Serif Lao | `clamp(2.5rem, 5.5vw, 4.5rem)` |
| Title / h3 | Instrument Serif + Noto Serif Lao | `clamp(1.75rem, 3vw, 2.5rem)` |
| Body | Public Sans + Noto Sans Lao Looped | 16–17px, 1.65 |
| Lead | Public Sans + Noto Sans Lao Looped | 18–22px |
| Label | IBM Plex Mono | 11px, 0.16em tracking |

Lao script disables uppercase and tight negative tracking (`:lang(lo)` rules in
`base.css`). Fonts are self-hosted through `@nuxt/fonts`.

## Space and shape

- Wrap: `78rem` max, `clamp(1.25rem, 4vw, 3rem)` side padding.
- Radii: 2–4px. No pill buttons, no rounded cards larger than 4px.
- Borders: 1px `--rule`; dark bands use ink ground.
- Spacing follows a 4px base; sections use `clamp(4rem, 9vw, 7rem)` vertical padding.

## Components

| Class | Notes |
| --- | --- |
| `.btn` + `.btn-primary` | ink fill; signal hover; 44px min height |
| `.btn-secondary` | 1px ink outline; inverts on hover |
| `.btn-ghost` | quiet surface hover |
| `.field-input` | surface fill, rule border, ink focus |
| `.eyebrow` | mono label above section headings |
| `.badge` / `.badge-signal` | tech tags and status |
| `.card` | surface + rule, 3px radius |
| `.band-ink` / `.band-signal` | full-bleed dark / signal bands |
| `.link` / `.link-draw` | signal underline; drawn underline on hover |

## Motion

- Hero enters once on load (`.enter`, 700ms, 60ms stagger).
- Links draw a 1px underline; buttons press 1px; arrows shift 4px on row hover.
- No scroll-triggered fades, parallax, tilt or auto-carousels.
- `prefers-reduced-motion` removes animation and smooth scrolling.

## Rules

- One section per screen at 1440×900; hero fills the first screen.
- Equal left and right content edges; no sideways scroll at 320px.
- No caption under images; alt text only.
- No placeholder images passed off as real work.
- Contrast: body text ≥ 4.5:1; large display ≥ 3:1; focus ring always visible.
- Lao and English share the same layout; no language-specific hacks beyond tracking.
