/**
 * Centralized commercial configuration for NOVA BUSINESS SUITE
 * Official plans, monthly & annual pricing (COP), user limits, and enabled modules.
 */

export type PlanId = 'essential' | 'business' | 'enterprise';

export interface PricingPlan {
  id: PlanId;
  name: string;
  tagline: string;
  badge?: string;
  priceMonthlyCOP: number;
  priceAnnualCOP: number;
  priceFormatted: string;
  priceAnnualFormatted: string;
  period: string;
  targetCompany: string;
  userLimit: string;
  description: string;
  moduleIds: string[];
  enabledModulesLabels: string[];
  features: string[];
  highlight?: boolean;
  ctaText: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'essential',
    name: 'NOVA Essential',
    tagline: 'Para iniciar con orden y control',
    priceMonthlyCOP: 49900,
    priceAnnualCOP: 499000,
    priceFormatted: '$49.900 COP',
    priceAnnualFormatted: '$499.000 COP',
    period: 'al mes',
    targetCompany: 'Pequeñas empresas y profesionales independientes',
    userLimit: 'Hasta 2 usuarios',
    description:
      'Gestión comercial y operativa esencial para pequeñas empresas y profesionales independientes.',
    moduleIds: ['dashboard', 'proyectos', 'clientes', 'facturacion', 'pagos', 'configuracion'],
    enabledModulesLabels: [
      'Panel Principal',
      'Proyectos',
      'Clientes',
      'Facturación',
      'Pagos y Abonos',
      'Configuración'
    ],
    features: [
      'Hasta 2 usuarios incluidos',
      'Panel Principal de control operativo',
      'Gestión de Proyectos y Tablero Kanban',
      'Directorio de Clientes y Contactos',
      'Facturación y control de Pagos y Abonos',
      'Configuración de espacio de empresa'
    ],
    highlight: false,
    ctaText: 'Elegir Essential'
  },
  {
    id: 'business',
    name: 'NOVA Business',
    tagline: 'Nuestra solución más elegida para crecer',
    badge: 'RECOMENDADO',
    priceMonthlyCOP: 99900,
    priceAnnualCOP: 999000,
    priceFormatted: '$99.900 COP',
    priceAnnualFormatted: '$999.000 COP',
    period: 'al mes',
    targetCompany: 'Empresas en crecimiento',
    userLimit: 'Hasta 5 usuarios',
    description:
      'Control comercial, inventario completo y gastos fijos para empresas en crecimiento.',
    moduleIds: [
      'dashboard',
      'proyectos',
      'clientes',
      'ventas',
      'facturacion',
      'pagos',
      'gastos',
      'inventario',
      'configuracion'
    ],
    enabledModulesLabels: [
      'Panel Principal',
      'Proyectos',
      'Ventas',
      'Clientes',
      'Inventario',
      'Facturación',
      'Pagos y Abonos',
      'Gastos Mensuales',
      'Configuración'
    ],
    features: [
      'Hasta 5 usuarios incluidos',
      'Todo lo incluido en Essential',
      'Módulo de Ventas y Cotizaciones comerciales',
      'Inventario Completo: compras, proveedores, stock y kardex',
      'Gestión de Gastos Mensuales operativos'
    ],
    highlight: true,
    ctaText: 'Elegir Business'
  },
  {
    id: 'enterprise',
    name: 'NOVA Enterprise',
    tagline: 'Potencia administrativa superior',
    priceMonthlyCOP: 249900,
    priceAnnualCOP: 2499000,
    priceFormatted: '$249.900 COP',
    priceAnnualFormatted: '$2.499.000 COP',
    period: 'al mes',
    targetCompany: 'Empresas con operaciones avanzadas y control gerencial',
    userLimit: 'Hasta 10 usuarios',
    description:
      'Potencia administrativa superior, costeo de proyectos, balances financieros y reportes avanzados.',
    moduleIds: [
      'dashboard',
      'proyectos',
      'clientes',
      'ventas',
      'facturacion',
      'pagos',
      'costos',
      'gastos',
      'balance',
      'reportes',
      'inventario',
      'configuracion'
    ],
    enabledModulesLabels: [
      'Panel Principal',
      'Proyectos',
      'Ventas',
      'Clientes',
      'Inventario',
      'Facturación',
      'Pagos y Abonos',
      'Gastos Mensuales',
      'Costos de Proyectos',
      'Balance',
      'Reportes',
      'Configuración Avanzada'
    ],
    features: [
      'Hasta 10 usuarios incluidos',
      'Todo lo incluido en Business',
      'Costos de Proyectos y margen de utilidad real',
      'Balance Financiero y Estado de Resultados',
      'Reportes gerenciales y analítica avanzada',
      'Configuración Avanzada de empresa y permisos'
    ],
    highlight: false,
    ctaText: 'Elegir Enterprise'
  }
];

export const getPlanModuleIds = (planId: PlanId): string[] => {
  const plan = PRICING_PLANS.find((p) => p.id === planId);
  return plan ? [...plan.moduleIds] : [];
};

export interface ModuleComparisonRow {
  moduleName: string;
  category: string;
  essential: 'included' | 'optional' | 'excluded';
  business: 'included' | 'optional' | 'excluded';
  enterprise: 'included' | 'optional' | 'excluded';
  details: string;
}

export const MODULE_COMPARISON_MATRIX: ModuleComparisonRow[] = [
  {
    moduleName: 'Panel Principal (Dashboard)',
    category: 'Gestión General',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Indicadores clave, resumen de actividad operativa y accesos directos'
  },
  {
    moduleName: 'Proyectos y Tablero Kanban',
    category: 'Operaciones',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Valores, estados de avance, entregas, responsables y seguimiento'
  },
  {
    moduleName: 'Clientes y Contactos',
    category: 'Comercial',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Directorio de clientes, datos comerciales, historial y saldos'
  },
  {
    moduleName: 'Facturación',
    category: 'Finanzas',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Registro de cobros, soportes y documentos emitidos'
  },
  {
    moduleName: 'Pagos y Abonos',
    category: 'Finanzas',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Control de recaudos recibidos, abonos parciales y saldos pendientes'
  },
  {
    moduleName: 'Ventas y Cotizaciones',
    category: 'Comercial',
    essential: 'excluded',
    business: 'included',
    enterprise: 'included',
    details: 'Registro de ventas, cotizaciones comerciales, pedidos y cierres'
  },
  {
    moduleName: 'Inventario Completo y Kardex',
    category: 'Inventario',
    essential: 'excluded',
    business: 'included',
    enterprise: 'included',
    details: 'Catálogo, compras, proveedores, movimientos, alertas de stock y kardex'
  },
  {
    moduleName: 'Gastos Mensuales',
    category: 'Finanzas',
    essential: 'excluded',
    business: 'included',
    enterprise: 'included',
    details: 'Categorización de egresos operativos y gastos fijos mensuales'
  },
  {
    moduleName: 'Costos de Proyectos',
    category: 'Finanzas',
    essential: 'excluded',
    business: 'excluded',
    enterprise: 'included',
    details: 'Costeo directo por proyecto y cálculo del margen de utilidad real'
  },
  {
    moduleName: 'Balance y Estado de Resultados',
    category: 'Finanzas',
    essential: 'excluded',
    business: 'excluded',
    enterprise: 'included',
    details: 'Balance financiero, comparativas de ingresos vs. egresos y resultado neto'
  },
  {
    moduleName: 'Reportes Avanzados',
    category: 'Analítica',
    essential: 'excluded',
    business: 'excluded',
    enterprise: 'included',
    details: 'Reportes gerenciales consolidados de proyectos, ventas, cartera y rentabilidad'
  },
  {
    moduleName: 'Configuración de Empresa',
    category: 'Administración',
    essential: 'included',
    business: 'included',
    enterprise: 'included',
    details: 'Hasta 2 usuarios en Essential, 5 en Business y 10 en Enterprise'
  },
  {
    moduleName: 'Configuración Avanzada',
    category: 'Seguridad',
    essential: 'excluded',
    business: 'excluded',
    enterprise: 'included',
    details: 'Parámetros avanzados de organización, políticas y permisos granulares'
  }
];
