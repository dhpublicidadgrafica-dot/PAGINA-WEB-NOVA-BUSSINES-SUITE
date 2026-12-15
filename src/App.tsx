import React, { useState } from 'react';
import { Header } from './components/common/Header';
import { Hero } from './components/sections/Hero';
import { TrustBar } from './components/sections/TrustBar';
import { ProblemSection } from './components/sections/ProblemSection';
import { SolutionSection } from './components/sections/SolutionSection';
import { ModulesGrid } from './components/sections/ModulesGrid';
import { WorkflowSection } from './components/sections/WorkflowSection';
import { PricingSection } from './components/sections/PricingSection';
import { InventorySection } from './components/sections/InventorySection';
import { SecuritySection } from './components/sections/SecuritySection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { FAQSection } from './components/sections/FAQSection';
import { FinalCTA } from './components/sections/FinalCTA';
import { Footer } from './components/sections/Footer';

// Modals
import { ComparisonModal } from './components/modals/ComparisonModal';
import { ModuleDetailModal } from './components/modals/ModuleDetailModal';
import { LoginModal } from './components/modals/LoginModal';
import { LegalModal } from './components/modals/LegalModal';

import { PlatformModule } from './config/modules';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<'essential' | 'business' | 'enterprise'>('business');
  const [selectedModuleId, setSelectedModuleId] = useState<string | undefined>(undefined);
  
  // Modals state
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [activeModuleDetail, setActiveModuleDetail] = useState<PlatformModule | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenDemo = () => {
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExplore = () => {
    const el = document.getElementById('plataforma');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlan = (planId: 'essential' | 'business' | 'enterprise') => {
    setSelectedPlan(planId);
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectModuleForDemo = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07112B] text-[#F5F8FF] font-sans selection:bg-[#186FFF] selection:text-white">
      {/* 1. Header & Navigation */}
      <Header
        onOpenDemo={handleOpenDemo}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      <main>
        {/* 2. Hero Section */}
        <Hero
          onOpenDemo={handleOpenDemo}
          onExplore={handleExplore}
        />

        {/* 3. Trust Bar */}
        <TrustBar />

        {/* 4. Problem Statement */}
        <ProblemSection />

        {/* 5. Solution Architecture */}
        <SolutionSection
          onNavigateModules={() => {
            const el = document.getElementById('modulos');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 6. Modules Grid */}
        <ModulesGrid
          onOpenModuleDetail={(module) => setActiveModuleDetail(module)}
        />

        {/* 7. Workflow Steps */}
        <WorkflowSection />

        {/* 8. Commercial Plans */}
        <PricingSection
          onSelectPlan={handleSelectPlan}
          onOpenComparison={() => setIsComparisonOpen(true)}
        />

        {/* 9. Inventory Spotlight */}
        <InventorySection />

        {/* 10. Security & Multi-Tenant */}
        <SecuritySection />

        {/* 11. Benefits */}
        <BenefitsSection />

        {/* 12. Frequently Asked Questions */}
        <FAQSection />

        {/* 13. Final CTA & Lead Access Form */}
        <FinalCTA
          selectedPlan={selectedPlan}
          selectedModule={selectedModuleId}
          onNavigatePlans={() => {
            const el = document.getElementById('planes');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenPrivacy={() => setLegalModalType('privacy')}
        />
      </main>

      {/* 14. Corporate Footer */}
      <Footer
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
        onOpenLogin={() => setIsLoginOpen(true)}
        onSelectPlan={handleSelectPlan}
      />

      {/* Interactive Modals */}
      <ComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onSelectPlan={handleSelectPlan}
      />

      <ModuleDetailModal
        module={activeModuleDetail}
        isOpen={!!activeModuleDetail}
        onClose={() => setActiveModuleDetail(null)}
        onSelectForDemo={handleSelectModuleForDemo}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onRequestAccess={() => {
          setIsLoginOpen(false);
          handleOpenDemo();
        }}
      />

      <LegalModal
        isOpen={!!legalModalType}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
