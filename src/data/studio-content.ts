export interface ClientLogo {
  name: string;
  logoSrc: string;
  url?: string;
}

export interface ApprovedTestimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

/**
 * Add verified monochrome client logos here when approved.
 * The Clients section renders only when this array is non-empty.
 */
export const CLIENT_LOGOS: ClientLogo[] = [];

/**
 * Add approved client testimonials here.
 * The Testimonials section renders only when this array is non-empty.
 */
export const TESTIMONIALS: ApprovedTestimonial[] = [];
