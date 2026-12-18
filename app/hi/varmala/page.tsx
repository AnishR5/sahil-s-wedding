import ScrollInvitation from "@/components/invitation/ScrollInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("hi", "varmala");

/** /hi/varmala : the Varmala-only invitation (a scroll) in Hindi */
export default function HindiVarmalaInvite() {
  return (
    <LangProvider lang="hi" variant="varmala">
      <ScrollInvitation />
    </LangProvider>
  );
}
