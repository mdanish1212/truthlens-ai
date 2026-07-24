export const fadeInUpProps = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
} as const;

export const easeOut = [0.23, 1, 0.32, 1] as [number, number, number, number];
