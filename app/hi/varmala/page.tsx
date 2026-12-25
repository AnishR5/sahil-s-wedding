import GarlandInvitation from "@/components/varmala/GarlandInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("hi", "varmala");

/** /hi/varmala : the Shubh Arambh (Varmala-only) invitation, with the 3D garlands in Hindi */
export default function HindiVarmalaInvite() {
  return (
    <LangProvider lang="hi" variant="varmala">
      <GarlandInvitation />
    </LangProvider>
  );
}
