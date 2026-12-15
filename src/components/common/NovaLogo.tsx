import React from 'react';
import novaLogoImg from '../../assets/nova-logo.png';

interface NovaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon-only';
  theme?: 'dark' | 'light';
  animated?: boolean;
}

export const NovaLogo: React.FC<NovaLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  theme = 'dark',
  animated = false
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const pixelSizes = {
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64
  };

  const textSizes = {
    sm: { main: 'text-base tracking-wider', sub: 'text-[9px] tracking-[0.22em]' },
    md: { main: 'text-xl tracking-wider', sub: 'text-[10px] tracking-[0.25em]' },
    lg: { main: 'text-2xl tracking-wider', sub: 'text-[11px] tracking-[0.28em]' },
    xl: { main: 'text-3xl tracking-wider', sub: 'text-[13px] tracking-[0.3em]' }
  };

  const isLight = theme === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official NOVA Emblem */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center rounded-full ${
          isLight ? 'ring-1 ring-[#07112B]/15 shadow-sm' : ''
        }`}
      >
        {!isLight && (
          <div className="absolute inset-0 bg-gradient-to-tr from-[#186FFF]/25 via-[#1CD3FF]/15 to-[#8F50FF]/20 rounded-full blur-[6px] pointer-events-none" />
        )}
        <img
          src={novaLogoImg}
          alt="Logo oficial de NOVA Business Suite"
          width={pixelSizes[size]}
          height={pixelSizes[size]}
          draggable={false}
          className={`w-full h-full object-contain rounded-full relative z-10 ${
            animated ? 'transition-transform duration-500 hover:scale-105' : ''
          }`}
        />
      </div>

      {variant === 'full' && (
        <div className="flex flex-col justify-center leading-none">
          <span
            className={`font-extrabold ${textSizes[size].main} font-sans ${
              isLight ? 'text-[#07112B]' : 'text-[#F5F8FF]'
            }`}
          >
            NOVA
          </span>
          <span
            className={`font-semibold uppercase ${textSizes[size].sub} font-sans mt-0.5 ${
              isLight ? 'text-[#475569]' : 'text-[#B1C4E5]'
            }`}
          >
            Business Suite
          </span>
        </div>
      )}
    </div>
  );
};
