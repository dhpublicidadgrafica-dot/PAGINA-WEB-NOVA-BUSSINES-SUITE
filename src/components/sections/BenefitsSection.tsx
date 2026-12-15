import React from 'react';
import {
  FolderTree,
  SlidersHorizontal,
  BadgeDollarSign,
  History,
  TrendingUp,
  Users
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const BenefitsSection: React.FC = () => {
  const benefitIcons = [
    { icon: <FolderTree className="w-5 h-5 text-[#186FFF]" />, bg: 'bg-[#EAF2FF]' },
    { icon: <SlidersHorizontal className="w-5 h-5 text-[#0A1D43]" />, bg: 'bg-[#EDF2FA]' },
    { icon: <BadgeDollarSign className="w-5 h-5 text-emerald-700" />, bg: 'bg-emerald-50' },
    { icon: <History className="w-5 h-5 text-[#7C3AED]" />, bg: 'bg-[#F3EEFF]' },
    { icon: <TrendingUp className="w-5 h-5 text-[#0284C7]" />, bg: 'bg-[#E6F6FE]' },
    { icon: <Users className="w-5 h-5 text-[#186FFF]" />, bg: 'bg-[#EAF2FF]' }
  ];

  return (
    <section
      id="beneficios"
      className="py-20 lg:py-28 relative bg-[#EFF4FC] border-b border-slate-200/80 text-[#07112B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#186FFF] mb-3">
            Ventajas Operativas
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07112B] tracking-tight leading-tight text-balance">
            Más claridad para administrar. Más control para crecer.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Fundamentos claros y consistentes para ordenar la gestión empresarial de tu compañía.
          </p>
        </div>

        {/* 6 Benefit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#186FFF]/40 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${benefitIcons[idx].bg}`}
                  >
                    {benefitIcons[idx].icon}
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#07112B] tracking-wide mb-2 uppercase">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100 text-[11px] text-[#186FFF] font-semibold">
                Enfoque estructurado
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
