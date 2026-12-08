import type { Service } from './types';

export const services: Service[] = [
  {
    icon: 'search-check',
    title: 'Diagnóstico de operación',
    summary: 'Reviso cómo reservas, operas y cobras hoy. Te entrego dónde se pierde tiempo o dinero, un plan priorizado y una mejora rápida.',
    tags: ['1 semana', 'Precio fijo'],
  },
  {
    icon: 'bar-chart-3',
    title: 'Tablero de ventas y finanzas',
    summary: 'Ventas por canal, agencia y vendedor, comisiones y ocupación en un solo lugar, actualizado solo.',
    tags: ['2 a 3 semanas', 'Power BI', 'Tableau'],
  },
  {
    icon: 'layout-dashboard',
    title: 'Sistema a la medida',
    summary: 'Reservas, operación diaria, comisiones y panel de administración hechos a tu forma de trabajar.',
    tags: ['Primera versión en 4 a 6 semanas'],
  },
  {
    icon: 'life-buoy',
    title: 'Soporte y evolución',
    summary: 'Mantenimiento, mejoras y reportes nuevos cada mes para que el sistema crezca con tu negocio.',
    tags: ['Mensual'],
  },
];
