export const METALLIC_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 18,
  mass: 0.8,
};

export const HEADING_SETTLE = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 as const },
  transition: METALLIC_SPRING,
};
