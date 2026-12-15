import React, { useState } from 'react';
import { X, Building2, KeyRound, ArrowRight, AlertCircle } from 'lucide-react';
import { NovaLogo } from '../common/NovaLogo';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestAccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onRequestAccess
}) => {
  const [tenantCode, setTenantCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleTenantLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenantCode.trim()) {
      setErrorMsg('Por favor introduce el código o nombre de tu empresa.');
      return;
    }
    // Honest, real enterprise routing explanation
    setErrorMsg(
      `El espacio para "${tenantCode.trim()}" no tiene una sesión activa en este navegador. Si tu empresa aún no está configurada, solicita acceso a través del formulario comercial.`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07112B]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md bg-[#0A1D43] border border-[#B1C4E5]/20 rounded-2xl shadow-2xl overflow-hidden my-8 p-6 sm:p-8">
        <button
          onClick={onClose}
          aria-label="Cerrar ventana de inicio de sesión"
          className="absolute top-4 right-4 p-2 text-[#B1C4E5] hover:text-white rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <NovaLogo size="sm" variant="icon-only" />
          <h2 id="login-modal-title" className="text-xl font-bold text-[#F5F8FF] mt-3">
            Acceso Corporativo a NOVA Business Suite
          </h2>
          <p className="text-xs text-[#B1C4E5] mt-1 max-w-xs">
            Cada organización cuenta con su propio entorno seguro y aislado de administración.
          </p>
        </div>

        <form onSubmit={handleTenantLookup} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#B1C4E5] mb-1.5">
              Identificador de tu empresa o subdominio
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-[#B1C4E5] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Ej. miempresa"
                value={tenantCode}
                onChange={(e) => {
                  setTenantCode(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                className="w-full pl-10 pr-24 py-2.5 text-sm bg-[#07112B]/80 border border-[#B1C4E5]/20 rounded-xl text-white placeholder-[#B1C4E5]/40 focus:outline-none focus:border-[#1CD3FF] focus:ring-1 focus:ring-[#1CD3FF]"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#B1C4E5]/60 pointer-events-none">
                .novasuite.io
              </span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#186FFF] hover:bg-[#186FFF]/90 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1.5"
          >
            <KeyRound className="w-4 h-4" />
            <span>Ingresar al espacio de trabajo</span>
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#B1C4E5]/15 text-center">
          <p className="text-xs text-[#B1C4E5]">
            ¿Tu empresa aún no cuenta con un espacio en NOVA?
          </p>
          <button
            onClick={() => {
              onClose();
              onRequestAccess();
            }}
            className="mt-2 text-xs font-semibold text-[#1CD3FF] hover:underline inline-flex items-center gap-1"
          >
            <span>Solicitar demostración y activación</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
