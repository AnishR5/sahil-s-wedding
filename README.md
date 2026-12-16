# Vedika & Sahil: wedding invitation

A one-page, mobile-first wedding invitation: a sealed envelope opens into the
invitation card, then one illustrated page per event, then the venue.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Tip: a link with a section hash skips the envelope, e.g. `/#engagement`, `/#venue`.

## Where things live

| To change… | Edit |
|---|---|
| Names, dates, venue, address, maps link, year, music path | `lib/config.ts` |
| Events (titles, times, order, optional dress code / sub-venue / note) | `lib/events.ts` |
| Which artwork each section uses | `lib/assets.ts` |
| Colours, fonts, motion rules | `app/globals.css`, `DESIGN.md` |

All text is HTML: nothing factual is baked into an image.

Placeholders still open (each marked `TODO`):

- `WEDDING_YEAR` is `null`, so no year is shown anywhere. Set it to show the year.
- `VENUE.address` is `null`, so the Venue page shows "Full address to be added".
- The venue is The Silk Routee Resort and Spa, Manchar. The map embed uses the resort's
  coordinates from the client's Google Maps link, so the pin lands on it exactly.
- `MUSIC_SRC` points to `public/audio/theme.mp3`, which does not exist yet. Until it
  does, the music button stays hidden. Add an mp3 there and it appears (music is off
  until the guest taps it).
- `SITE.url` is the live address, https://sahil-vedika-invitation.vercel.app (Vercel).
  Link previews (WhatsApp, iMessage) use it to find the share image; change it if the
  site moves to its own domain.

Names are shown bride first ("Vedika & Sahil"); the order comes from `PARTNERS` and
`COUPLE.displayNames` in `lib/config.ts`.

The Phere page uses the client's chosen reference illustration (`art-src/ref-phere.jpg`)
as its art. `scripts/phere-clean.py` paints its sample wording out of the sky, and also
paints out the four rose garlands, which come back as swaying layers
(`scripts/cut-layers.py`). The artist's two "Designed by @illustrationpalette" credits
are painted out too; the client confirmed the artist, a friend, gave permission.

## Artwork and clearance ⚠️

The approved reference images are used as section art. **Before the site goes live,
confirm you have the right to use each one, or replace it** (swap the path in `lib/assets.ts`):

| File | Source | Status |
|---|---|---|
| `01-seal-crest` | Reference crest (shows "HM") | **Not rendered.** |
| `09-seal` | The couple's seal, supplied by the client: "SV" monogram, "SAHIL & VEDIKA" (groom first, as supplied) | Rendered on the envelope, menu, footer and share image. Cut round by `scripts/cut-seal.py` into `public/illustrations/09-seal.webp` and `art-src/9-seal-og.png`. |
| `10-phere` | Third-party illustration supplied by the client (736px wide, so slightly soft on large screens). Sample wording and the artist's credits painted out, with the artist's permission. | Rendered. Needs clearance, ideally a full-resolution file from the artist. |
| `11-card-floral` | The invitation card: a floral stationery design by a designer friend of the client, used with their permission (732px wide). Sample wording painted out and the card cut into top, repeating middle and bottom slices by `scripts/card-clean.py`, so it stretches to a phone screen. | Rendered. A larger file from the designer would make it sharper. |
| `02-card-reference` | Invitation template sample (sample names baked in) | **Not rendered.** The card is rebuilt in SVG/CSS. |
| `03-engagement` | Third-party illustration | Rendered. Needs clearance. |
| `04-haldi` | Third-party illustration (right edge cropped in the original) | Rendered. Needs clearance. |
| `05-sangeet` | Third-party illustration | Rendered. Needs clearance. |
| `06-varmala` | Template sample (sample text baked in; only 281px wide) | **Not rendered.** Replaced by `08-varmala`. |
| `07-mayra` | Third-party illustration (screenshot magnifier painted out) | Rendered. Needs clearance. |
| `08-varmala` | Third-party illustration supplied by the couple (screenshot magnifier painted out; 736px wide, so slightly soft on large screens). **The artist's signature is visible across the bottom of the lehenga and has deliberately been left in.** | Rendered. Needs clearance, ideally a full-resolution file from the artist. |

### Image pipeline

Originals live in `art-src/` (not served). `npm run images` crops the grey letterbox bars,
resizes to ≤1200px wide and writes WebP to `public/illustrations/`, plus a 36px
pre-blurred "ambient" copy used for the desktop side extensions. `next/image` then
serves AVIF/WebP at the right size.

`python3 scripts/cut-layers.py` cuts animatable layers (Engagement lanterns and tassel,
Haldi strings, bell charm and birdcage, Mayra lotuses, Varmala jasmine strings) into `public/illustrations/layers/` and prints their position in % of
the art, which goes into `lib/assets.ts`. It needs Pillow and NumPy.

`art-src/7-clean.png` is the Mayra art with the screenshot's magnifier button replaced by
a copy of the repeating balustrade from the same image.

## Build status

- **Phase 1 (done):** envelope + S & V seal, opening animation, invitation card,
  Engagement, Venue, closing footer.
- **Phase 2 (done):** Haldi, Sangeet, Varmala, Mayra, Phere.
- **Phase 3 (done):** floating menu with the Day 1 / Day 2 timeline (plus a timeline
  rail on wide screens), music toggle, share image, favicon and home-screen icon.

The share image (`app/opengraph-image.tsx`) and icons (`app/icon.tsx`,
`app/apple-icon.tsx`) are drawn at build time from the site's own seal, fonts and
colours, so they update when names or dates change in `lib/config.ts`. The build
fetches the fonts from Google Fonts, as `next/font` already does.
