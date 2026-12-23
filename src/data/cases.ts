export interface CaseStudy {
  sector: string;
  title: string;
  summary: string;
  points: string[];
  value: string;
  logo: { src: string; alt: string };
  link?: { href: string; label: string };
}

export const cases: CaseStudy[] = [
  {
    sector: 'Jugos del Valle · Santa Clara · 12 soluciones',
    title: 'Optimización de operaciones e inteligencia comercial',
    summary: 'Soluciones de software y análisis para mejorar el control de las operaciones comerciales y logísticas.',
    points: [
      'Digitalización de pedidos, planificación de abasto y entregas',
      'Análisis de ventas, objetivos y desempeño de productos',
      'Seguimiento de inventarios y causas de desabasto',
      'Validación y conciliación automática de información',
    ],
    value: 'Mayor control operativo, menos procesos manuales y mejor visibilidad comercial y logística.',
    logo: { src: '/portfolio/del-valle-santa-clara.webp', alt: 'Jugos del Valle y Santa Clara' },
  },
  {
    sector: 'OXXO · 10 soluciones',
    title: 'Información confiable para una operación a gran escala',
    summary: 'Automatización, análisis e integración de información para distintas áreas de negocio.',
    points: [
      'Organización de información y avisos automatizados a responsables',
      'Seguimiento de ventas y validación fiscal y contable',
      'Indicadores de negocio, reciclaje y desperdicio de alimentos',
      'Integración de datos actualizados de colaboradores',
    ],
    value: 'Menos tareas repetitivas, información más confiable y mayor control de procesos.',
    logo: { src: '/portfolio/oxxo.webp', alt: 'OXXO' },
  },
  {
    sector: 'CMI · Gestión de información',
    title: 'Información confiable de personal y nómina',
    summary: 'Consolidación de datos de colaboradores de cuatro unidades de negocio en tres países.',
    points: [
      'Integración de información de personal y nómina',
      'Preparación de datos para estudios y análisis de personal',
    ],
    value: 'Información unificada y menor esfuerzo de preparación de reportes.',
    logo: { src: '/portfolio/cmi.webp', alt: 'CMI, Corporación Multi Inversiones' },
  },
  {
    sector: 'Ritmoo · Gestión digital',
    title: 'Plataforma de gestión y reservas',
    summary: 'Solución digital para organizar la operación de negocios de bienestar y belleza.',
    points: [
      'Agenda, catálogo de servicios y gestión de clientes',
      'Cobros, análisis del negocio y recordatorios por WhatsApp',
    ],
    value: 'Simplifica la atención al cliente y el trabajo administrativo.',
    logo: { src: '/portfolio/ritmoo.png', alt: 'Ritmoo' },
    link: { href: 'https://ritmooapp.com', label: 'Conocer Ritmoo' },
  },
];
