// Animation variants for Framer Motion

export const springConfig = { type: "spring", stiffness: 300, damping: 30 };
export const gentleSpring = { type: "spring", stiffness: 120, damping: 20 };

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...gentleSpring },
  },
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...gentleSpring },
  },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { ...gentleSpring },
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { ...gentleSpring },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { ...springConfig },
  },
};

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const cardHover = {
  rest: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0,0,0,0.07)" },
  hover: {
    scale: 1.02,
    boxShadow: "0 20px 40px -10px rgba(0,200,150,0.2)",
    transition: { ...springConfig },
  },
};

export const flipCard = {
  hidden: { opacity: 0, rotateY: 90 },
  visible: {
    opacity: 1,
    rotateY: 0,
    transition: { ...gentleSpring },
  },
};

export const letterVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...springConfig },
  },
};

export const navbarSlide = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { ...gentleSpring, delay: 0.2 },
  },
};

export const pageLoadOverlay = {
  initial: { scaleX: 1, transformOrigin: "left" },
  animate: {
    scaleX: 0,
    transformOrigin: "right",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 },
  },
};

export const timelineNode = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { ...springConfig },
  },
};

export const drawLine = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: "easeInOut" },
  },
};
