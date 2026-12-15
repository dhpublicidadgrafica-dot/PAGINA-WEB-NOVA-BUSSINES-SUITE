import React from 'react';
import { X, ShieldAlert } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07112B]/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-[#0A1D43] border border-[#B1C4E5]/20 rounded-2xl shadow-2xl overflow-hidden my-8 p-6 sm:p-8 flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between pb-4 border-b border-[#B1C4E5]/15">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#1CD3FF]" />
            <h2 id="legal-title" className="text-xl font-bold text-[#F5F8FF]">
              {isPrivacy ? 'Política de Tratamiento de Datos Personales' : 'Términos y Condiciones Comerciales'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar modal"
            className="p-1.5 text-[#B1C4E5] hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5 space-y-4 text-xs sm:text-sm text-[#B1C4E5] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                En cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong> de Colombia y demás normas concordantes sobre protección de datos personales, los datos suministrados a través del formulario de contacto y solicitud de demostración de <strong>NOVA BUSINESS SUITE</strong> serán tratados exclusivamente para:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#F5F8FF]">
                <li>Contactar al solicitante con fines de asesoría técnica y demostración comercial.</li>
                <li>Presentar cotizaciones y planes comerciales adaptados al tamaño de la organización.</li>
                <li>Brindar seguimiento a requerimientos de configuración y acceso.</li>
              </ul>
              <p>
                Sus datos no serán transferidos, comercializados ni cedidos a terceros con fines publicitarios no autorizados. Como titular, usted tiene derecho a conocer, actualizar y solicitar la rectificación o supresión de sus datos mediante solicitud a los canales oficiales de contacto.
              </p>
              <p className="text-[11px] text-[#B1C4E5]/70">
                * Nota para el propietario del aplicativo: configure los datos sociales, NIT y dirección de notificación judicial en el archivo de configuración <code>src/config/site.ts</code> previo al despliegue definitivo a producción.
              </p>
            </>
          ) : (
            <>
              <p>
                Las condiciones aquí señaladas rigen la consulta comercial de <strong>NOVA BUSINESS SUITE</strong>:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-[#F5F8FF]">
                <li><strong>Precios de Referencia:</strong> Las tarifas publicadas en moneda legal (COP) corresponden a valores base mensuales propuestos y están sujetas a la configuración de usuarios y módulos contratados en la propuesta formal.</li>
                <li><strong>Disponibilidad de Módulos:</strong> Las capacidades descritas para cada plan (Essential, Business y Enterprise) se habilitan conforme a la suscripción activa. Módulos como múltiples bodegas o trazabilidad avanzada son exclusivos de planes Enterprise.</li>
                <li><strong>Privacidad Multiempresa:</strong> Cada empresa cliente dispone de un entorno aislado de datos conforme a las políticas y reglas de seguridad suscritas.</li>
              </ul>
              <p>
                La solicitud de demostración o cotización no constituye por sí sola un contrato de prestación de servicios de software hasta tanto no se formalice la orden comercial y aceptación de términos de servicio.
              </p>
            </>
          )}
        </div>

        <div className="pt-4 border-t border-[#B1C4E5]/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#186FFF] hover:bg-[#186FFF]/90 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
