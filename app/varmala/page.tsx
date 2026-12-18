import ScrollInvitation from "@/components/invitation/ScrollInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("en", "varmala");

/** /varmala : the Varmala-only invitation (a scroll) in English */
export default function VarmalaInvite() {
  return (
    <LangProvider lang="en" variant="varmala">
      <ScrollInvitation />
    </LangProvider>
  );
}
