# Obsidian & Volt — design system

Portfolio design direction: **Obsidian & Volt**. Obsidian ground, bright ink, one
electric-volt signal colour. Visual-first rather than decorative: bold display type,
borderless surfaces separated by tone, generous space, rounded panels and a restrained
volt glow on interaction.

## Layers

```
primitives (raw hex)  →  semantic aliases (purpose)  →  component tokens
app/assets/css/tokens.css
```

Components use semantic tokens or Tailwind utilities generated from them
(`bg-page`, `text-ink`, `bg-surface`, `text-signal`); raw hex values belong in
`tokens.css` only, including brand-mark gradients.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--page` | `#07080a` | page ground |
| `--surface` | `#12151d` | cards, panels (16.6:1 with `--ink`) |
| `--surface-muted` | `#1a1f2b` | quiet fills, hover rows |
| `--ink` | `#f3f4f6` | primary text |
| `--ink-muted` | `#9ca3af` | secondary text (7.9:1 on page, 7.2:1 on surface) |
| `--ink-subtle` | `--ink-300` (`#8e95a3`) | tertiary metadata (6.7:1 on page, 6.1:1 on surface) |
| `--rule` | `rgba(255,255,255,0.09)` | dividers, input borders (never card outlines) |
| `--signal` | `#d4ff3f` | accents, links, focus (17.3:1 on page) |
| `--signal-strong` | `#e4ff7a` | hover accents |
| `--signal-bright` | `#b8e61e` | large decoration only |
| `--signal-soft` | `rgba(212,255,63,0.12)` | tags, selected rows, focus halo |
| `--signal-glow` / `--signal-glow-strong` | `rgba(212,255,63,0.22)` / `0.5` | hover and marker glows |
| `--accent-cyan` | `#38bdf8` | sparing secondary highlight |
| `--danger` | `#f87171` | errors (7.2:1 on page) |
| `--success` | `#4ade80` | confirmations (11.5:1 on page) |

Text on `--signal` fills is `--page` (17.3:1). Never put muted text on a signal fill.

## Type

| Role | Family | Size |
| --- | --- | --- |
| Display / h1 | Syne + Noto Sans Lao Looped | `clamp(3rem, 7.5vw, 6.25rem)` |
| Headline / h2 | Syne + Noto Sans Lao Looped | `clamp(2.125rem, 4.5vw, 3.75rem)` |
| Title / h3 | Syne + Noto Sans Lao Looped | `clamp(1.375rem, 2.5vw, 2rem)` |
| Body | Plus Jakarta Sans + Noto Sans Lao Looped | 16px, 1.65 |
| Lead | Plus Jakarta Sans + Noto Sans Lao Looped | `clamp(1.0625rem, 1.5vw, 1.25rem)` |
| Label | JetBrains Mono | 12px minimum, 0.1em tracking |

No micro-type below 12px on the public site. Lao script disables uppercase and tight
negative tracking (`:lang(lo)` rules in `base.css`). Fonts are self-hosted through
`@nuxt/fonts`.

## Space and shape

- Wrap: `82rem` max, `clamp(1.25rem, 4vw, 3rem)` side padding.
- Radii: `8px` (xs), `14px` (sm), `20px` (md); cards use `rounded-3xl` (24px) or
  `rounded-2xl` (16px) via Tailwind. Buttons and badges are pills.
- Borderless surfaces: separate layers with tone (`--page` → `--surface` →
  `--surface-muted`) and a subtle inset top highlight, not card outlines.
- Spacing follows a 4px base; sections use generous vertical padding (`py-20 sm:py-28`).

## Components

| Class | Notes |
| --- | --- |
| `.btn` + `.btn-primary` | signal fill, pill; volt glow on hover; 46px min height |
| `.btn-secondary` | translucent glass fill, blur; brightens on hover |
| `.btn-ghost` | quiet surface hover |
| `.btn-inverse` | signal fill for dark bands; page-coloured text |
| `.field-label` / `.field-input` | label + obsidian field with signal focus ring |
| `.eyebrow` | mono label above section headings (12px, 0.1em) |
| `.badge` / `.badge-signal` | tech tags and status |
| `.card` | surface fill, radius token, rule outline (admin/utility only) |
| `.band-ink` / `.band-signal` | full-width surface panels |
| `.link` / `.link-draw` | signal underline; drawn underline on hover |

## Motion

- Hero enters once on load (`.enter`, 700ms, 60ms stagger).
- `BrandStage` 2.5D tilt follows the pointer with a composited transform; disabled
  under `prefers-reduced-motion`.
- Cards lift 4px and brighten on hover; the timeline marker carries a volt glow.
- Links draw a 1.5px underline; buttons press to 0.98; arrows shift 4px on row hover.
- Timeline images open in a click-to-close lightbox (Escape closes).
- No auto-carousels; `prefers-reduced-motion` removes animation and smooth scrolling.

## Rules

- One section per screen at 1440×900; hero fills the first screen.
- Equal left and right content edges; no sideways scroll at 320px.
- No caption under images; localised alt text only.
- No placeholder stock images passed off as real work or as the profile avatar.
- Contrast: body text ≥ 4.5:1; large display ≥ 3:1; focus ring always visible.
- Lao and English share the same layout; no language-specific hacks beyond tracking.
