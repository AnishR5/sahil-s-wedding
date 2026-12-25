# Vedika & Sahil: wedding invitation

A one-page, mobile-first wedding invitation: a sealed envelope opens into the
invitation card, then one illustrated page per event, then the venue.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Tip: a link with a section hash skips the envelope, e.g. `/#engagement`, `/#venue`.

## The four invitations

| Route | Who gets it | Opens on |
|---|---|---|
| `/` | Guests invited to everything, in English | the envelope |
| `/hi` | The same, in Hindi | the envelope |
| `/varmala` | Guests invited to the Shubh Arambh (Varmala) only, in English | two 3D garlands |
| `/hi/varmala` | The same, in Hindi | two 3D garlands |

The Shubh Arambh (Varmala-only) invitation has its own look, ivory silk instead of the
main invite's maroon: two garlands, marigold and rose with jasmine, float in real 3D
(three.js, built in code in `components/varmala/`, loaded on these routes only). Opening
it joins them into one wreath framing the names; the date, muhurat and venue sit
beneath, then the venue page and the closing line. Without WebGL a drawn gold oval
stands in for the wreath. Each route has its own page title and link preview.
(`ScrollInvitation.tsx`, the earlier scroll design, is no longer used.)

All wording lives in `lib/strings.ts` (English and Hindi side by side). The Hindi
link previews can't be typeset by the preview renderer (it can't join Devanagari
letters), so their lines are pre-rendered: after changing Hindi wording that a preview
uses, run `python3 scripts/og-hindi.py` (macOS) and rebuild.

## Where things live

| To change… | Edit |
|---|---|
| Wording, in English and Hindi (names, dates, event titles and times, labels) | `lib/strings.ts` |
| Page titles and link-preview descriptions per route | `lib/site-meta.ts` |
| Maps link, address, year, music path | `lib/config.ts` |
| Events (titles, times, order, optional dress code / sub-venue / note) | `lib/events.ts` |
| Which artwork each section uses | `lib/assets.ts` |
| Colours, fonts, motion rules | `app/globals.css`, `DESIGN.md` |

All text is HTML: nothing factual is baked into an image.

Placeholders still open (each marked `TODO`):

- `WEDDING_YEAR` is `null`, so no year is shown anywhere. Set it to show the year.
- `VENUE.address` is `null`, so the Venue page shows "Full address to be added".
- The venue is The Silk Routee Resort and Spa, Manchar. The map embed uses the resort's
  coordinates from the client's Google Maps link, so the pin lands on it exactly.
- Music: `public/audio/theme.mp3` is the client's chosen song, "Mangal Rang", trimmed
  to start at 0:48 of the original. On the full invitations only, it starts when the
  guest taps Open invitation (fading in) and the music button pauses it. Check the song's licence before the site goes out
  widely: it is a commercial recording.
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
| `12-card-monogram` | The invitation card, from the client's own mockup (705px wide): wording and scroll cue painted out by `scripts/card2-clean.py`; keeps the floral border, gold corner filigree and the S V monogram with its peacock and procession. `scripts/card-widen.py` makes three wider versions (`-w782`, `-w858`, `-w935`: more garland and paper, nothing stretched) so the card fills phone screens; the page picks the nearest. Re-run it if the card art changes. | Rendered. |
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
