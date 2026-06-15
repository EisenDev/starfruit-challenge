import { Variants } from "framer-motion";

// Premium cubic-bezier easing curve for luxury interfaces (similar to GSAP Power4.out)
export const easePremium = [0.16, 1, 0.3, 1] as const;

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: easePremium,
    },
  },
};

export const floatVariants: Variants = {
  animate: {
    y: [-6, 6, -6],
    transition: {
      duration: 5.5,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

