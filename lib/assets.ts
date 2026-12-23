/**
 * Section id → artwork. Swap a path here to drop in cleaned or licensed art;
 * components never hard-code image paths.
 *
 * `width`/`height` are the real pixel size of the file (keeps next/image from
 * guessing and fixes the aspect ratio of the art stage).
 * Layers are boxes in % of the art, cut by scripts/cut-layers.py.
 */

export type ArtLayer = {
  src: string;
  /** % of the art box */
  left: number;
  top: number;
  width: number;
  height: number;
};

export type SectionArt = {
  src: string;
  /** tiny pre-blurred copy used to tint the desktop side extensions */
  ambient?: string;
  width: number;
  height: number;
  alt: string;
  /** third-party/template art that must be cleared or replaced before going live */
  needsClearance: boolean;
  layers?: Record<string, ArtLayer>;
};

export const ART = {
  "03-engagement": {
    src: "/illustrations/03-engagement.webp",
    ambient: "/illustrations/03-engagement-ambient.webp",
    width: 1125,
    height: 1844,
    alt: "A painted terrace at sunset: a cusped gold arch hung with lanterns and flower garlands, peacocks on either side, and a couple exchanging rings beside a lake with a palace on the far shore.",
    needsClearance: true,
    layers: {
      lanternLeft: { src: "/illustrations/layers/03-lantern-left.webp", left: 3.91, top: 7.48, width: 9.42, height: 15.94 },
      lanternRight: { src: "/illustrations/layers/03-lantern-right.webp", left: 90.31, top: 7.38, width: 9.42, height: 16.81 },
      ornament: { src: "/illustrations/layers/03-ornament.webp", left: 46.76, top: 3.25, width: 7.11, height: 9.33 },
    },
  },
  "04-haldi": {
    src: "/illustrations/04-haldi.webp",
    ambient: "/illustrations/04-haldi-ambient.webp",
    width: 1103,
    height: 1833,
    alt: "A sunny haldi courtyard on cream paper: a yellow drape, marigold strings and a flower-filled birdcage above, and a laughing couple smearing turmeric beneath an embroidered umbrella.",
    needsClearance: true,
    layers: {
      marigoldLong: { src: "/illustrations/layers/04-marigold-long.webp", left: 27.02, top: 0.98, width: 6.89, height: 17.24 },
      beadString: { src: "/illustrations/layers/04-bead-string.webp", left: 33.0, top: 0.98, width: 5.62, height: 12.0 },
      marigoldShort: { src: "/illustrations/layers/04-marigold-short.webp", left: 44.06, top: 0, width: 5.62, height: 8.95 },
      bellCharm: { src: "/illustrations/layers/04-bell-charm.webp", left: 82.5, top: 5.89, width: 4.53, height: 10.69 },
      birdcage: { src: "/illustrations/layers/04-birdcage.webp", left: 87.94, top: 6.55, width: 12.06, height: 13.86 },
    },
  },
  "05-sangeet": {
    src: "/illustrations/05-sangeet.webp",
    ambient: "/illustrations/05-sangeet-ambient.webp",
    width: 736,
    height: 1318,
    alt: "A twilight garden party: hanging gold lanterns and sky lanterns in a purple and pink sky above a pergola with wisteria arches, disco balls and a coral sofa.",
    needsClearance: true,
  },
  "06-varmala": {
    // Reference only: the file has template sample text baked in. Not rendered.
    // TODO: replace with clean, licensed art; the section is built from SVG layers meanwhile.
    src: "/illustrations/06-varmala.webp",
    width: 281,
    height: 511,
    alt: "",
    needsClearance: true,
  },
  "07-mayra": {
    src: "/illustrations/07-mayra.webp",
    ambient: "/illustrations/07-mayra-ambient.webp",
    width: 914,
    height: 1620,
    alt: "A terracotta carved-stone arch over a sage-green wall, three red paper lotuses hanging inside, lush foliage and a peacock on a pedestal along a terracotta balustrade.",
    needsClearance: true,
    layers: {
      lotusLeft: { src: "/illustrations/layers/07-lotus-left.webp", left: 27.57, top: 20.86, width: 12.04, height: 15.8 },
      lotusCenter: { src: "/illustrations/layers/07-lotus-center.webp", left: 42.01, top: 14.57, width: 15.97, height: 22.35 },
      lotusRight: { src: "/illustrations/layers/07-lotus-right.webp", left: 58.64, top: 20.86, width: 12.47, height: 15.93 },
    },
  },
  "08-varmala": {
    src: "/illustrations/08-varmala.webp",
    ambient: "/illustrations/08-varmala-ambient.webp",
    width: 736,
    height: 1294,
    alt: "A cream-draped golden mandap in a garden under a soft pastel sky; a bride in a pink lehenga and a groom in a gold sherwani bow their heads together beneath it. Jasmine strings with brass bells and fairy lights hang from roses and foliage above.",
    needsClearance: true,
    layers: {
      jasmineLeft: { src: "/illustrations/layers/08-jasmine-left.webp", left: 9.51, top: 11.59, width: 8.42, height: 20.87 },
      jasmineRight: { src: "/illustrations/layers/08-jasmine-right.webp", left: 82.07, top: 11.59, width: 8.42, height: 19.47 },
    },
  },
  "10-phere": {
    // the client's chosen reference: sample wording and the four garlands painted out
    // (scripts/phere-clean.py); the garlands come back as swaying layers. The artist's
    // credits are painted out too, with their permission.
    // night sky repainted as a radiant sunset by scripts/phere-sunset.py
    src: "/illustrations/10-phere-sunset.webp",
    ambient: "/illustrations/10-phere-sunset-ambient.webp",
    width: 736,
    height: 1308,
    alt: "A radiant sunset over a garden, streaks of gold, orange and crimson fanning out from behind the mandap into a deep indigo sky: a domed mandap covered in cream and pink flowers stands on a pink platform, where a bride in red and a groom in white and red hold hands beside the sacred fire. Peonies, roses and lilies line a lawn path, and rose garlands hang from above.",
    needsClearance: true,
    layers: {
      garlandL1: { src: "/illustrations/layers/10-garland-l1.webp", left: 0, top: 6.88, width: 10.87, height: 19.88 },
      garlandL2: { src: "/illustrations/layers/10-garland-l2.webp", left: 10.6, top: 0, width: 10.6, height: 20.03 },
      garlandR2: { src: "/illustrations/layers/10-garland-r2.webp", left: 79.62, top: 0, width: 10.87, height: 20.03 },
      garlandR1: { src: "/illustrations/layers/10-garland-r1.webp", left: 89.13, top: 6.88, width: 10.87, height: 19.88 },
    },
  },
} satisfies Record<string, SectionArt>;

export type ArtKey = keyof typeof ART;
