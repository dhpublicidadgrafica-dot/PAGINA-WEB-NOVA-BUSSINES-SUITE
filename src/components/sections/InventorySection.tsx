import React, { useState } from 'react';
import {
  Package,
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';

export const InventorySection: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | 'alert'>('all');

  const sampleProducts = [
    {
      sku: 'INS-0082',
      name: 'Perfil de Aluminio 2" Anodizado',
      category: 'Perfiles Metálicos',
      stock: 45,
      minStock: 50,
      unit: 'm',
      status: 'critical',
      lastMove: 'Salida a Proyecto Metrocomercio'
    },
    {
      sku: 'MAT-0145',
      name: 'Lámina Acrílica Cristal 3mm (1.8x2.4m)',
      category: 'Acrílicos & Polímeros',
      stock: 120,
      minStock: 30,
      unit: 'und',
      status: 'optimal',
      lastMove: 'Compra Factura #8921 a Proveedor Plásticos S.A.'
    },
    {
      sku: 'SUM-0021',
      name: 'Tornillo Autoperforante Hex 1-1/2"',
      category: 'Fijaciones & Herrajes',
      stock: 850,
      minStock: 1000,
      unit: 'und',
      status: 'critical',
      lastMove: 'Salida a Proyecto Sede Norte'
    },
    {
      sku: 'ELC-0099',
      name: 'Fuente de Poder LED 12V 10A IP67',
      category: 'Electricidad & Iluminación',
      stock: 64,
      minStock: 20,
      unit: 'und',
      status: 'optimal',
      lastMove: 'Ingreso Orden de Compra #412'
    }
  ];

  const displayedProducts =
    filterType === 'alert'
      ? sampleProducts.filter((p) => p.status === 'critical')
      : sampleProducts;

  return (
    <section className="py-20 lg:py-28 relative bg-white text-[#07112B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Value on Crisp White */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#186FFF]">
              <Package className="w-4 h-4 text-[#186FFF]" />
              <span>Módulo Destacado</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07112B] tracking-tight leading-tight text-balance">
              Tus productos bajo control. Tus operaciones más organizadas.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Controla las existencias, registra movimientos y conecta el inventario con las compras y los proyectos de tu empresa.
            </p>

            {/* 3 Key Benefits */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#186FFF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#07112B]">
                    Menos incertidumbre sobre las existencias
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-relaxed">
                    Conoce con exactitud qué insumos tienes disponibles antes de comprometer entregas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#186FFF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#07112B]">
                    Mayor trazabilidad de los movimientos
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-relaxed">
                    Cada salida queda registrada con su responsable y proyecto asignado.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#186FFF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#07112B]">
                    Mejor control de materiales y compras
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-relaxed">
                    Vincula proveedores, facturas de compra y costos unitarios sin desfases.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] text-slate-500">
                * Incluido en los planes NOVA Business y NOVA Enterprise.
              </span>
            </div>
          </div>

          {/* Right Column: High-Contrast Dark App Showcase on White Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#07112B] border border-[#0A1D43] shadow-2xl shadow-[#07112B]/20 p-5 sm:p-6 space-y-4 text-[#F5F8FF]">
              {/* Workspace Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="text-xs font-mono text-[#1CD3FF]">
                    NOVA / Módulo 11: Inventario
                  </div>
                  <h3 className="text-base font-bold text-[#F5F8FF]">
                    Control de Existencias & Movimientos
                  </h3>
                </div>

                {/* Interactive Filter Control */}
                <div className="flex items-center gap-1 bg-[#0A1D43] p-1 rounded-lg border border-white/10 shrink-0">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1.5 text-xs rounded-md font-medium transition-colors whitespace-nowrap ${
                      filterType === 'all'
                        ? 'bg-[#186FFF] text-white'
                        : 'text-[#B1C4E5] hover:text-white'
                    }`}
                  >
                    Todos (4)
                  </button>
                  <button
                    onClick={() => setFilterType('alert')}
                    className={`px-3 py-1.5 text-xs rounded-md font-medium transition-colors flex items-center gap-1 whitespace-nowrap ${
                      filterType === 'alert'
                        ? 'bg-rose-500 text-white'
                        : 'text-rose-300 hover:text-rose-200'
                    }`}
                  >
                    <AlertCircle className="w-3 h-3" />
                    <span>Bajo Mínimo (2)</span>
                  </button>
                </div>
              </div>

              {/* Quick KPIs */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#0A1D43]/80 border border-white/10">
                  <div className="text-[10px] text-[#B1C4E5]">Stock Valorizado</div>
                  <div className="text-sm font-bold font-mono text-[#F5F8FF] mt-0.5 tabular-nums">
                    $32.180.000
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#0A1D43]/80 border border-white/10">
                  <div className="text-[10px] text-[#B1C4E5]">Entradas del Mes</div>
                  <div className="text-sm font-bold font-mono text-emerald-400 mt-0.5 flex items-center gap-1 tabular-nums">
                    <ArrowDownRight className="w-3 h-3" /> +14
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#0A1D43]/80 border border-white/10">
                  <div className="text-[10px] text-[#B1C4E5]">Salidas a Proyectos</div>
                  <div className="text-sm font-bold font-mono text-[#1CD3FF] mt-0.5 flex items-center gap-1 tabular-nums">
                    <ArrowUpRight className="w-3 h-3" /> 28 órdenes
                  </div>
                </div>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[#B1C4E5]/75 border-b border-white/10">
                      <th className="pb-2 font-medium">SKU / Producto</th>
                      <th className="pb-2 font-medium">Categoría</th>
                      <th className="pb-2 font-medium text-right">Existencia</th>
                      <th className="pb-2 font-medium text-right">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#F5F8FF]">
                    {displayedProducts.map((p) => (
                      <tr key={p.sku} className="hover:bg-white/[0.03]">
                        <td className="py-2.5 pr-3">
                          <div className="font-semibold text-[#F5F8FF]">{p.name}</div>
                          <div className="text-[10px] font-mono text-[#B1C4E5]">
                            {p.sku} · {p.lastMove}
                          </div>
                        </td>
                        <td className="py-2.5 pr-3 text-[#B1C4E5] text-[11px]">{p.category}</td>
                        <td className="py-2.5 pr-3 text-right font-mono tabular-nums">
                          <span className="font-bold text-[#F5F8FF]">{p.stock}</span> {p.unit}
                          <span className="text-[10px] text-[#B1C4E5]/70 block">
                            Mín: {p.minStock}
                          </span>
                        </td>
                        <td className="py-2.5 text-right whitespace-nowrap">
                          {p.status === 'critical' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
                              <AlertCircle className="w-3.5 h-3.5" /> Reorden
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium text-emerald-400">
                              Óptimo
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Bottom Strip */}
              <div className="p-3 rounded-xl bg-[#0A1D43]/70 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B1C4E5]">
                <span>Integrado con módulo de Proyectos y Compras a Proveedores</span>
                <span className="font-mono text-[10px] text-[#1CD3FF]">Sincronización activa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
