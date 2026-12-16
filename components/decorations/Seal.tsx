import Image from "next/image";

/**
 * The couple's seal: an SV monogram in maroon and gold inside a lotus-and-vine border,
 * supplied by the client (art-src/9-seal.jpg, cut round by scripts/cut-seal.py).
 */

export const SEAL_SRC = "/illustrations/09-seal.webp";
export const SEAL_ALT = "Wedding seal: an S V monogram in a ring of lotuses, with the names Sahil and Vedika";

type SealProps = {
  className?: string;
  /** describe it to screen readers; leave false where it repeats nearby text */
  labelled?: boolean;
  /** rendered width hint for the image optimizer, e.g. "96px" */
  sizes?: string;
  eager?: boolean;
};

export default function Seal({ className = "", labelled = false, sizes = "320px", eager = false }: SealProps) {
  return (
    <Image
      src={SEAL_SRC}
      alt={labelled ? SEAL_ALT : ""}
      width={720}
      height={720}
      sizes={sizes}
      quality={85}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={`select-none rounded-full ${className}`}
    />
  );
}
