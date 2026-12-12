// Shared Framer Motion presets. Reduced-motion is respected via <MotionConfig reducedMotion="user"> in App.
export const ease = [0.22, 1, 0.36, 1];
export const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease },
};
export const stagger = (i = 0, step = 0.07) => ({ ...reveal, transition: { duration: 0.55, ease, delay: i * step } });
