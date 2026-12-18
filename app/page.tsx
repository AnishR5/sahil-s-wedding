import FullInvitation from "@/components/invitation/FullInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("en", "full");

/** / : the full invitation in English */
export default function Home() {
  return (
    <LangProvider lang="en" variant="full">
      <FullInvitation />
    </LangProvider>
  );
}
