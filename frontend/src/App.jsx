import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import FloatingHearts from './components/FloatingHearts';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ThemeShowcase from './components/ThemeShowcase';
import InteractiveLiveDemo from './components/InteractiveLiveDemo';
import SecurityPillars from './components/SecurityPillars';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import CreateWishModal from './components/CreateWishModal';
import SafetyPledgeModal from './components/SafetyPledgeModal';
import WishRevealPage from './components/WishRevealPage';

function LandingPage() {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [pledgeModalOpen, setPledgeModalOpen] = useState(false);
  const [selectedThemeForCreation, setSelectedThemeForCreation] = useState('sakura');

  const handleOpenCreateWithTheme = (themeId) => {
    setSelectedThemeForCreation(themeId);
    setCreateModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF7FF] text-[#443653] relative selection:bg-pink-200 selection:text-purple-950 flex flex-col font-sans">
      <FloatingHearts />

      <Navbar
        onOpenCreateModal={() => setCreateModalOpen(true)}
        onOpenPledgeModal={() => setPledgeModalOpen(true)}
      />

      <main className="flex-grow relative z-10">
        <HeroSection onOpenCreateModal={() => setCreateModalOpen(true)} />

        {/* Help visitors understand the process immediately after the introduction. */}
        <HowItWorks onOpenCreateModal={() => setCreateModalOpen(true)} />

        <ThemeShowcase onSelectThemeAndCreate={handleOpenCreateWithTheme} />
        <InteractiveLiveDemo onOpenCreateModal={() => setCreateModalOpen(true)} />
        <SecurityPillars onOpenPledgeModal={() => setPledgeModalOpen(true)} />
      </main>

      <Footer
        onOpenPledgeModal={() => setPledgeModalOpen(true)}
        onOpenCreateModal={() => setCreateModalOpen(true)}
      />

      <CreateWishModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        initialThemeId={selectedThemeForCreation}
      />

      <SafetyPledgeModal
        isOpen={pledgeModalOpen}
        onClose={() => setPledgeModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/wish/:token" element={<WishRevealPage />} />
      </Routes>
    </BrowserRouter>
  );
}
