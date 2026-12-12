import InvitationExperience from "@/components/invitation/InvitationExperience";
import EngagementSection from "@/components/invitation/EngagementSection";
import HaldiSection from "@/components/invitation/HaldiSection";
import SangeetSection from "@/components/invitation/SangeetSection";
import VarmalaSection from "@/components/invitation/VarmalaSection";
import MayraSection from "@/components/invitation/MayraSection";
import PhereSection from "@/components/invitation/PhereSection";
import LocationSection from "@/components/invitation/LocationSection";
import ClosingFooter from "@/components/invitation/ClosingFooter";

export default function Home() {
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
