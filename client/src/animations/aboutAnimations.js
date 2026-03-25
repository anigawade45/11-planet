// client/src/animations/aboutAnimations.js

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const inViewAnimation = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true },
};
