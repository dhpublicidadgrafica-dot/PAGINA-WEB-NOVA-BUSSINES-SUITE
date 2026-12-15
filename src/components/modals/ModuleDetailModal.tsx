import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { PlatformModule } from '../../config/modules';

interface ModuleDetailModalProps {
  module: PlatformModule | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectForDemo: (moduleId: string) => void;
}

export const ModuleDetailModal: React.FC<ModuleDetailModalProps> = ({
  module,
  isOpen,
  onClose,
  onSelectForDemo
}) => {
  if (!isOpen || !module) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07112B]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-[#0A1D43] border border-[#B1C4E5]/20 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 border-b border-[#B1C4E5]/15 bg-[#07112B]/50 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1CD3FF] uppercase tracking-wider">
              <span>Módulo {module.orderNumber}</span>
              <span>·</span>
              <span>{module.availabilityTag}</span>
            </div>
            <h2 id="module-modal-title" className="text-2xl font-bold text-[#F5F8FF] mt-1">
              {module.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="p-2 text-[#B1C4E5] hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-sm text-[#F5F8FF]/90 leading-relaxed">
            {module.fullDescription}
          </p>

          {/* Key Capabilities */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B1C4E5] mb-3">
              Capacidades Principales
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {module.keyCapabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 text-xs text-[#F5F8FF] bg-[#07112B]/40 p-2.5 rounded-lg border border-[#B1C4E5]/10"
                >
                  <Check className="w-4 h-4 text-[#1CD3FF] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Highlight */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#186FFF]/15 to-[#1CD3FF]/10 border border-[#186FFF]/25 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-medium text-[#B1C4E5] uppercase tracking-wider">
                {module.sampleMetric.label}
              </div>
              <div className="text-xl font-bold text-[#F5F8FF] mt-0.5">
                {module.sampleMetric.value}
              </div>
            </div>
            <div className="text-xs text-[#1CD3FF] text-right font-medium max-w-[200px]">
              {module.sampleMetric.sublabel}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#B1C4E5]/15 bg-[#07112B]/70 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-[#B1C4E5]">
            Disponible según la configuración del plan contratado.
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 text-xs text-[#B1C4E5] hover:text-white rounded-lg transition-colors"
            >
              Cerrar
            </button>
            <button
              onClick={() => {
                onSelectForDemo(module.id);
                onClose();
              }}
              className="w-full sm:w-auto px-4 py-2 text-xs font-semibold text-white bg-[#186FFF] hover:bg-[#186FFF]/90 rounded-lg shadow-sm transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>Solicitar demo de {module.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
