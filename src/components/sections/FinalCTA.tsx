import React from 'react';
import { ArrowDown, ArrowRight, Layers } from 'lucide-react';
import { NovaLogo } from '../common/NovaLogo';
import { LeadForm } from './LeadForm';
import { SITE_CONFIG } from '../../config/site';

interface FinalCTAProps {
  selectedPlan: 'essential' | 'business' | 'enterprise';
  selectedModule?: string;
  onNavigatePlans: () => void;
  onOpenPrivacy: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  selectedPlan,
  selectedModule,
  onNavigatePlans,
  onOpenPrivacy
}) => {
  const scrollToForm = () => {
    const el = document.getElementById('solicitud');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="demo"
      className="py-24 lg:py-32 relative bg-gradient-to-br from-[#0A1D43] via-[#0F2C6B] to-[#07112B] text-[#F5F8FF] overflow-hidden"
    >
      {/* Background architectural grid & corporate lighting */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[460px] glow-cyan opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[420px] h-[420px] glow-purple opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <NovaLogo size="sm" variant="icon-only" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#1CD3FF]">
              Transforma la Gestión de tu Empresa
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight text-balance">
            Tu empresa puede gestionarse mejor.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#D4E2F8] leading-relaxed">
            Activa tu <strong className="text-white">DEMO GRATIS por 15 días</strong>: registra los datos de tu empresa sin costo y obtén acceso inmediato al plan seleccionado.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.freeDemo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#186FFF] hover:bg-[#297BFF] active:scale-[0.98] rounded-xl shadow-xl shadow-[#186FFF]/30 transition-all whitespace-nowrap"
            >
              <span>{SITE_CONFIG.freeDemo.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold text-[#F5F8FF] bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 rounded-xl transition-all whitespace-nowrap"
            >
              <span>Solicitar asesoría guiada</span>
              <ArrowDown className="w-4 h-4 text-[#1CD3FF]" />
            </button>

            <button
              onClick={onNavigatePlans}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-medium text-[#B1C4E5] hover:text-white transition-colors whitespace-nowrap"
            >
              <Layers className="w-4 h-4 text-[#1CD3FF]" />
              <span>Ver planes</span>
            </button>
          </div>
        </div>

        {/* High-Contrast White Lead Capture Form */}
        <LeadForm
          initialPlan={selectedPlan}
          initialModule={selectedModule}
          onOpenPrivacy={onOpenPrivacy}
        />
      </div>
    </section>
  );
};
