/**
 * Shared Motion physics for the Pop-Up Paper Diorama style.
 * Crisp, springy cardstock movement (fast lift, soft settle).
 */
export const PAPER_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.9,
};

export const POPUP_FOLD = {
  hidden: {
    opacity: 0,
    rotateX: -78,
    y: 18,
    scale: 0.94,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    rotateX: 0,
    y: 0,
    scale: 1,
    transition: {
      ...PAPER_SPRING,
      delay,
    },
  }),
};

export const SCENE_TRANSITION = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -16, scale: 0.98 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};
