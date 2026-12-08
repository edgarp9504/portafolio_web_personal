export interface CaseStudy {
  sector: string;
  title: string;
  summary: string;
  points: string[];
  link?: { href: string; label: string };
}

export const cases: CaseStudy[] = [
  {
    sector: 'Tours y traslados · Cancún',
    title: 'Plataforma de reservas para una operadora de tours',
    summary: 'Sitio público, administración y ventas por WhatsApp sobre una misma base de datos.',
    points: [
      'Reserva de tours y traslados en español e inglés, en pesos o dólares',
      'Portal para agencias y panel de administración',
      'Bot de ventas por WhatsApp conectado a las reservas',
    ],
  },
  {
    sector: 'Spa y estética',
    title: 'Web pública y panel de administración para un spa',
    summary: 'De agendar por WhatsApp y cobrar en cuaderno a una sola plataforma.',
    points: [
      'Catálogo en línea con más de 50 servicios',
      'Agenda, cobros y tablero financiero',
      'Reportes en Excel para el cierre de mes',
    ],
    link: { href: '/blog/gelesha-spa-web-admin', label: 'Leer el caso' },
  },
  {
    sector: 'Logística · Consumo masivo',
    title: 'Sistema de pedidos y logística para una empresa de bebidas',
    summary: 'Reemplazo de un sistema heredado por una plataforma web con acceso por roles.',
    points: [
      'Pedidos, planeación, traslados y recepción de mercancía',
      'Permisos por perfil, compañía y cadena',
      'Reportes de Power BI dentro del sistema',
    ],
  },
  {
    sector: 'Bienestar · Producto propio',
    title: 'Ritmoo: reservas y operación para negocios de bienestar',
    summary: 'Plataforma para varios negocios a la vez, cada uno con sus datos aislados.',
    points: [
      'Reservas en línea, servicios y personal',
      'Roles para dueño, gerente y equipo',
      'Registro de cada acción para auditoría',
    ],
  },
];
