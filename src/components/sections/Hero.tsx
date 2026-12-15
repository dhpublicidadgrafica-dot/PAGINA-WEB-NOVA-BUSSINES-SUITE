import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  DollarSign,
  FolderGit2,
  AlertTriangle,
  Layers
} from 'lucide-react';
import { NovaLogo } from '../common/NovaLogo';
import { SITE_CONFIG } from '../../config/site';

interface HeroProps {
  onOpenDemo: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo, onExplore }) => {
  return (
    <section
      id="inicio"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#060F26] via-[#081738] to-[#0C2252]"
    >
      {/* Subtle architectural grid & ambient depth */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80 pointer-events-none" />
      <div className="absolute -top-20 left-1/3 w-[760px] h-[460px] glow-blue pointer-events-none opacity-80" />
      <div className="absolute bottom-0 right-0 w-[520px] h-[420px] glow-cyan pointer-events-none opacity-45" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            {/* Clean unboxed editorial kicker */}
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#1CD3FF]">
              Plataforma de Gestión Empresarial
            </div>

            {/* Main H1 Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F5F8FF] leading-[1.08] text-balance">
              Tu negocio, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#1CD3FF] via-[#4D9BFF] to-[#8F50FF] bg-clip-text text-transparent">
                en control.
              </span>
            </h1>

            {/* Featured Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-[#D8E7FF]">
              Gestiona. Crece. Toma mejores decisiones.
            </p>

            {/* Descriptive Text */}
            <p className="text-sm sm:text-base text-[#B1C4E5] leading-relaxed max-w-xl">
              NOVA centraliza los procesos clave de tu empresa en una sola plataforma. Organiza tus proyectos, clientes, finanzas e inventario con mayor claridad y control.
            </p>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={SITE_CONFIG.freeDemo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide text-white bg-[#186FFF] hover:bg-[#297BFF] active:scale-[0.98] rounded-xl shadow-lg shadow-[#186FFF]/30 transition-all duration-150 whitespace-nowrap"
                >
                  <span>{SITE_CONFIG.freeDemo.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={onExplore}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F5F8FF] bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-[#1CD3FF]/40 rounded-xl transition-all duration-150 whitespace-nowrap"
                >
                  <span>Explorar la plataforma</span>
                  <ChevronRight className="w-4 h-4 text-[#B1C4E5]" />
                </button>
              </div>

              {/* 15-day free trial clear disclosure */}
              <p className="text-xs text-[#D8E7FF] leading-relaxed">
                <span className="font-semibold text-[#1CD3FF]">15 días totalmente gratis.</span>{' '}
                Registra los datos de tu empresa sin costo y obtén acceso inmediato al plan seleccionado.{' '}
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="text-[#1CD3FF] hover:text-white underline underline-offset-2 font-medium transition-colors"
                >
                  ¿Prefieres asesoría guiada?
                </button>
              </p>
            </div>

            {/* Three key benefits */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-[#E8F1FF]">
                <CheckCircle2 className="w-4 h-4 text-[#1CD3FF] shrink-0" />
                <span>Más control de tu operación</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#E8F1FF]">
                <CheckCircle2 className="w-4 h-4 text-[#1CD3FF] shrink-0" />
                <span>Información organizada</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#E8F1FF]">
                <CheckCircle2 className="w-4 h-4 text-[#1CD3FF] shrink-0" />
                <span>Decisiones con mayor claridad</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Contrast Enterprise Product Mockup */}
          <div className="lg:col-span-7 relative">
            {/* Subtle backlit halo */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#186FFF]/30 via-[#1CD3FF]/20 to-[#8F50FF]/20 rounded-3xl blur-2xl opacity-75 pointer-events-none" />

            {/* Desktop Dashboard Shell (Crisp Light-on-Dark Executive Frame) */}
            <div className="relative rounded-2xl bg-[#0A1D43] border border-[#1CD3FF]/25 shadow-[0_24px_60px_-15px_rgba(3,9,24,0.85)] overflow-hidden">
              {/* Window Titlebar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#061028] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-[#B1C4E5]/70 ml-2">
                    app.novasuite.io/workspace/dashboard
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <NovaLogo size="sm" variant="icon-only" />
                  <span className="text-[11px] font-semibold text-[#F5F8FF] tracking-wide">
                    NOVA BUSINESS SUITE
                  </span>
                </div>
              </div>

              {/* Main Dashboard Workspace Content */}
              <div className="p-4 sm:p-5 space-y-4 bg-gradient-to-b from-[#0B204A] to-[#081635]">
                {/* Financial KPI Cards Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="p-3 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between text-[10px] text-[#B1C4E5]">
                      <span>Ingresos del Mes</span>
                      <DollarSign className="w-3 h-3 text-[#1CD3FF]" />
                    </div>
                    <div className="text-sm sm:text-base font-bold font-mono text-[#F5F8FF] mt-1 tabular-nums">
                      $48.250.000
                    </div>
                    <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-0.5 mt-0.5">
                      <TrendingUp className="w-2.5 h-2.5" /> +14.2% vs. mes anterior
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between text-[10px] text-[#B1C4E5]">
                      <span>Egresos Operativos</span>
                      <span className="text-[10px] text-[#B1C4E5]/70">Costos+Gastos</span>
                    </div>
                    <div className="text-sm sm:text-base font-bold font-mono text-[#F5F8FF] mt-1 tabular-nums">
                      $29.410.000
                    </div>
                    <div className="text-[10px] text-[#B1C4E5] mt-0.5">61% de ingresos</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between text-[10px] text-[#B1C4E5]">
                      <span>Margen Neto</span>
                      <span className="text-[10px] text-[#1CD3FF] font-semibold">39.0%</span>
                    </div>
                    <div className="text-sm sm:text-base font-bold font-mono text-emerald-400 mt-1 tabular-nums">
                      $18.840.000
                    </div>
                    <div className="text-[10px] text-[#B1C4E5] mt-0.5">Rentabilidad operativa</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between text-[10px] text-[#B1C4E5]">
                      <span>Saldo por Cobrar</span>
                      <span className="text-[10px] text-amber-300 font-medium">4 facturas</span>
                    </div>
                    <div className="text-sm sm:text-base font-bold font-mono text-amber-300 mt-1 tabular-nums">
                      $9.650.000
                    </div>
                    <div className="text-[10px] text-[#B1C4E5] mt-0.5">Cartera vigente</div>
                  </div>
                </div>

                {/* Central Row: Monthly Evolution Graph + Payments Indicator */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  {/* Monthly Evolution Chart */}
                  <div className="sm:col-span-8 p-3.5 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-[#F5F8FF]">
                        Evolución Mensual (Ingresos vs. Egresos)
                      </span>
                      <div className="flex items-center gap-3 text-[10px] text-[#B1C4E5]">
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-sm bg-[#1CD3FF]" /> Ingresos
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-sm bg-[#8F50FF]" /> Egresos
                        </span>
                      </div>
                    </div>

                    {/* Chart Bars */}
                    <div className="h-28 flex items-end justify-between gap-1.5 pt-3 border-b border-white/10 px-1">
                      {[
                        { month: 'May', inH: '60%', outH: '45%' },
                        { month: 'Jun', inH: '72%', outH: '50%' },
                        { month: 'Jul', inH: '65%', outH: '48%' },
                        { month: 'Ago', inH: '85%', outH: '58%' },
                        { month: 'Sep', inH: '90%', outH: '62%' },
                        { month: 'Oct', inH: '100%', outH: '61%' }
                      ].map((item, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div className="w-full flex items-end justify-center gap-1 h-20">
                            <div
                              style={{ height: item.inH }}
                              className="w-2.5 sm:w-3.5 rounded-t bg-gradient-to-t from-[#186FFF] to-[#1CD3FF]"
                            />
                            <div
                              style={{ height: item.outH }}
                              className="w-2.5 sm:w-3.5 rounded-t bg-gradient-to-t from-[#8F50FF]/70 to-[#8F50FF]"
                            />
                          </div>
                          <span className="text-[10px] text-[#B1C4E5] font-mono">{item.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pending Payments Summary */}
                  <div className="sm:col-span-4 p-3.5 rounded-xl bg-[#06112B]/85 border border-white/10 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#F5F8FF]">Control de Cobranza</div>
                      <p className="text-[10px] text-[#B1C4E5] mt-0.5">Recaudos y estados de cartera</p>

                      <div className="mt-3 space-y-2">
                        <div className="p-2 rounded-lg bg-[#0A1D43]/80 border border-white/10 text-xs">
                          <div className="flex justify-between text-[#F5F8FF] font-medium text-[11px]">
                            <span>Industrias Andina</span>
                            <span className="text-emerald-400 font-mono tabular-nums">$12.5M</span>
                          </div>
                          <div className="text-[9px] text-[#B1C4E5] mt-0.5">Pagado · Factura #1084</div>
                        </div>

                        <div className="p-2 rounded-lg bg-[#0A1D43]/80 border border-white/10 text-xs">
                          <div className="flex justify-between text-[#F5F8FF] font-medium text-[11px]">
                            <span>Constructora Bolívar</span>
                            <span className="text-amber-300 font-mono tabular-nums">$6.2M</span>
                          </div>
                          <div className="text-[9px] text-[#B1C4E5] mt-0.5">Vence en 4 días · #1089</div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 text-[10px] text-[#1CD3FF] font-medium">
                      Conciliado en tiempo real
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Active Projects Table & Inventory Alert */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  {/* Projects Table */}
                  <div className="sm:col-span-8 p-3 rounded-xl bg-[#06112B]/85 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F8FF]">
                        <FolderGit2 className="w-3.5 h-3.5 text-[#1CD3FF]" />
                        <span>Proyectos en Ejecución</span>
                      </div>
                      <span className="text-[10px] text-[#B1C4E5]">4 activos</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[11px]">
                        <thead>
                          <tr className="text-[#B1C4E5]/70 border-b border-white/10">
                            <th className="pb-1.5 font-medium">Proyecto</th>
                            <th className="pb-1.5 font-medium">Cliente</th>
                            <th className="pb-1.5 font-medium text-right">Valor</th>
                            <th className="pb-1.5 font-medium text-right">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-[#F5F8FF]">
                          <tr>
                            <td className="py-1.5 font-medium">Adecuación Sede Norte</td>
                            <td className="py-1.5 text-[#B1C4E5]">Metrocomercio SAS</td>
                            <td className="py-1.5 text-right font-mono tabular-nums">$18.400.000</td>
                            <td className="py-1.5 text-right">
                              <span className="text-[10px] text-emerald-400 font-medium">85% En curso</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-1.5 font-medium">Suministro Estructural</td>
                            <td className="py-1.5 text-[#B1C4E5]">Logística del Valle</td>
                            <td className="py-1.5 text-right font-mono tabular-nums">$9.800.000</td>
                            <td className="py-1.5 text-right">
                              <span className="text-[10px] text-[#1CD3FF] font-medium">Entregado</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Inventory Summary Card */}
                  <div className="sm:col-span-4 p-3 rounded-xl bg-[#06112B]/85 border border-white/10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#F5F8FF]">
                        <div className="flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#8F50FF]" />
                          <span>Inventario</span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400">142 ref.</span>
                      </div>

                      <div className="mt-2.5 p-2 rounded-lg bg-amber-500/10 border border-amber-500/25 text-[10px]">
                        <div className="flex items-center gap-1.5 text-amber-300 font-medium">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span>Alerta de Stock Mínimo</span>
                        </div>
                        <p className="text-[#B1C4E5] mt-0.5 text-[9px]">
                          2 insumos bajo el umbral de reorden.
                        </p>
                      </div>
                    </div>

                    <div className="text-[10px] text-[#B1C4E5] mt-2 pt-2 border-t border-white/10 flex justify-between">
                      <span>Rotación promedio</span>
                      <span className="font-mono text-[#F5F8FF] tabular-nums">18 días</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Mobile Preview Card */}
            <div className="hidden sm:block absolute -bottom-6 -right-4 w-52 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 z-20 text-[#07112B]">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="text-[10px] font-bold tracking-wide text-[#186FFF]">NOVA Mobile</span>
                <span className="text-[9px] font-medium text-emerald-600">Sincronizado</span>
              </div>
              <div className="py-2 space-y-1.5">
                <div className="text-[10px] font-semibold text-[#07112B]">Resumen Diario</div>
                <div className="p-2 rounded-lg bg-[#F1F5FD] border border-slate-200/70 text-[9px]">
                  <div className="text-slate-500">Cobro recibido</div>
                  <div className="font-mono font-bold text-emerald-700 text-[11px] tabular-nums">
                    $4.500.000 COP
                  </div>
                  <div className="text-[8px] text-slate-500">Metrocomercio SAS</div>
                </div>
                <div className="p-2 rounded-lg bg-[#F1F5FD] border border-slate-200/70 text-[9px] flex justify-between items-center">
                  <span className="text-slate-600">Proyectos activos</span>
                  <span className="font-mono font-bold text-[#186FFF] tabular-nums">4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
