import { inviteAlt, inviteImage, OG_SIZE } from "@/lib/og-invite";

/** link preview for this invitation (hi, full); generated once at build */
export const alt = inviteAlt("hi", "full");
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return inviteImage("hi", "full");
}
