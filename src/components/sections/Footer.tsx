import React from 'react';
import { Mail, MessageSquare, ShieldCheck, Lock } from 'lucide-react';
import { NovaLogo } from '../common/NovaLogo';
import { SITE_CONFIG } from '../../config/site';
import { PRICING_PLANS } from '../../config/plans';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenLogin: () => void;
  onSelectPlan: (planId: 'essential' | 'business' | 'enterprise') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacy,
  onOpenTerms,
  onOpenLogin,
  onSelectPlan
}) => {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#040B1C] border-t border-white/10 pt-16 pb-12 text-[#B1C4E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <NovaLogo size="md" variant="full" />
            <p className="text-xs text-[#B1C4E5] leading-relaxed max-w-sm mt-3">
              {SITE_CONFIG.brandDescription}
            </p>
            <div className="text-[11px] text-[#B1C4E5]/80 flex items-center gap-1.5 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#1CD3FF]" />
              <span>Plataforma con arquitectura multiempresa aislada.</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F8FF]">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Commercial Plans */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F8FF]">
              Planes Comerciales
            </h4>
            <ul className="space-y-2 text-xs">
              {PRICING_PLANS.map((plan) => (
                <li key={plan.id}>
                  <button
                    onClick={() => {
                      onSelectPlan(plan.id);
                      const el = document.getElementById('demo');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#1CD3FF] transition-colors text-left flex items-center justify-between w-full gap-2"
                  >
                    <span>{plan.name}</span>
                    <span className="text-[10px] font-mono text-[#1CD3FF]/85 tabular-nums">
                      {plan.priceFormatted}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Tenant Access */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F8FF]">
              Contacto Comercial
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#1CD3FF] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {SITE_CONFIG.contact.whatsappFormatted}
                </a>
              </li>
              <li className="text-[11px] text-[#B1C4E5]/75 pt-1">
                {SITE_CONFIG.contact.schedule}
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.06] border border-white/15 text-xs text-[#F5F8FF] hover:border-[#1CD3FF]/45 hover:bg-white/[0.1] transition-colors whitespace-nowrap"
                >
                  <Lock className="w-3 h-3 text-[#1CD3FF]" />
                  <span>Acceso de empresas</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B1C4E5]/75">
          <div>
            © {currentYear} {SITE_CONFIG.brandName}. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Política de Privacidad
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              Términos y Condiciones
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
