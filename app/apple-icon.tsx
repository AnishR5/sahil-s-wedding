import { monogramIcon } from "@/lib/monogram-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS rounds the corners itself, so this one is square. */
export default function AppleIcon() {
  return monogramIcon(180, false);
}
