import { inviteAlt, inviteImage, OG_SIZE } from "@/lib/og-invite";

/** link preview for this invitation (hi, varmala); generated once at build */
export const alt = inviteAlt("hi", "varmala");
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return inviteImage("hi", "varmala");
}
