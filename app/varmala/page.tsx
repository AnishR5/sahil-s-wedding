import GarlandInvitation from "@/components/varmala/GarlandInvitation";
import { LangProvider } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site-meta";

export const metadata = pageMetadata("en", "varmala");

/** /varmala : the Shubh Arambh (Varmala-only) invitation, with the 3D garlands in English */
export default function VarmalaInvite() {
  return (
    <LangProvider lang="en" variant="varmala">
      <GarlandInvitation />
    </LangProvider>
  );
}
