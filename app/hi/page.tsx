import FullInvitation from "@/components/invitation/FullInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("hi", "full");

/** /hi : the full invitation in Hindi */
export default function HindiHome() {
  return (
    <LangProvider lang="hi" variant="full">
      <FullInvitation />
    </LangProvider>
  );
}
