import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DoctrineSection from './components/DoctrineSection';
import DustSuppressionSection from './components/DustSuppressionSection';
import OfpnSection from './components/OfpnSection';
import RoadmapSection from './components/RoadmapSection';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070709] text-[#ECEEF2] selection:bg-[#FF5A1F]/30 selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <DoctrineSection />
        <DustSuppressionSection />
        <OfpnSection />
        <RoadmapSection />
      </main>
      <ContactFooter />
    </div>
  );
}
