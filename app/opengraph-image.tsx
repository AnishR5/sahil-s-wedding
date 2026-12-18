import { inviteAlt, inviteImage, OG_SIZE } from "@/lib/og-invite";

/** link preview for this invitation (en, full); generated once at build */
export const alt = inviteAlt("en", "full");
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return inviteImage("en", "full");
}
