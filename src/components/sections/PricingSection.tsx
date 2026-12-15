import React, { useState } from 'react';
import { Check, ArrowRight, TableProperties, Users2 } from 'lucide-react';
import { PRICING_PLANS, PlanId } from '../../config/plans';
import { SITE_CONFIG } from '../../config/site';

interface PricingSectionProps {
  onSelectPlan: (planId: PlanId) => void;
  onOpenComparison: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onOpenComparison
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section
      id="planes"
      className="py-20 lg:py-28 relative bg-[#F2F6FE] border-b border-slate-200/80 text-[#07112B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#186FFF] mb-3">
            Inversión y Suscripciones
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07112B] tracking-tight leading-tight text-balance">
            Un plan para cada etapa de tu empresa.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Comienza con <span className="font-bold text-[#07112B]">15 días de prueba totalmente gratis</span> registrando la información de tu empresa y accede de inmediato al plan seleccionado.
          </p>

          {/* Billing Cycle Segmented Control + Comparison Trigger */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div
              role="group"
              aria-label="Periodicidad de facturación"
              className="inline-flex items-center p-1 bg-white border border-slate-200 rounded-xl shadow-xs"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                  billingCycle === 'monthly'
                    ? 'bg-[#07112B] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#07112B]'
                }`}
              >
                Pago Mensual
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-[#186FFF] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#07112B]'
                }`}
              >
                <span>Pago Anual</span>
                <span
                  className={`text-[10px] font-bold ${
                    billingCycle === 'annual' ? 'text-[#9BE8FF]' : 'text-emerald-700'
                  }`}
                >
                  (2 meses gratis)
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenComparison}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0A1D43] hover:text-[#186FFF] bg-white border border-slate-200 hover:border-[#186FFF]/40 rounded-xl shadow-xs transition-all whitespace-nowrap"
            >
              <TableProperties className="w-4 h-4 text-[#186FFF]" />
              <span>Comparar módulos en tabla</span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isFeatured = plan.highlight;
            const displayPrice =
              billingCycle === 'monthly' ? plan.priceFormatted : plan.priceAnnualFormatted;
            const displayPeriod = billingCycle === 'monthly' ? 'al mes' : 'al año';
            const secondaryPriceLine =
              billingCycle === 'monthly'
                ? `Precio anual: ${plan.priceAnnualFormatted} (ahorra 2 meses)`
                : `Precio mensual regular: ${plan.priceFormatted} / mes`;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[#0A1D43] to-[#07112B] text-[#F5F8FF] border-2 border-[#186FFF] shadow-2xl shadow-[#0A1D43]/25 lg:-translate-y-2'
                    : 'bg-white text-[#07112B] border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#186FFF]/35'
                }`}
              >
                {/* Recommended Label */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#186FFF] to-[#1CD3FF] text-[10px] font-extrabold tracking-widest text-[#07112B] uppercase shadow-md whitespace-nowrap">
                    RECOMENDADO
                  </div>
                )}

                <div>
                  {/* Plan Header */}
                  <div>
                    <h3
                      className={`text-xl font-extrabold ${
                        isFeatured ? 'text-white' : 'text-[#07112B]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-xs mt-1.5 leading-relaxed ${
                        isFeatured ? 'text-[#C6D8F4]' : 'text-slate-600'
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  {/* Price & Limits */}
                  <div
                    className={`mt-6 pb-6 border-b ${
                      isFeatured ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-3xl sm:text-4xl font-extrabold font-mono tracking-tight tabular-nums ${
                          isFeatured ? 'text-white' : 'text-[#07112B]'
                        }`}
                      >
                        {displayPrice}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isFeatured ? 'text-[#B1C4E5]' : 'text-slate-500'
                        }`}
                      >
                        / {displayPeriod}
                      </span>
                    </div>

                    <div
                      className={`text-[11px] font-mono mt-1.5 tabular-nums ${
                        isFeatured ? 'text-[#9BE8FF]' : 'text-slate-500'
                      }`}
                    >
                      {secondaryPriceLine}
                    </div>

                    {/* User Limit & Free Trial Indicator */}
                    <div
                      className={`mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold ${
                        isFeatured ? 'text-[#1CD3FF]' : 'text-[#186FFF]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Users2 className="w-4 h-4 shrink-0" />
                        <span>{plan.userLimit}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={isFeatured ? 'text-white/30' : 'text-slate-300'}
                      >
                        ·
                      </span>
                      <span className={isFeatured ? 'text-emerald-400' : 'text-emerald-700'}>
                        15 días gratis
                      </span>
                    </div>
                  </div>

                  {/* Enabled Modules (Clean Unboxed Typographic List) */}
                  <div
                    className={`mt-5 pb-5 border-b ${
                      isFeatured ? 'border-white/10' : 'border-slate-100'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${
                        isFeatured ? 'text-[#1CD3FF]' : 'text-[#0A1D43]'
                      }`}
                    >
                      Módulos habilitados ({plan.enabledModulesLabels.length})
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isFeatured ? 'text-[#D4E2F8]' : 'text-slate-600'
                      }`}
                    >
                      {plan.enabledModulesLabels.join(' · ')}
                    </p>
                  </div>

                  {/* Plan Benefits List */}
                  <div className="mt-5 space-y-2.5">
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isFeatured ? 'text-[#1CD3FF]' : 'text-[#0A1D43]'
                      }`}
                    >
                      Beneficios del plan:
                    </div>
                    {plan.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-2.5 text-xs ${
                          isFeatured ? 'text-[#F5F8FF]' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isFeatured ? 'text-[#1CD3FF]' : 'text-[#186FFF]'
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div
                  className={`mt-8 pt-6 border-t space-y-2.5 ${
                    isFeatured ? 'border-white/10' : 'border-slate-100'
                  }`}
                >
                  <a
                    href={SITE_CONFIG.freeDemo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                      isFeatured
                        ? 'bg-[#186FFF] hover:bg-[#297BFF] text-white shadow-lg shadow-[#186FFF]/30'
                        : 'bg-[#07112B] hover:bg-[#0A1D43] text-white'
                    }`}
                  >
                    <span>{SITE_CONFIG.freeDemo.ctaLabel} · 15 días</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={`transition-colors ${
                        isFeatured
                          ? 'text-[#1CD3FF] hover:text-white'
                          : 'text-[#186FFF] hover:text-[#07112B]'
                      }`}
                    >
                      {plan.ctaText} con asesor
                    </button>
                    <button
                      type="button"
                      onClick={onOpenComparison}
                      className={`transition-colors ${
                        isFeatured
                          ? 'text-[#B1C4E5] hover:text-white'
                          : 'text-slate-500 hover:text-[#186FFF]'
                      }`}
                    >
                      Comparar módulos →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Transparency Note */}
        <div className="mt-12 text-center text-xs text-slate-500 max-w-2xl mx-auto">
          Tarifas expresadas en pesos colombianos (COP). Con el pago anual obtienes el equivalente a 2 meses gratis en cualquiera de los planes.
        </div>
      </div>
    </section>
  );
};
