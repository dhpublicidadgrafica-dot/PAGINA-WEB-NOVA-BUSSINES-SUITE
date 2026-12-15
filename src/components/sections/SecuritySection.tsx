import React from 'react';
import { ShieldCheck, Building, Users2, Lock, Sliders, Check } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const SecuritySection: React.FC = () => {
  const securityIcons = [
    <Building className="w-5 h-5 text-[#1CD3FF]" key="1" />,
    <Users2 className="w-5 h-5 text-[#4D9BFF]" key="2" />,
    <Lock className="w-5 h-5 text-[#A78BFA]" key="3" />,
    <Sliders className="w-5 h-5 text-emerald-400" key="4" />
  ];

  return (
    <section className="py-20 lg:py-28 relative bg-gradient-to-b from-[#07112B] to-[#0B1F4A] text-[#F5F8FF] overflow-hidden">
      {/* Subtle architectural grid & ambient light */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] glow-blue opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1CD3FF] mb-3">
            <ShieldCheck className="w-4 h-4 text-[#1CD3FF]" />
            <span>Arquitectura Multiempresa</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F8FF] tracking-tight leading-tight text-balance">
            Cada empresa, su propio espacio de trabajo.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B1C4E5] leading-relaxed">
            NOVA está concebida como una plataforma multiempresa en la que cada organización administra su información y asigna accesos según los permisos definidos.
          </p>
        </div>

        {/* 4 Security Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.securityPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0A1D43]/75 border border-white/12 hover:border-[#1CD3FF]/45 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#061028] border border-white/10 flex items-center justify-center mb-5">
                  {securityIcons[idx]}
                </div>
                <h3 className="text-sm font-bold text-[#F5F8FF] mb-2 tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#B1C4E5] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-[#1CD3FF] font-medium">
                <Check className="w-3.5 h-3.5 text-[#1CD3FF]" />
                <span>Control por perfil</span>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Multi-Tenant Architecture Scheme */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#061028]/80 border border-[#1CD3FF]/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-[#0A1D43]/80 border border-[#186FFF]/35 text-center">
              <div className="text-xs font-mono text-[#1CD3FF] mb-1">Espacio de Trabajo A</div>
              <div className="text-sm font-bold text-[#F5F8FF]">Empresa Alpha SAS</div>
              <div className="text-[11px] text-[#B1C4E5] mt-1">2 usuarios · Módulos Essential</div>
              <div className="mt-3 text-[10px] text-emerald-400 font-mono">
                Datos estrictamente aislados
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#0E2659] border border-[#1CD3FF]/50 text-center shadow-lg shadow-[#186FFF]/15">
              <div className="text-xs font-mono text-[#1CD3FF] mb-1">Espacio de Trabajo B</div>
              <div className="text-sm font-bold text-[#F5F8FF]">Logística & Soluciones SAS</div>
              <div className="text-[11px] text-[#D8E7FF] mt-1">
                5 usuarios · Módulos Business + Inventario
              </div>
              <div className="mt-3 text-[10px] text-emerald-400 font-mono">
                Datos estrictamente aislados
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#0A1D43]/80 border border-[#8F50FF]/40 text-center">
              <div className="text-xs font-mono text-[#C4A8FF] mb-1">Espacio de Trabajo C</div>
              <div className="text-sm font-bold text-[#F5F8FF]">Grupo Industrial Andino</div>
              <div className="text-[11px] text-[#B1C4E5] mt-1">
                10 usuarios · Plan Enterprise completo
              </div>
              <div className="mt-3 text-[10px] text-emerald-400 font-mono">
                Datos estrictamente aislados
              </div>
            </div>
          </div>
          <div className="mt-5 text-center text-xs text-[#B1C4E5]">
            Cada organización opera con total autonomía técnica y confidencialidad administrativa.
          </div>
        </div>
      </div>
    </section>
  );
};
