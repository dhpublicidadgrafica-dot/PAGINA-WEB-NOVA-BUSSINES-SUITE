/**
 * Centralized Site and Brand Configuration for NOVA BUSINESS SUITE
 */

export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'NOVA BUSINESS SUITE',
  shortName: 'NOVA',
  brandTagline: 'El centro de control inteligente de las empresas modernas.',
  brandSubtitle: 'Gestiona. Crece. Toma mejores decisiones.',
  brandHeroTitle: 'Tu negocio, en control.',
  brandDescription: 'NOVA centraliza los procesos clave de tu empresa en una sola plataforma. Organiza tus proyectos, clientes, finanzas e inventario con mayor claridad y control.',
  
  // Commercial Contact settings (editable as needed)
  contact: {
    email: 'comercial@novabusinesssuite.com',
    whatsappNumber: '+573001234567', // Official format: +[country][number]
    whatsappFormatted: '+57 300 123 4567',
    hasConfiguredWhatsapp: true, // Controlled flag
    operatingCountry: 'Colombia',
    currency: 'COP',
    schedule: 'Lunes a viernes: 8:00 a. m. - 6:00 p. m. (COT)'
  },

  freeDemo: {
    url: 'https://app.novasuite.com.co/#/register',
    durationDays: 15,
    ctaLabel: 'DEMO GRATIS',
    summary: 'Prueba gratis durante 15 días. Registra la información de tu empresa totalmente gratis y accede al plan seleccionado.'
  },

  navItems: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Plataforma', href: '#plataforma' },
    { label: 'Módulos', href: '#modulos' },
    { label: 'Planes', href: '#planes' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Preguntas frecuentes', href: '#faq' }
  ] as NavItem[],

  trustPillars: [
    {
      title: 'Organización',
      description: 'Estructura unificada para proyectos, clientes y registros.'
    },
    {
      title: 'Control financiero',
      description: 'Monitoreo constante de facturas, abonos, saldos y gastos.'
    },
    {
      title: 'Trazabilidad',
      description: 'Seguimiento exacto de cada movimiento y estado operativo.'
    },
    {
      title: 'Crecimiento',
      description: 'Capacidad modular que acompaña la evolución de tu negocio.'
    }
  ],

  problems: [
    {
      id: 'p1',
      title: 'PROCESOS DESORGANIZADOS',
      description: 'La información está repartida entre hojas de cálculo, documentos y diferentes herramientas.'
    },
    {
      id: 'p2',
      title: 'POCA VISIBILIDAD FINANCIERA',
      description: 'Es difícil identificar rápidamente facturas pendientes, abonos, saldos, costos y gastos.'
    },
    {
      id: 'p3',
      title: 'PROYECTOS SIN TRAZABILIDAD',
      description: 'Necesitas conocer el estado de cada proyecto, sus costos y su rentabilidad.'
    },
    {
      id: 'p4',
      title: 'INVENTARIO SIN CONTROL',
      description: 'Los faltantes, las compras y los movimientos necesitan un seguimiento confiable.'
    }
  ],

  workflowSteps: [
    {
      step: '01',
      title: 'CREA TU ESPACIO GRATIS',
      description: 'Registra tu empresa totalmente gratis y activa tu prueba de 15 días con la información de tu negocio.'
    },
    {
      step: '02',
      title: 'ELIGE TU PLAN',
      description: 'Selecciona el plan que mejor se adapta a las necesidades de tu negocio y pruébalo sin costo.'
    },
    {
      step: '03',
      title: 'ORGANIZA TU EQUIPO',
      description: 'Invita a los usuarios que necesites y configura sus permisos según las funciones disponibles.'
    },
    {
      step: '04',
      title: 'CENTRALIZA TU GESTIÓN',
      description: 'Comienza a registrar y consultar la información de tu empresa.'
    }
  ],

  securityPillars: [
    {
      title: 'Espacios de trabajo separados',
      description: 'Cada empresa opera dentro de un entorno aislado donde sus datos comerciales y financieros permanecen independientes.'
    },
    {
      title: 'Administración de usuarios',
      description: 'Gestiona los integrantes de tu equipo con credenciales individuales y acceso controlado a cada sección.'
    },
    {
      title: 'Roles y permisos',
      description: 'Define perfiles con facultades específicas: visualización, creación de registros, facturación o reportes confidenciales.'
    },
    {
      title: 'Gestión de suscripciones y módulos',
      description: 'Activa o ajusta los módulos habilitados de acuerdo con el plan comercial asignado a cada organización.'
    }
  ],

  benefits: [
    {
      title: 'ORGANIZACIÓN',
      description: 'Centraliza información importante del negocio.'
    },
    {
      title: 'CONTROL',
      description: 'Consulta proyectos, pagos, costos y existencias.'
    },
    {
      title: 'VISIBILIDAD FINANCIERA',
      description: 'Organiza los registros económicos de tu operación.'
    },
    {
      title: 'TRAZABILIDAD',
      description: 'Da seguimiento a los movimientos y actividades registrados.'
    },
    {
      title: 'ESCALABILIDAD',
      description: 'Selecciona los módulos adecuados para cada etapa.'
    },
    {
      title: 'TRABAJO EN EQUIPO',
      description: 'Organiza los accesos y las responsabilidades de los usuarios.'
    }
  ],

  faqs: [
    {
      question: '¿Qué es NOVA BUSINESS SUITE?',
      answer: 'Es una plataforma SaaS de administración y control empresarial que centraliza proyectos, clientes, facturación, pagos, costos, gastos, balances, reportes e inventario en una sola interfaz unificada.'
    },
    {
      question: '¿Para qué tipo de empresas está diseñada?',
      answer: 'Está diseñada para pequeñas y medianas empresas de servicios, manufactura, proyectos comerciales y consultoría en crecimiento que buscan superar la dispersión de múltiples hojas de cálculo y requieren orden operativo y financiero riguroso.'
    },
    {
      question: '¿Cuál es la diferencia entre Essential, Business y Enterprise?',
      answer: 'NOVA Essential ($49.900 COP/mes o $499.000 COP/año, hasta 2 usuarios) incluye Panel Principal, Proyectos con tablero Kanban, Clientes, Facturación, Pagos y Abonos y Configuración. NOVA Business ($99.900 COP/mes o $999.000 COP/año, hasta 5 usuarios) suma Ventas y cotizaciones, Inventario completo con kardex y Gastos Mensuales. NOVA Enterprise ($249.900 COP/mes o $2.499.000 COP/año, hasta 10 usuarios) agrega Costos de Proyectos con margen de utilidad real, Balance y Estado de Resultados, Reportes avanzados y Configuración Avanzada.'
    },
    {
      question: '¿Puedo comenzar con un plan básico y ampliarlo después?',
      answer: 'Sí. NOVA está concebida de forma modular: puedes iniciar con NOVA Essential para ordenar tu facturación y proyectos, y escalar a Business o Enterprise a medida que tu volumen de operaciones o tu equipo lo requieran.'
    },
    {
      question: '¿En qué planes está incluido el módulo de inventario?',
      answer: 'El módulo de Inventario Completo —con compras, proveedores, control de stock y kardex— está incluido de forma nativa en los planes NOVA Business y NOVA Enterprise.'
    },
    {
      question: '¿Cuántos usuarios puedo crear para mi equipo?',
      answer: 'Cada plan incluye cuentas de usuario independientes con acceso controlado: hasta 2 usuarios en NOVA Essential, hasta 5 usuarios en NOVA Business y hasta 10 usuarios en NOVA Enterprise.'
    },
    {
      question: '¿Cada empresa tiene su propia información?',
      answer: 'Sí. NOVA está diseñada bajo un modelo multiempresa con separación de espacios de trabajo, permitiendo que los registros, clientes, cifras financieras e inventario de cada organización permanezcan estrictamente delimitados.'
    },
    {
      question: '¿Puedo acceder desde un teléfono móvil?',
      answer: 'Sí. La plataforma cuenta con una interfaz web totalmente adaptativa y optimizada para navegadores móviles y tabletas, permitiendo consultar estados de proyectos, registrar pagos o verificar existencias desde cualquier lugar.'
    },
    {
      question: '¿Cómo funciona la DEMO GRATIS de 15 días?',
      answer: 'Haz clic en cualquier botón "DEMO GRATIS" para registrarte directamente con la información de tu empresa sin costo. Tendrás acceso durante 15 días al plan seleccionado para probar la plataforma en tu operación real, y si prefieres acompañamiento guiado también puedes solicitar asesoría en el formulario inferior.'
    },
    {
      question: '¿Cómo puedo obtener soporte?',
      answer: 'Ofrecemos acompañamiento comercial y canales directos de soporte técnico vía correo electrónico y mensajería corporativa para orientar a tu equipo durante la configuración inicial y el uso diario de la plataforma.'
    }
  ]
};
