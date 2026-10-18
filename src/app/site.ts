/** Datos del negocio que se repiten en varias pantallas. */

export const WHATSAPP_NUMBER = '573117830179';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Enlace genérico de cotización: header, hero y banda de cierre. */
export const WHATSAPP_GENERAL = whatsappLink('Hola, me interesa una cotización con Vidrios Bedoya.');

export const CONTACT_INFO = [
  { label: 'Dirección', value: 'Dg. 26k #73A-26, Barrio Marroquín II\nCali, Valle del Cauca' },
  { label: 'Teléfonos', value: 'Fijo (602) 422 3919\nCelular 311 783 0179' },
  { label: 'Correo', value: 'info@vidriosbedoya.com\nventas@vidriosbedoya.com' },
  { label: 'Horario', value: 'Lun – Vie · 8:00 a. m. – 6:00 p. m.\nSáb · 8:00 a. m. – 4:00 p. m.' }
];
