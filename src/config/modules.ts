/**
 * Platform Modules Configuration for NOVA BUSINESS SUITE
 * 12 integrated modules aligned with the official Essential, Business, and Enterprise plans.
 */

export interface PlatformModule {
  id: string;
  orderNumber: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  availability: 'Essential, Business & Enterprise' | 'Business & Enterprise' | 'Enterprise';
  availabilityTag: string;
  iconName: string;
  keyCapabilities: string[];
  sampleMetric: {
    label: string;
    value: string;
    sublabel: string;
  };
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'dashboard',
    orderNumber: '01',
    title: 'Panel Principal',
    shortDescription: 'Consulta los indicadores principales de tu empresa y obtén una visión general de tu operación.',
    fullDescription: 'El centro neurálgico de tu negocio. Consolida en tiempo real tus métricas financieras, estados de proyectos en ejecución, recordatorios de cobro y alertas de inventario en una interfaz limpia y ejecutiva.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes',
    iconName: 'LayoutDashboard',
    keyCapabilities: [
      'Indicadores financieros en tiempo real',
      'Resumen de proyectos activos y avances',
      'Notificaciones y alertas prioritarias',
      'Atajos rápidos para nuevas operaciones'
    ],
    sampleMetric: {
      label: 'Visibilidad Operativa',
      value: '100%',
      sublabel: 'Datos consolidados al instante'
    }
  },
  {
    id: 'proyectos',
    orderNumber: '02',
    title: 'Proyectos',
    shortDescription: 'Registra proyectos, tablero Kanban, clientes, valores, estados y seguimiento de cada trabajo.',
    fullDescription: 'Administra el ciclo completo de cada proyecto u orden de trabajo mediante tablero Kanban y vistas de seguimiento. Vincula clientes, presupuestos pactados, fechas de entrega y responsables.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes',
    iconName: 'FolderKanban',
    keyCapabilities: [
      'Tablero Kanban y registro de órdenes de trabajo',
      'Asignación por cliente, fecha y responsable',
      'Trazabilidad de estados: En curso, Entregado, Facturado',
      'Historial de cambios y observaciones operativas'
    ],
    sampleMetric: {
      label: 'Control de Proyectos',
      value: 'Kanban',
      sublabel: 'Seguimiento riguroso de entregas'
    }
  },
  {
    id: 'clientes',
    orderNumber: '03',
    title: 'Clientes',
    shortDescription: 'Centraliza el directorio de clientes, contactos y toda su información relacionada con los proyectos.',
    fullDescription: 'Directorio empresarial unificado. Mantén los datos fiscales, contactos comerciales, historial de proyectos y ventas, saldos a favor o pendientes organizados en un solo lugar.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes',
    iconName: 'Users',
    keyCapabilities: [
      'Ficha única con datos fiscales y comerciales',
      'Histórico de proyectos y ventas por cliente',
      'Estado de cuenta y saldos pendientes',
      'Directorio de contactos y notas comerciales'
    ],
    sampleMetric: {
      label: 'Directorio Comercial',
      value: 'Unificado',
      sublabel: 'Historial completo de relación'
    }
  },
  {
    id: 'ventas',
    orderNumber: '04',
    title: 'Ventas',
    shortDescription: 'Registra ventas, cotizaciones comerciales, pedidos y movimientos vinculados a clientes e inventario.',
    fullDescription: 'Centraliza el proceso comercial de tu negocio desde la cotización hasta el cierre de cada venta. Registra productos o servicios vendidos, aplica descuentos, vincula el cliente y refleja el impacto automático en inventario y facturación.',
    availability: 'Business & Enterprise',
    availabilityTag: 'Desde Business',
    iconName: 'ShoppingBag',
    keyCapabilities: [
      'Módulo de ventas y cotizaciones comerciales',
      'Seguimiento de pedidos y cierres de negocio',
      'Asociación directa con clientes, facturas e inventario',
      'Control de descuentos, precios y resumen de ventas'
    ],
    sampleMetric: {
      label: 'Gestión Comercial',
      value: 'Integrada',
      sublabel: 'Conectado a clientes, caja e inventario'
    }
  },
  {
    id: 'facturacion',
    orderNumber: '05',
    title: 'Facturación',
    shortDescription: 'Organiza los registros de facturación, valores y documentos relacionados con tus operaciones.',
    fullDescription: 'Estructura tus comprobantes y registros de cobro con orden milimétrico. Vincula las facturas directamente a los proyectos y ventas correspondientes para evitar cobros omitidos o duplicados.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes',
    iconName: 'FileText',
    keyCapabilities: [
      'Registro ordenado de comprobantes emitidos',
      'Vinculación directa con órdenes de trabajo y ventas',
      'Control de fechas de vencimiento de pago',
      'Registro de soportes digitales y números de control'
    ],
    sampleMetric: {
      label: 'Emisión y Cobro',
      value: 'Al día',
      sublabel: 'Vinculado a cada operación comercial'
    }
  },
  {
    id: 'pagos',
    orderNumber: '06',
    title: 'Pagos y Abonos',
    shortDescription: 'Controla los pagos recibidos, abonos registrados y saldos pendientes.',
    fullDescription: 'Lleva la conciliación diaria de los recaudos de tu empresa. Registra abonos parciales, métodos de pago utilizados y consulta de inmediato el saldo pendiente de cada factura y cliente.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes',
    iconName: 'ReceiptCheck',
    keyCapabilities: [
      'Registro de abonos parciales y liquidaciones',
      'Múltiples métodos de pago (transferencia, caja, etc.)',
      'Cálculo automático de saldos restantes',
      'Comprobantes internos de recibo de caja'
    ],
    sampleMetric: {
      label: 'Recaudos y Cartera',
      value: 'En tiempo real',
      sublabel: 'Cero discrepancias en saldos'
    }
  },
  {
    id: 'costos',
    orderNumber: '07',
    title: 'Costos de Proyectos',
    shortDescription: 'Registra los costos asociados a cada proyecto y calcula su margen de utilidad real.',
    fullDescription: 'Conoce con total precisión si tus proyectos están dejando el margen esperado. Imputa materiales, mano de obra externa, insumos y compras directas a cada trabajo individual para medir la utilidad real.',
    availability: 'Enterprise',
    availabilityTag: 'Exclusivo Enterprise',
    iconName: 'Calculator',
    keyCapabilities: [
      'Imputación de costos directos por proyecto',
      'Comparativa de costo real vs. presupuesto pactado',
      'Cálculo de margen de utilidad real por trabajo',
      'Detección temprana de sobrecostos operativos'
    ],
    sampleMetric: {
      label: 'Utilidad Real',
      value: 'Por proyecto',
      sublabel: 'Margen operativo exacto'
    }
  },
  {
    id: 'gastos',
    orderNumber: '08',
    title: 'Gastos Mensuales',
    shortDescription: 'Organiza los gastos fijos y operativos mensuales para mejorar la visibilidad de tus egresos.',
    fullDescription: 'Supervisa los egresos fijos y variables que sostienen tu empresa: nómina, servicios, arriendos, software e imprevistos. Clasifica por categorías para entender en qué se gasta cada peso.',
    availability: 'Business & Enterprise',
    availabilityTag: 'Desde Business',
    iconName: 'CreditCard',
    keyCapabilities: [
      'Clasificación por centros de costo y categorías',
      'Control de gastos fijos mensuales recurrentes',
      'Registro de comprobantes de egreso',
      'Visibilidad del flujo de salida mensual'
    ],
    sampleMetric: {
      label: 'Egresos Fijos',
      value: 'Categorizados',
      sublabel: 'Control riguroso de caja'
    }
  },
  {
    id: 'balance',
    orderNumber: '09',
    title: 'Balance',
    shortDescription: 'Consulta el Balance Financiero y Estado de Resultados comparando tus indicadores por periodo.',
    fullDescription: 'Compara tus ingresos brutos, costos de operación y gastos mensuales en balances financieros y estados de resultados dinámicos por mes, trimestre o año.',
    availability: 'Enterprise',
    availabilityTag: 'Exclusivo Enterprise',
    iconName: 'Scale',
    keyCapabilities: [
      'Balance financiero y Estado de Resultados',
      'Cruce de ingresos facturados vs. costos y gastos',
      'Comparativa gráfica intermensual',
      'Datos preparados para consulta gerencial'
    ],
    sampleMetric: {
      label: 'Estado de Resultados',
      value: 'Consolidado',
      sublabel: 'Cierre periódico transparente'
    }
  },
  {
    id: 'reportes',
    orderNumber: '10',
    title: 'Reportes',
    shortDescription: 'Genera reportes avanzados para analizar proyectos, ventas, movimientos y resultados empresariales.',
    fullDescription: 'Toma decisiones con fundamentos sólidos. Exporta reportes gerenciales consolidados de rentabilidad, ventas por cliente, estado de cartera y rotación de inventario para juntas y asesores.',
    availability: 'Enterprise',
    availabilityTag: 'Exclusivo Enterprise',
    iconName: 'BarChart3',
    keyCapabilities: [
      'Reportes avanzados de proyectos, ventas y rentabilidad',
      'Informe de cartera y cobros vencidos',
      'Resumen de compras, kardex y movimientos',
      'Exportación en formatos estándar de trabajo'
    ],
    sampleMetric: {
      label: 'Análisis Ejecutivo',
      value: 'Avanzado',
      sublabel: 'Información lista para decisiones'
    }
  },
  {
    id: 'inventario',
    orderNumber: '11',
    title: 'Inventario',
    shortDescription: 'Inventario completo: administra compras, proveedores, existencias, alertas de stock y kardex.',
    fullDescription: 'Mantén el control absoluto de tus materias primas y productos terminados con trazabilidad de kardex. Registra compras a proveedores, entradas, salidas por ventas o proyectos y alertas de stock mínimo.',
    availability: 'Business & Enterprise',
    availabilityTag: 'Desde Business',
    iconName: 'PackageOpen',
    keyCapabilities: [
      'Catálogo de artículos, referencias y categorías',
      'Compras y vinculación directa con proveedores',
      'Kardex completo de entradas y salidas',
      'Alertas de punto de reorden y stock mínimo'
    ],
    sampleMetric: {
      label: 'Stock y Kardex',
      value: 'Completo',
      sublabel: 'Continuidad operativa bajo control'
    }
  },
  {
    id: 'configuracion',
    orderNumber: '12',
    title: 'Configuración',
    shortDescription: 'Administra preferencias, datos de empresa, usuarios y Configuración Avanzada en Enterprise.',
    fullDescription: 'Personaliza tu espacio de trabajo empresarial: logotipo, moneda, impuestos vigentes, datos legales, usuarios incluidos según tu plan y opciones de Configuración Avanzada en NOVA Enterprise.',
    availability: 'Essential, Business & Enterprise',
    availabilityTag: 'Todos los planes (Avanzada en Enterprise)',
    iconName: 'SlidersHorizontal',
    keyCapabilities: [
      'Datos generales y fiscales de la compañía',
      'Configuración de monedas e impuestos',
      'Administración de usuarios según límite del plan',
      'Configuración Avanzada y permisos en Enterprise'
    ],
    sampleMetric: {
      label: 'Multiempresa',
      value: 'Configurable',
      sublabel: 'Espacio adaptado a tu empresa'
    }
  }
];
