import React from 'react';
import { FileSpreadsheet, EyeOff, GitPullRequestDraft, PackageX } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const ProblemSection: React.FC = () => {
  const problemIcons = [
    <FileSpreadsheet className="w-5 h-5 text-[#186FFF]" key="1" />,
    <EyeOff className="w-5 h-5 text-[#0A1D43]" key="2" />,
    <GitPullRequestDraft className="w-5 h-5 text-[#7C3AED]" key="3" />,
    <PackageX className="w-5 h-5 text-rose-600" key="4" />
  ];

  const topAccentMap = [
    'bg-[#186FFF]',
    'bg-[#0A1D43]',
    'bg-[#8F50FF]',
    'bg-rose-500'
  ];

  const iconBgMap = [
    'bg-[#EAF2FF]',
    'bg-[#EDF2FA]',
    'bg-[#F3EEFF]',
    'bg-rose-50'
  ];

  return (
    <section className="py-20 lg:py-28 relative bg-[#F1F5FD] border-b border-slate-200/80 text-[#07112B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#186FFF] mb-3">
            El Desafío Operativo
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07112B] tracking-tight leading-tight text-balance">
            Tu empresa merece algo más que información dispersa.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Cuando cada proceso funciona por separado, administrar el negocio consume más tiempo y dificulta tener una visión completa de la operación.
          </p>
        </div>

        {/* 4 Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.problems.map((problem, index) => (
            <div
              key={problem.id}
              className="relative rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#186FFF]/35 transition-all duration-200 flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5"
            >
              {/* Crisp top corporate hairline */}
              <div className={`h-1 w-full ${topAccentMap[index]}`} />

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBgMap[index]}`}
                    >
                      {problemIcons[index]}
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold tracking-wide text-[#07112B] mb-2.5 uppercase">
                    {problem.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>Fricción operativa</span>
                  <span className="text-rose-600 font-semibold">Impacto directo</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
