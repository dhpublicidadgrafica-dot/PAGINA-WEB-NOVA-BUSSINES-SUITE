import React from 'react';
import { Layers, ShieldCheck, Activity, LineChart } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const TrustBar: React.FC = () => {
  const iconMap = [
    <Layers className="w-5 h-5 text-[#186FFF]" key="1" />,
    <ShieldCheck className="w-5 h-5 text-[#0A1D43]" key="2" />,
    <Activity className="w-5 h-5 text-[#6D38E8]" key="3" />,
    <LineChart className="w-5 h-5 text-[#0284C7]" key="4" />
  ];

  const iconBgMap = [
    'bg-[#EAF2FF] border-[#186FFF]/20',
    'bg-[#EEF2F9] border-[#0A1D43]/15',
    'bg-[#F3EEFF] border-[#8F50FF]/20',
    'bg-[#E6F7FF] border-[#1CD3FF]/30'
  ];

  return (
    <section className="bg-white border-b border-slate-200/90 py-14 relative text-[#07112B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#186FFF]">
              Fundamentos de la Plataforma
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#07112B] mt-1 tracking-tight">
              Todo lo que necesitas para administrar mejor tu empresa.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Los pilares esenciales sobre los que se estructura NOVA Business Suite.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200 gap-8 lg:gap-0">
          {SITE_CONFIG.trustPillars.map((pillar, index) => (
            <div
              key={index}
              className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex items-start gap-4"
            >
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${iconBgMap[index]}`}
              >
                {iconMap[index]}
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#07112B] tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-1.5 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
