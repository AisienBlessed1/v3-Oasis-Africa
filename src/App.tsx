import { useState } from 'react';
import { CampaignsSection } from './components/CampaignsSection';
import { EngagementSection, InquiryMode } from './components/EngagementSection';
import { Footer } from './components/Footer';
import { GovernanceSection } from './components/GovernanceSection';
import { HeroSection } from './components/HeroSection';
import { MissionAndFounder } from './components/MissionAndFounder';
import { Navbar } from './components/Navbar';
import { ProgramsSection } from './components/ProgramsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { SupportModal } from './components/SupportModal';
import { CAMPAIGNS, PROGRAM_DIVISIONS, SponsorshipTier } from './data/oasisData';

export default function App() {
  const [activeDivisionId, setActiveDivisionId] = useState<string>(PROGRAM_DIVISIONS[0].id);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('partner');
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [modalCampaignId, setModalCampaignId] = useState<string>(CAMPAIGNS[0].id);
  const [modalTier, setModalTier] = useState<SponsorshipTier | undefined>(undefined);

  const handleOpenDonate = (campaignId?: string, tier?: SponsorshipTier) => {
    setModalCampaignId(campaignId ?? CAMPAIGNS[0].id);
    setModalTier(tier);
    setSupportModalOpen(true);
  };

  const handleOpenPartnerForm = () => {
    setInquiryMode('partner');
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDFC] text-[#141B17] overflow-x-clip">
      <Navbar onOpenDonate={() => handleOpenDonate()} />

      <main className="flex-1 min-w-0">
        <HeroSection
          onOpenDonate={() => handleOpenDonate()}
          onSelectImpactDivision={(divisionId) => setActiveDivisionId(divisionId)}
          onOpenPartnerForm={handleOpenPartnerForm}
        />

        <MissionAndFounder />

        <ProgramsSection
          activeDivisionId={activeDivisionId}
          onSelectDivision={setActiveDivisionId}
        />

        <CampaignsSection onSelectDonateTier={handleOpenDonate} />

        <RoadmapSection />

        <GovernanceSection />

        <EngagementSection activeMode={inquiryMode} onModeChange={setInquiryMode} />
      </main>

      <Footer />

      <SupportModal
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
        initialCampaignId={modalCampaignId}
        initialTier={modalTier}
      />
    </div>
  );
}
