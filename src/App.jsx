import { useCallback, useState } from 'react';
import { LanguageProvider } from './context/LanguageProvider';
import { Navbar } from './components/Navbar';
import { DynamicToast } from './components/DynamicToast';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { AppShowcaseSection } from './sections/AppShowcaseSection';
import { CorridorExplorerSection } from './sections/CorridorExplorerSection';
import { FareGuideSection } from './sections/FareGuideSection';
import { BoardingFlowSection } from './sections/BoardingFlowSection';
import { AccessibilitySection } from './sections/AccessibilitySection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { EarlyAccessSection } from './sections/EarlyAccessSection';
import { GOVERNORATE_NETWORKS } from './data/portSaidTransit';

function TapWayLandingContent() {
  const [selectedGovId, setSelectedGovId] = useState('port_said');
  const [selectedRouteId, setSelectedRouteId] = useState(
    GOVERNORATE_NETWORKS.port_said.routes[0].id
  );
  const [toast, setToast] = useState(null);

  const handleSelectGov = useCallback((govId) => {
    const network = GOVERNORATE_NETWORKS[govId] || GOVERNORATE_NETWORKS.port_said;
    setSelectedGovId(network.id);
    setSelectedRouteId(network.routes[0].id);
  }, []);

  const handleNotify = useCallback((payload) => {
    setToast({ id: Date.now(), ...payload });
  }, []);

  const handleCloseToast = useCallback(() => {
    setToast(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F8FA] text-[#162A3B]">
      <DynamicToast toast={toast} onClose={handleCloseToast} />
      <Navbar />
      <main>
        <HeroSection
          selectedGovId={selectedGovId}
          onSelectGov={handleSelectGov}
          selectedRouteId={selectedRouteId}
          onSelectRoute={setSelectedRouteId}
          onNotify={handleNotify}
        />
        <AppShowcaseSection onNotify={handleNotify} />
        <CorridorExplorerSection
          selectedGovId={selectedGovId}
          onSelectGov={handleSelectGov}
          selectedRouteId={selectedRouteId}
          onSelectRoute={setSelectedRouteId}
        />
        <FareGuideSection />
        <BoardingFlowSection />
        <AccessibilitySection />
        <ArchitectureSection />
        <EarlyAccessSection onNotify={handleNotify} />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <TapWayLandingContent />
    </LanguageProvider>
  );
}
