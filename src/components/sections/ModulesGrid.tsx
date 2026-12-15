import React from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  FileText,
  Receipt,
  Calculator,
  CreditCard,
  Scale,
  BarChart3,
  PackageOpen,
  SlidersHorizontal,
  ShoppingBag,
  ArrowUpRight
} from 'lucide-react';
import { PLATFORM_MODULES, PlatformModule } from '../../config/modules';

interface ModulesGridProps {
  onOpenModuleDetail: (module: PlatformModule) => void;
}

export const ModulesGrid: React.FC<ModulesGridProps> = ({ onOpenModuleDetail }) => {
  const getIconConfig = (name: string) => {
    switch (name) {
      case 'LayoutDashboard':
        return { icon: <LayoutDashboard className="w-5 h-5 text-[#186FFF]" />, bg: 'bg-[#EAF2FF]' };
      case 'FolderKanban':
        return { icon: <FolderKanban className="w-5 h-5 text-[#0A1D43]" />, bg: 'bg-[#EDF2FA]' };
      case 'Users':
        return { icon: <Users className="w-5 h-5 text-[#7C3AED]" />, bg: 'bg-[#F3EEFF]' };
      case 'ShoppingBag':
        return { icon: <ShoppingBag className="w-5 h-5 text-emerald-700" />, bg: 'bg-emerald-50' };
      case 'FileText':
        return { icon: <FileText className="w-5 h-5 text-[#0284C7]" />, bg: 'bg-[#E6F6FE]' };
      case 'ReceiptCheck':
        return { icon: <Receipt className="w-5 h-5 text-emerald-700" />, bg: 'bg-emerald-50' };
      case 'Calculator':
        return { icon: <Calculator className="w-5 h-5 text-[#186FFF]" />, bg: 'bg-[#EAF2FF]' };
      case 'CreditCard':
        return { icon: <CreditCard className="w-5 h-5 text-[#7C3AED]" />, bg: 'bg-[#F3EEFF]' };
      case 'Scale':
        return { icon: <Scale className="w-5 h-5 text-amber-700" />, bg: 'bg-amber-50' };
      case 'BarChart3':
        return { icon: <BarChart3 className="w-5 h-5 text-[#0284C7]" />, bg: 'bg-[#E6F6FE]' };
      case 'PackageOpen':
        return { icon: <PackageOpen className="w-5 h-5 text-[#7C3AED]" />, bg: 'bg-[#F3EEFF]' };
      case 'SlidersHorizontal':
        return { icon: <SlidersHorizontal className="w-5 h-5 text-slate-700" />, bg: 'bg-slate-100' };
      default:
        return { icon: <LayoutDashboard className="w-5 h-5 text-[#186FFF]" />, bg: 'bg-[#EAF2FF]' };
    }
  };

  return (
    <section id="modulos" className="py-20 lg:py-28 relative bg-white text-[#07112B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#186FFF] mb-3">
            Ecosistema de Gestión
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07112B] tracking-tight leading-tight text-balance">
            Módulos Diseñados para Cada Área de tu Empresa
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Explora las capacidades operativas integradas en NOVA BUSINESS SUITE. Haz clic en cualquier módulo para consultar su alcance detallado.
          </p>
        </div>

        {/* 12 Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORM_MODULES.map((module) => {
            const { icon, bg } = getIconConfig(module.iconName);

            return (
              <div
                key={module.id}
                onClick={() => onOpenModuleDetail(module)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenModuleDetail(module);
                  }
                }}
                className="p-6 rounded-2xl bg-[#F8FAFF] border border-slate-200/90 hover:bg-white hover:border-[#186FFF]/50 hover:shadow-lg hover:shadow-[#0A1D43]/[0.06] transition-all duration-200 cursor-pointer flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186FFF]"
              >
                <div>
                  {/* Header: Icon & clean unboxed metadata */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${bg}`}
                    >
                      {icon}
                    </div>
                    <div className="text-right text-[11px] text-slate-500 font-medium leading-tight">
                      <span className="font-mono text-[#186FFF] font-semibold">
                        {module.orderNumber}
                      </span>
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span>{module.availabilityTag}</span>
                    </div>
                  </div>

                  {/* Module Title */}
                  <h3 className="text-lg font-bold text-[#07112B] group-hover:text-[#186FFF] transition-colors">
                    {module.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed">
                    {module.shortDescription}
                  </p>
                </div>

                {/* Card Footer: Detail Link */}
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-[#186FFF] transition-colors">
                  <span>Ver capacidades</span>
                  <ArrowUpRight className="w-4 h-4 text-[#186FFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
