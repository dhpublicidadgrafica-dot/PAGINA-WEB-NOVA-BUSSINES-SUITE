import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckSquare,
  Square,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check
} from 'lucide-react';
import { PLATFORM_MODULES } from '../../config/modules';
import { getPlanModuleIds, PlanId } from '../../config/plans';
import { SITE_CONFIG } from '../../config/site';

interface LeadFormProps {
  initialPlan?: PlanId;
  initialModule?: string;
  onOpenPrivacy: () => void;
}

export interface LeadFormData {
  fullName: string;
  companyName: string;
  email: string;
  whatsapp: string;
  companySize: string;
  interestedPlan: PlanId;
  interestedModules: string[];
  consentAccepted: boolean;
  submittedAt?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  initialPlan = 'business',
  initialModule,
  onOpenPrivacy
}) => {
  const [formData, setFormData] = useState<LeadFormData>(() => {
    const baseModules = getPlanModuleIds(initialPlan);
    return {
      fullName: '',
      companyName: '',
      email: '',
      whatsapp: '',
      companySize: '1-5 colaboradores',
      interestedPlan: initialPlan,
      interestedModules: initialModule
        ? Array.from(new Set([...baseModules, initialModule]))
        : baseModules,
      consentAccepted: false
    };
  });

  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<LeadFormData | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handlePlanChange = (nextPlan: PlanId) => {
    setFormData((prev) => ({
      ...prev,
      interestedPlan: nextPlan,
      interestedModules: getPlanModuleIds(nextPlan)
    }));
    setErrors((prev) => ({ ...prev, interestedModules: undefined }));
  };

  useEffect(() => {
    if (initialPlan) {
      setFormData((prev) => ({
        ...prev,
        interestedPlan: initialPlan,
        interestedModules: getPlanModuleIds(initialPlan)
      }));
    }
  }, [initialPlan]);

  useEffect(() => {
    if (initialModule) {
      setFormData((prev) => ({
        ...prev,
        interestedModules: Array.from(new Set([...prev.interestedModules, initialModule]))
      }));
    }
  }, [initialModule]);

  const toggleModule = (id: string) => {
    setFormData((prev) => {
      const exists = prev.interestedModules.includes(id);
      return {
        ...prev,
        interestedModules: exists
          ? prev.interestedModules.filter((m) => m !== id)
          : [...prev.interestedModules, id]
      };
    });
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Por favor ingresa tu nombre completo.';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Ingresa el nombre o razón social de tu empresa.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = 'Introduce una dirección de correo corporativo válida.';
    }

    if (!formData.whatsapp.trim() || formData.whatsapp.length < 7) {
      newErrors.whatsapp = 'Introduce un número de WhatsApp de contacto válido.';
    }

    if (formData.interestedModules.length === 0) {
      newErrors.interestedModules = 'Selecciona al menos un módulo de interés.';
    }

    if (!formData.consentAccepted) {
      newErrors.consentAccepted =
        'Debes autorizar el tratamiento de datos para procesar la solicitud.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const newLead: LeadFormData = {
      ...formData,
      submittedAt: new Date().toISOString()
    };

    setTimeout(() => {
      try {
        const stored = localStorage.getItem('nova_leads');
        const list = stored ? JSON.parse(stored) : [];
        list.push(newLead);
        localStorage.setItem('nova_leads', JSON.stringify(list));
      } catch {
        // Fallback silently if storage unavailable
      }

      setIsSubmitting(false);
      setSubmissionSuccess(newLead);
    }, 600);
  };

  const generateWhatsAppUrl = () => {
    if (!submissionSuccess) return '#';
    const modulesNames = PLATFORM_MODULES.filter((m) =>
      submissionSuccess.interestedModules.includes(m.id)
    )
      .map((m) => m.title)
      .join(', ');

    const text = encodeURIComponent(
      `Hola, equipo comercial de NOVA Business Suite.\n\nMi nombre es *${submissionSuccess.fullName}* de la empresa *${submissionSuccess.companyName}*.\n\nEstoy interesado en una demostración del plan *${submissionSuccess.interestedPlan.toUpperCase()}*.\nTamaño de equipo: ${submissionSuccess.companySize}.\nMódulos de interés: ${modulesNames}.\n\nCorreo: ${submissionSuccess.email}\nWhatsApp: ${submissionSuccess.whatsapp}`
    );

    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`;
  };

  const handleCopySummary = () => {
    if (!submissionSuccess) return;
    const modulesNames = PLATFORM_MODULES.filter((m) =>
      submissionSuccess.interestedModules.includes(m.id)
    )
      .map((m) => m.title)
      .join(', ');

    const text = `Solicitud NOVA Business Suite:\nNombre: ${submissionSuccess.fullName}\nEmpresa: ${submissionSuccess.companyName}\nCorreo: ${submissionSuccess.email}\nWhatsApp: ${submissionSuccess.whatsapp}\nPlan: ${submissionSuccess.interestedPlan}\nTamaño: ${submissionSuccess.companySize}\nMódulos: ${modulesNames}`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div
      id="solicitud"
      className="w-full max-w-3xl mx-auto rounded-3xl bg-white text-[#07112B] border border-white/20 p-6 sm:p-10 shadow-2xl shadow-[#030918]/50 relative"
    >
      {/* Form Top Bar */}
      <div className="mb-6 pb-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-bold text-[#07112B] text-sm">
          Solicita tu demostración personalizada
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#186FFF]">
          Atención comercial directa
        </span>
      </div>

      {submissionSuccess ? (
        <div className="space-y-6 text-center py-4 animate-in fade-in duration-300">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#07112B]">
              Solicitud preparada correctamente
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
              Tus datos fueron validados y guardados en esta sesión. Envía tu solicitud directamente por WhatsApp a un asesor comercial o copia el resumen.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F4F7FE] border border-slate-200 text-left text-xs space-y-1.5 text-[#07112B]">
            <div>
              <strong>Contacto:</strong> {submissionSuccess.fullName} (
              {submissionSuccess.companyName})
            </div>
            <div>
              <strong>Plan elegido:</strong> NOVA {submissionSuccess.interestedPlan.toUpperCase()}
            </div>
            <div>
              <strong>Correo:</strong> {submissionSuccess.email} · <strong>WhatsApp:</strong>{' '}
              {submissionSuccess.whatsapp}
            </div>
            <div>
              <strong>Módulos solicitados:</strong>{' '}
              {PLATFORM_MODULES.filter((m) =>
                submissionSuccess.interestedModules.includes(m.id)
              )
                .map((m) => m.title)
                .join(', ')}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Enviar solicitud por WhatsApp Oficial</span>
            </a>

            <button
              onClick={handleCopySummary}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs bg-slate-100 hover:bg-slate-200 text-[#07112B] transition-colors"
            >
              {copiedSummary ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>
                {copiedSummary ? '¡Copiado al portapapeles!' : 'Copiar datos de solicitud'}
              </span>
            </button>
          </div>

          <button
            onClick={() => setSubmissionSuccess(null)}
            className="text-xs font-medium text-slate-500 hover:text-[#186FFF] transition-colors mt-4 block mx-auto underline"
          >
            Realizar otra solicitud
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nombre */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Nombre completo *
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Ej. Carlos Mendoza"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border rounded-xl text-[#07112B] placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${
                  errors.fullName
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-[#186FFF] focus:ring-[#186FFF]/20'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </p>
              )}
            </div>

            {/* Empresa */}
            <div>
              <label
                htmlFor="companyName"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Nombre de la empresa *
              </label>
              <input
                id="companyName"
                type="text"
                placeholder="Ej. Andina de Servicios SAS"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border rounded-xl text-[#07112B] placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${
                  errors.companyName
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-[#186FFF] focus:ring-[#186FFF]/20'
                }`}
              />
              {errors.companyName && (
                <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.companyName}
                </p>
              )}
            </div>

            {/* Correo Electrónico */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Correo corporativo *
              </label>
              <input
                id="email"
                type="email"
                placeholder="carlos@empresa.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border rounded-xl text-[#07112B] placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${
                  errors.email
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-[#186FFF] focus:ring-[#186FFF]/20'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.email}
                </p>
              )}
            </div>

            {/* WhatsApp */}
            <div>
              <label
                htmlFor="whatsapp"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                WhatsApp de contacto *
              </label>
              <input
                id="whatsapp"
                type="tel"
                placeholder="+57 300 000 0000"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className={`w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border rounded-xl text-[#07112B] placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 ${
                  errors.whatsapp
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-[#186FFF] focus:ring-[#186FFF]/20'
                }`}
              />
              {errors.whatsapp && (
                <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.whatsapp}
                </p>
              )}
            </div>

            {/* Tamaño de empresa */}
            <div>
              <label
                htmlFor="companySize"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Tamaño de empresa
              </label>
              <select
                id="companySize"
                value={formData.companySize}
                onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border border-slate-200 rounded-xl text-[#07112B] focus:outline-none focus:bg-white focus:border-[#186FFF] focus:ring-2 focus:ring-[#186FFF]/20"
              >
                <option value="1-5 colaboradores">1 a 5 colaboradores (Microempresa)</option>
                <option value="6-20 colaboradores">6 a 20 colaboradores (Pequeña)</option>
                <option value="21-50 colaboradores">21 a 50 colaboradores (Mediana)</option>
                <option value="50+ colaboradores">Más de 50 colaboradores (Corporativa)</option>
              </select>
            </div>

            {/* Plan de interés */}
            <div>
              <label
                htmlFor="interestedPlan"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Plan de interés
              </label>
              <select
                id="interestedPlan"
                value={formData.interestedPlan}
                onChange={(e) => handlePlanChange(e.target.value as PlanId)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#F8FAFF] border border-slate-200 rounded-xl text-[#07112B] focus:outline-none focus:bg-white focus:border-[#186FFF] focus:ring-2 focus:ring-[#186FFF]/20"
              >
                <option value="essential">NOVA Essential ($49.900 COP/mes · 2 usuarios)</option>
                <option value="business">NOVA Business ($99.900 COP/mes · 5 usuarios) · Recomendado</option>
                <option value="enterprise">NOVA Enterprise ($249.900 COP/mes · 10 usuarios)</option>
              </select>
            </div>
          </div>

          {/* Módulos de interés */}
          <div className="pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="block text-xs font-semibold text-slate-700">
                Módulos que deseas conocer *{' '}
                <span className="font-normal text-slate-500">
                  (se seleccionan según el plan elegido)
                </span>
              </span>
              <span className="text-[11px] font-semibold text-[#186FFF] tabular-nums">
                {formData.interestedModules.length} seleccionados
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PLATFORM_MODULES.map((m) => {
                const isChecked = formData.interestedModules.includes(m.id);
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => toggleModule(m.id)}
                    className={`p-2.5 rounded-lg text-left text-xs flex items-center gap-2 border transition-colors ${
                      isChecked
                        ? 'bg-[#EAF2FF] border-[#186FFF]/50 text-[#07112B] font-semibold'
                        : 'bg-[#F8FAFF] border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-3.5 h-3.5 text-[#186FFF] shrink-0" />
                    ) : (
                      <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                    <span className="truncate">{m.title}</span>
                  </button>
                );
              })}
            </div>
            {errors.interestedModules && (
              <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.interestedModules}
              </p>
            )}
          </div>

          {/* Consentimiento Habeas Data */}
          <div className="pt-2">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
              <input
                type="checkbox"
                checked={formData.consentAccepted}
                onChange={(e) => setFormData({ ...formData, consentAccepted: e.target.checked })}
                className="mt-0.5 rounded border-slate-300 text-[#186FFF] focus:ring-[#186FFF]"
              />
              <span>
                Autorizo el tratamiento de mis datos personales para recibir la demostración comercial y asesoría técnica de conformidad con la{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-[#186FFF] font-semibold underline hover:text-[#0A1D43]"
                >
                  política de privacidad
                </button>
                .
              </span>
            </label>
            {errors.consentAccepted && (
              <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.consentAccepted}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#186FFF] hover:bg-[#135CE0] active:scale-[0.99] disabled:opacity-50 transition-all shadow-lg shadow-[#186FFF]/25 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Procesando solicitud...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Enviar solicitud de demostración</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
