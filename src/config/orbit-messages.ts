export type OrbitSectionKey =
  | "hero"
  | "services"
  | "work"
  | "contact"
  | "default";

export const ORBIT_MESSAGES: Record<OrbitSectionKey, string[]> = {
  hero: [
    "Ambitious ideas, engineered into digital reality.",
    "Scroll to explore how we build.",
    "Interactive systems, crafted with precision.",
  ],
  services: [
    "AI, web, mobile, and SaaS—built end to end.",
    "Select a capability to inspect our focus.",
  ],
  work: [
    "Filter by category to explore 28 public builds.",
    "Every project is synced from GitHub.",
  ],
  contact: [
    "Ready when you are. Let's scope your product.",
    "Direct enquiries answered within 24 hours.",
  ],
  default: [
    "Gary Production — Independent Technology Studio.",
    "Tap to cycle studio notes.",
  ],
};
