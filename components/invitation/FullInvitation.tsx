import InvitationExperience from "./InvitationExperience";
import EngagementSection from "./EngagementSection";
import HaldiSection from "./HaldiSection";
import SangeetSection from "./SangeetSection";
import VarmalaSection from "./VarmalaSection";
import MayraSection from "./MayraSection";
import PhereSection from "./PhereSection";
import LocationSection from "./LocationSection";
import ClosingFooter from "./ClosingFooter";

/** The full invitation (envelope, card, every event, venue, closing), in the page's language. */
export default function FullInvitation() {
  return (
    <InvitationExperience>
      <EngagementSection eager />
      <HaldiSection />
      <SangeetSection />
      <VarmalaSection />
      <MayraSection />
      <PhereSection />
      <LocationSection />
      <ClosingFooter />
    </InvitationExperience>
  );
}
