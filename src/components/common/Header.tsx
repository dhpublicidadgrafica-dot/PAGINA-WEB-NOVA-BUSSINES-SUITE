import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, UserCircle2 } from 'lucide-react';
import { NovaLogo } from './NovaLogo';
import { SITE_CONFIG } from '../../config/site';

interface HeaderProps {
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDemo, onOpenLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07112B]/90 backdrop-blur-md border-b border-[#B1C4E5]/10 shadow-lg shadow-[#07112B]/50 py-3'
          : 'bg-[#07112B]/70 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark / Logo */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186FFF] rounded-lg"
            aria-label="Ir al inicio de NOVA Business Suite"
          >
            <NovaLogo size="md" variant="full" />
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wide text-[#B1C4E5]">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-white transition-colors duration-150 py-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1CD3FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#B1C4E5] hover:text-white rounded-lg hover:bg-white/5 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186FFF]"
            >
              <UserCircle2 className="w-4 h-4 text-[#1CD3FF]" />
              <span>Iniciar sesión</span>
            </button>

            <a
              href={SITE_CONFIG.freeDemo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold tracking-wide text-white bg-[#186FFF] hover:bg-[#297BFF] active:scale-[0.98] rounded-lg shadow-sm shadow-[#186FFF]/30 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CD3FF]"
            >
              <span>{SITE_CONFIG.freeDemo.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={SITE_CONFIG.freeDemo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-bold text-white bg-[#186FFF] rounded-lg whitespace-nowrap"
            >
              {SITE_CONFIG.freeDemo.ctaLabel}
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="p-2 text-[#B1C4E5] hover:text-white rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#186FFF]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#B1C4E5]/15 bg-[#07112B]/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-2.5 text-sm font-medium text-[#B1C4E5] hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#B1C4E5]/10 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-2.5 px-4 text-xs font-medium text-[#B1C4E5] hover:text-white rounded-lg bg-white/5 flex items-center justify-center gap-2"
            >
              <UserCircle2 className="w-4 h-4 text-[#1CD3FF]" />
              <span>Iniciar sesión corporativa</span>
            </button>
            <a
              href={SITE_CONFIG.freeDemo.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-[#186FFF] rounded-lg shadow-sm flex items-center justify-center gap-2"
            >
              <span>{SITE_CONFIG.freeDemo.ctaLabel} · 15 días</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-2 px-4 text-xs font-medium text-[#1CD3FF] hover:text-white rounded-lg transition-colors"
            >
              Solicitar asesoría comercial
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
