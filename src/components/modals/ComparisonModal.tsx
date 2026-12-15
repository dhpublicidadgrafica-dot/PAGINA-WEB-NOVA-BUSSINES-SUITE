import React from 'react';
import { X, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { MODULE_COMPARISON_MATRIX, PRICING_PLANS } from '../../config/plans';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (planId: 'essential' | 'business' | 'enterprise') => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  isOpen,
  onClose,
  onSelectPlan
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07112B]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-5xl my-8 bg-[#0A1D43]/95 border border-[#B1C4E5]/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#B1C4E5]/15 bg-[#07112B]/60">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1CD3FF] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#1CD3FF]" />
              Matriz Comercial Transparente
            </div>
            <h2 id="comparison-title" className="text-xl sm:text-2xl font-bold text-[#F5F8FF] mt-1">
              Comparativa Detallada de Módulos
            </h2>
            <p className="text-sm text-[#B1C4E5] mt-0.5">
              Identifica las capacidades incluidas en cada plan de NOVA Business Suite.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar comparativa"
            className="p-2 text-[#B1C4E5] hover:text-white rounded-lg hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-[#186FFF]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Table Container */}
        <div className="flex-1 overflow-x-auto p-6">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-[#B1C4E5]/20">
                <th className="py-4 px-4 text-sm font-semibold text-[#B1C4E5] w-2/5">
                  Módulo / Capacidad
                </th>
                {PRICING_PLANS.map((plan) => (
                  <th key={plan.id} className="py-4 px-4 text-center w-1/5">
                    <div className="font-bold text-[#F5F8FF] text-base">{plan.name}</div>
                    <div className="text-xs font-mono text-[#1CD3FF] mt-0.5 tabular-nums">
                      {plan.priceFormatted} / mes
                    </div>
                    <div className="text-[11px] font-mono text-[#B1C4E5]/85 tabular-nums">
                      {plan.priceAnnualFormatted} / año
                    </div>
                    <div className="text-[11px] text-emerald-400 font-medium mt-0.5">
                      {plan.userLimit}
                    </div>
                    <button
                      onClick={() => {
                        onSelectPlan(plan.id);
                        onClose();
                      }}
                      className={`mt-2 w-full py-1.5 px-2 text-xs font-medium rounded-lg transition-colors ${
                        plan.highlight
                          ? 'bg-[#186FFF] text-white hover:bg-[#186FFF]/90 shadow-sm'
                          : 'bg-white/10 text-[#F5F8FF] hover:bg-white/20'
                      }`}
                    >
                      Elegir plan
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B1C4E5]/10 text-sm">
              {MODULE_COMPARISON_MATRIX.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#F5F8FF]">{row.moduleName}</div>
                    <div className="text-xs text-[#B1C4E5]">{row.details}</div>
                  </td>
                  {/* Essential */}
                  <td className="py-3.5 px-4 text-center">
                    {row.essential === 'included' && (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium text-xs">
                        <Check className="w-4 h-4" /> Incluido
                      </span>
                    )}
                    {row.essential === 'optional' && (
                      <span className="inline-flex items-center gap-1 text-[#1CD3FF] text-xs">
                        <Plus className="w-3.5 h-3.5" /> Opcional
                      </span>
                    )}
                    {row.essential === 'excluded' && (
                      <span className="inline-flex items-center justify-center text-[#B1C4E5]/40">
                        <Minus className="w-4 h-4" />
                      </span>
                    )}
                  </td>
                  {/* Business */}
                  <td className="py-3.5 px-4 text-center bg-[#186FFF]/5">
                    {row.business === 'included' && (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium text-xs">
                        <Check className="w-4 h-4" /> Incluido
                      </span>
                    )}
                    {row.business === 'optional' && (
                      <span className="inline-flex items-center gap-1 text-[#1CD3FF] text-xs">
                        <Plus className="w-3.5 h-3.5" /> Opcional
                      </span>
                    )}
                    {row.business === 'excluded' && (
                      <span className="inline-flex items-center justify-center text-[#B1C4E5]/40">
                        <Minus className="w-4 h-4" />
                      </span>
                    )}
                  </td>
                  {/* Enterprise */}
                  <td className="py-3.5 px-4 text-center">
                    {row.enterprise === 'included' && (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-medium text-xs">
                        <Check className="w-4 h-4" /> Completo
                      </span>
                    )}
                    {row.enterprise === 'optional' && (
                      <span className="inline-flex items-center gap-1 text-[#1CD3FF] text-xs">
                        <Plus className="w-3.5 h-3.5" /> Opcional
                      </span>
                    )}
                    {row.enterprise === 'excluded' && (
                      <span className="inline-flex items-center justify-center text-[#B1C4E5]/40">
                        <Minus className="w-4 h-4" />
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-[#B1C4E5]/15 bg-[#07112B]/70 text-xs text-[#B1C4E5]">
          <span>
            * Valores expresados en pesos colombianos (COP). Condiciones comerciales sujetas a configuración de contrato.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors self-end"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
