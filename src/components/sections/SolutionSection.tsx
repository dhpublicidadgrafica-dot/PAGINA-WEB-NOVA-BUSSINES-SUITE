import React, { useState } from 'react';
import { Network, Database, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { NovaLogo } from '../common/NovaLogo';

interface SolutionSectionProps {
  onNavigateModules: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onNavigateModules }) => {
  const [activeNode, setActiveNode] = useState<number>(0);

  const satellites = [
    {
      title: 'Proyectos & Clientes',
      category: 'Operaciones',
      desc: 'Órdenes de trabajo, seguimiento de hitos, estados de entrega y expediente comercial de clientes.',
      metric: 'Trazabilidad 100%'
    },
    {
      title: 'Facturación & Pagos',
      category: 'Flujo de Caja',
      desc: 'Comprobantes emitidos, conciliación de abonos recibidos y alertas automáticas de saldos por cobrar.',
      metric: 'Cero pagos omitidos'
    },
    {
      title: 'Costos & Rentabilidad',
      category: 'Control Financiero',
      desc: 'Imputación de materiales, insumos y compras directas a cada proyecto para medir el margen real.',
      metric: 'Margen neto exacto'
    },
    {
      title: 'Inventario & Proveedores',
      category: 'Cadena de Suministro',
      desc: 'Control de existencias, compras vinculadas, alertas de punto de reorden y transferencias.',
      metric: 'Continuidad de stock'
    }
  ];

  return (
    <section
      id="plataforma"
      className="py-20 lg:py-28 relative overflow-hidden bg-gradient-to-br from-[#07112B] via-[#0B204B] to-[#0E2A63] text-[#F5F8FF]"
    >
      {/* Architectural grid & subtle radial depth */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] glow-purple opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[380px] glow-cyan opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1CD3FF] mb-3">
            <Network className="w-4 h-4 text-[#1CD3FF]" />
            <span>Arquitectura Unificada</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F8FF] tracking-tight leading-tight text-balance">
            Todo conectado. Todo bajo control.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#B1C4E5] leading-relaxed">
            NOVA BUSINESS SUITE integra la información operativa y administrativa de tu empresa para ayudarte a trabajar de forma más organizada y consultar tus resultados desde un solo lugar.
          </p>
        </div>

        {/* Central Hub & Connected Nodes Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left / Center: Interactive Diagram */}
          <div className="lg:col-span-7 relative p-6 sm:p-10 rounded-3xl bg-[#061028]/90 border border-[#1CD3FF]/20 shadow-2xl">
            {/* Ambient inner orbital rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden rounded-3xl">
              <div className="w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#186FFF]/20" />
              <div className="w-[230px] h-[230px] sm:w-[290px] sm:h-[290px] rounded-full border border-[#1CD3FF]/20" />
            </div>

            {/* Central Core Element */}
            <div className="relative z-10 flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-[#0E275B] to-[#071433] border border-[#1CD3FF]/50 shadow-[0_0_32px_rgba(28,211,255,0.18)] text-center max-w-xs mx-auto mb-8">
              <NovaLogo size="lg" variant="icon-only" animated />
              <div className="text-sm font-extrabold text-[#F5F8FF] mt-3 tracking-wide">
                NÚCLEO CENTRAL NOVA
              </div>
              <p className="text-[11px] text-[#1CD3FF] font-medium mt-0.5">
                Sincronización en tiempo real
              </p>
            </div>

            {/* Connected Satellites Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10">
              {satellites.map((sat, idx) => {
                const isSelected = activeNode === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveNode(idx)}
                    className={`p-4 rounded-xl text-left transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#186FFF]/25 border-[#1CD3FF] shadow-lg shadow-[#186FFF]/20'
                        : 'bg-[#0A1D43]/75 border-white/10 hover:border-[#1CD3FF]/45 hover:bg-[#0E2657]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#1CD3FF]">
                        {sat.category}
                      </span>
                      <span
                        className={`text-[10px] font-semibold ${
                          isSelected ? 'text-white' : 'text-[#B1C4E5]/60'
                        }`}
                      >
                        {isSelected ? 'Activo' : 'Explorar'}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#F5F8FF] mt-1">
                      {sat.title}
                    </div>
                    <div className="text-[10px] text-emerald-400 font-mono mt-1">
                      {sat.metric}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom System Invariant */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B1C4E5]">
              <span className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#1CD3FF]" /> Base de datos unificada
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#8F50FF]" /> Multiempresa aislado
              </span>
            </div>
          </div>

          {/* Right Column: Node Details & Value Storytelling */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-7 rounded-2xl bg-white text-[#07112B] shadow-2xl border border-white/20">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#186FFF]">
                Módulo Activo · {satellites[activeNode].category}
              </span>
              <h3 className="text-xl font-extrabold text-[#07112B] mt-2">
                {satellites[activeNode].title}
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {satellites[activeNode].desc}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#07112B]">
                  <CheckCircle2 className="w-4 h-4 text-[#186FFF] shrink-0" />
                  <span>Sin duplicación manual de datos entre áreas</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#07112B]">
                  <CheckCircle2 className="w-4 h-4 text-[#186FFF] shrink-0" />
                  <span>Actualización inmediata de balances y saldos</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold text-[#F5F8FF]">12 Módulos Integrados</div>
                <div className="text-xs text-[#B1C4E5]">Descubre cada capacidad en detalle</div>
              </div>
              <button
                onClick={onNavigateModules}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#07112B] bg-[#1CD3FF] hover:bg-[#52DFFF] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Ver módulos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
