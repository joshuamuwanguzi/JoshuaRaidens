import { Variants } from "framer-motion";

// Global easing curve - used throughout the entire application
export const easing = [0.22, 1, 0.36, 1] as const;

// Spring configuration for smooth, natural motion
export const spring = {
  type: "spring" as const,
  damping: 25,
  stiffness: 400,
  restDelta: 0.001
};

// Spring for cursor
export const cursorSpring = {
  damping: 50,
  stiffness: 500,
  mass: 0.5
};

// Spring for magnetic buttons
export const magneticSpring = {
  damping: 20,
  stiffness: 300
};

// Fade up animation for scroll reveals
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easing
    }
  }
};

// Fade in animation
export const fadeIn: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: easing
    }
  }
};

// Scale animation for hover states
export const scaleHover = {
  scale: 1.02,
  transition: {
    duration: 0.3,
    ease: easing
  }
};

// Container animation for staggered children
export const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

// Item animation for staggered reveals
export const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easing
    }
  }
};

// Item animation with scale
export const itemScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: easing
    }
  }
};

// Text reveal animation
export const textReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easing,
      delay: i * 0.05
    }
  })
};

// Modal animation
export const modalAnimation = {
  hidden: {
    opacity: 0,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: easing
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: easing
    }
  }
};

// Page transition
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easing
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: easing
    }
  }
};

// Stagger container with scale
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Card hover animation
export const cardHover = {
  y: -8,
  scale: 1.01,
  transition: {
    duration: 0.3,
    ease: easing
  }
};

// Parallax layer
export const parallax = (speed: number = 0.5) => ({
  y: (scrollY: number) => -scrollY * speed,
  transition: {
    duration: 0,
    ease: "linear"
  }
});

// Rotate animation
export const rotate = {
  rotate: 360,
  transition: {
    duration: 60,
    repeat: Infinity,
    ease: "linear"
  }
};

// Float animation
export const float = {
  y: [-10, 10, -10],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

// Pulse animation
export const pulse = {
  scale: [1, 1.05, 1],
  opacity: [0.8, 1, 0.8],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

// Slide in from left
export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -50
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: easing
    }
  }
};

// Slide in from right
export const slideInRight = {
  hidden: {
    opacity: 0,
    x: 50
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: easing
    }
  }
};

// Blur reveal
export const blurReveal = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)"
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easing
    }
  }
};
