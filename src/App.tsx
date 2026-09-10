import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { RoleSwitcherBanner } from './components/common/RoleSwitcherBanner';
import { PresentationModal } from './components/common/PresentationModal';
import { LandingPage } from './components/landing/LandingPage';
import { WorkerPortal } from './components/worker/WorkerPortal';
import { BusinessPortal } from './components/business/BusinessPortal';

const AppContent: React.FC = () => {
  const { currentRole } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#251D1A]">
      <Navbar />
      
      <div className="flex-1">
        {currentRole === 'landing' && <LandingPage />}
        {currentRole === 'worker' && <WorkerPortal />}
        {currentRole === 'business' && <BusinessPortal />}
      </div>

      <Footer />
      <RoleSwitcherBanner />
      <PresentationModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
