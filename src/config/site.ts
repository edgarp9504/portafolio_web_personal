export const SITE = {
  name: 'Edgar Pérez',
  brand: 'Edgar Pérez',
  role: 'Consultor de datos, IA y software para turismo',
  location: 'Cancún, México',
  url: 'https://www.edgar-perez.com',

  // Contacto
  whatsapp: '529983253195',
  email: 'edgar.perez@edgar-perez.com',

  // Redes
  linkedin: 'https://www.linkedin.com/in/edgarpc/',
  github: 'https://github.com/edgarp9504',
} as const;

/** Arma un link de WhatsApp con un mensaje pre-cargado. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
