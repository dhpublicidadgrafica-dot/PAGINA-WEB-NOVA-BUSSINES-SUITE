import React from 'react';
import { SITE_CONFIG } from '../../config/site';

export const WorkflowSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden bg-gradient-to-br from-[#0B2560] via-[#1346B8] to-[#186FFF] text-white">
      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9BE8FF] mb-3">
            Puesta en Marcha
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight text-balance">
            Empieza de forma sencilla. Crece a tu ritmo.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#DCEBFF] leading-relaxed">
            Un proceso estructurado para integrar tu organización a NOVA Business Suite sin fricciones técnicas.
          </p>
        </div>

        {/* 4 Connected Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Subtle connecting horizontal line on desktop */}
          <div className="hidden lg:block absolute top-11 left-16 right-16 h-px bg-white/30 z-0" />

          {SITE_CONFIG.workflowSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-white text-[#07112B] shadow-xl shadow-[#06153A]/25 flex flex-col justify-between relative z-10 border border-white/60"
            >
              <div>
                {/* Step Number Badge */}
                <div className="w-11 h-11 rounded-xl bg-[#07112B] flex items-center justify-center font-mono font-bold text-sm text-[#1CD3FF] mb-5 tabular-nums">
                  {step.step}
                </div>

                <h3 className="text-sm font-extrabold tracking-wide text-[#07112B] uppercase mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-slate-100 text-[11px] font-mono font-medium text-[#186FFF] tabular-nums">
                Paso {step.step} de 04
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
