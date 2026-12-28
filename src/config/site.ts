export const SITE_CONFIG = {
  /**
   * Set your WhatsApp number with country code (digits only, e.g. "919876543210").
   * Leave empty to hide WhatsApp CTAs across the site.
   */
  whatsappNumber: "",
  email: "hello@garyproduction.dev",
  githubUrl: "https://github.com/gary-production-ft",
} as const;

export function getWhatsAppUrl(prefillText: string): string | null {
  if (!SITE_CONFIG.whatsappNumber) return null;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(prefillText)}`;
}
