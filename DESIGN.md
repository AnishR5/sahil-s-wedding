# Design system: Vedika & Sahil invitation

One printed invitation suite, seven pieces of art from different sources. What holds
them together is everything that is *not* the art: paper, type, the arch, spacing and
one way of moving.

## Palette tokens (`app/globals.css`, `@theme`)

| Token | Value | Use |
|---|---|---|
| `paper` | `#FBF5E9` | base of every page |
| `parchment` | `#F3E7D2` | secondary paper, card windows |
| `gold` | `#B8893B` | lines, dividers, arch outlines |
| `gold-soft` | `#D9B46A` | gold highlights, gold on dark |
| `ink` | `#4A2E2A` | body and heading text on light art |
| `maroon` | `#7A2E3A` | emphasis, event names |
| `ivory` | `#FFF8EC` | text on dark art (Sangeet) |

Section accents are sampled from the art and live next to each event in `lib/events.ts`
(`palette.wash`, `palette.accent`). They tint the desktop side extensions, the day label
and small details, never the main text, so text contrast stays the same everywhere.

Sampled from the art: Engagement arch cream `#F0E0C8`, horizon glow `#F7D1AE`,
lehenga rose `#9B4A49`; seal lotus maroon `#6E1423` and pink `#B8455F`; card frame sage `#9A9B74`.

## Type (3 families, `next/font/google`)

- **Cormorant Garamond** (500/600, italic): names, event names, dates, times. The
  high-contrast serif of the monogram and the card names.
- **Pinyon Script**: one short accent line per page at most ("Together with their families").
- **Jost** (400/500): small tracked capitals (Day 1, labels) and the venue line. Clear on a phone.

Scale (mobile → desktop, all `clamp`): names 3.4–5rem, event name 2.5–3.6rem,
time 1.6–2rem, date 1.25–1.5rem, venue / body 1.0625rem (17px), labels 0.8125rem caps
with 0.22em tracking (labels are the only text under 16px, and they are uppercase and short).

## Spacing

4px base. Text blocks use 8 / 12 / 20 / 32 / 48. Every text block is centred, one column,
max ~22ch for headings, ~30ch for lines.

## The arch

`lib/arch.ts` generates one cusped (multifoil) arch: straight jambs, then four lobes a
side that climb to a small pointed crown. It takes a width and height so the lobes stay
circular at any aspect. The same generator draws:
the card window, the map frame on the Venue page, the Phere mandap, the menu overlay
and the arch-shaped menu button. Art that already has its own arch (Engagement, Mayra)
keeps it; the text block there sits inside the painted arch.

Outline style: two gold lines, 1.5px and 0.75px, 5px apart.

## Text over art

Each art piece is rendered inside an **art stage**: a box that always has the art's
aspect ratio, scaled to cover the section and anchored bottom-centre. Overlays (text,
lanterns, glows) are placed in % of that stage, so they stay locked to the painting at
every screen size. The section height is capped so cover-cropping never removes more
than ~7% from each side (lanterns and peacocks stay visible on tall phones).

On desktop the stage is a tall panel (full height, art aspect) in the centre; the sides
get a wash from a 36px pre-blurred copy of the same art, the paper grain and a vignette.

## Motion

- Ease: `[0.22, 1, 0.36, 1]` (soft out). Durations 0.6–1.2s for reveals, 4–9s loops for idle sway.
- Text: one staggered fade-up per block (12px, 0.09s stagger), once, when ~35% in view.
- One or two signature loops per page (sway, flicker, float). Only `transform` and `opacity`.
- Sway is pendulum-like: rotate around the hanging point, ±0.6–1.6°, different
  periods per object so they never move in step.
- `prefers-reduced-motion`: no envelope choreography (fade to the card), no sway, no
  parallax, no floating; text simply fades.
