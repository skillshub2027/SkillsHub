/**
 * WhatsApp admissions link. The number comes only from
 * NEXT_PUBLIC_WHATSAPP_NUMBER; without it every WhatsApp button is hidden.
 */
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const whatsappEnabled = number.length >= 8;

export function whatsappUrl(message: string): string | null {
  if (!whatsappEnabled) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
