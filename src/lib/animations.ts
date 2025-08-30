import { Variants } from 'framer-motion'
import { ANIMATION_CONFIG } from './constants'

// Base animation variants
export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: ANIMATION_CONFIG.durations.slow,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const fadeInDown: Variants = {
  hidden: {
    opacity: 0,
    y: -30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: ANIMATION_CONFIG.durations.medium,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const fadeInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_CONFIG.durations.medium,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const fadeInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 50,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_CONFIG.durations.medium,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: ANIMATION_CONFIG.durations.medium,
      ease: ANIMATION_CONFIG.easings.back,
    },
  },
}

// Hero section animations
export const heroContainer: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

export const heroTitle: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: 90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: ANIMATION_CONFIG.easings.back,
    },
  },
}

export const heroSubtitle: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: ANIMATION_CONFIG.easings.out,
      delay: 0.2,
    },
  },
}

// Text reveal animations
export const textRevealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

export const textRevealChild: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    rotateX: 90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.4,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

// Card animations
export const cardHover: Variants = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.24)',
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const projectCard: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
    rotateX: 10,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

// Skill animations
export const skillBubble: Variants = {
  hidden: {
    opacity: 0,
    scale: 0,
    rotate: -180,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: ANIMATION_CONFIG.easings.back,
    },
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
    },
  },
}

export const skillCategory: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

// Navigation animations
export const navContainer: Variants = {
  hidden: {
    opacity: 0,
    y: -100,
    backdropFilter: 'blur(0px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    backdropFilter: 'blur(16px)',
    transition: {
      duration: 0.6,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const navItem: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const mobileMenu: Variants = {
  closed: {
    opacity: 0,
    x: '100%',
    transition: {
      duration: 0.3,
      ease: ANIMATION_CONFIG.easings.in,
    },
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: ANIMATION_CONFIG.easings.out,
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

// Button animations
export const buttonHover: Variants = {
  rest: {
    scale: 1,
    boxShadow: '0 4px 16px rgba(96, 165, 250, 0.3)',
  },
  hover: {
    scale: 1.05,
    boxShadow: '0 8px 32px rgba(96, 165, 250, 0.6)',
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
    },
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
    },
  },
}

export const ctaButton: Variants = {
  rest: {
    scale: 1,
    rotate: 0,
  },
  hover: {
    scale: 1.05,
    rotate: 2,
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
  tap: {
    scale: 0.98,
    rotate: 0,
  },
}

// Loading animations
export const spinner: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      ease: 'linear',
      repeat: Infinity,
    },
  },
}

export const pulse: Variants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 1.5,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
}

export const dots: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.2,
      repeat: Infinity,
      repeatType: 'reverse',
    },
  },
}

export const dot: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      ease: 'easeInOut',
    },
  },
}

// Page transition animations
export const pageTransition: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.durations.slow,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: ANIMATION_CONFIG.durations.fast,
      ease: ANIMATION_CONFIG.easings.in,
    },
  },
}

// Particle system animations
export const particleFloat: Variants = {
  animate: {
    y: [-20, 20, -20],
    x: [-10, 10, -10],
    rotate: [0, 180, 360],
    transition: {
      duration: 4,
      ease: 'linear',
      repeat: Infinity,
    },
  },
}

export const particleGlow: Variants = {
  animate: {
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.8, 0.3],
    boxShadow: [
      '0 0 10px rgba(96, 165, 250, 0.3)',
      '0 0 20px rgba(96, 165, 250, 0.8)',
      '0 0 10px rgba(96, 165, 250, 0.3)',
    ],
    transition: {
      duration: 2,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'reverse',
    },
  },
}

// Scroll indicator animations
export const scrollIndicator: Variants = {
  animate: {
    y: [0, 10, 0],
    opacity: [0.3, 1, 0.3],
    transition: {
      duration: 2,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
}

// Form animations
export const formContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export const formField: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

export const formSuccess: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: ANIMATION_CONFIG.easings.back,
    },
  },
}

// Stagger container variants
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: ANIMATION_CONFIG.stagger.children,
      delayChildren: 0.1,
    },
  },
}

export const staggerChild: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.durations.medium,
      ease: ANIMATION_CONFIG.easings.out,
    },
  },
}

// Custom animation functions
export const createCustomVariant = (
  duration: number = ANIMATION_CONFIG.durations.medium,
  delay: number = 0,
  easing: string = ANIMATION_CONFIG.easings.out
): Variants => ({
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration,
      delay,
      ease: easing,
    },
  },
})

export const createStaggerVariant = (
  staggerDelay: number = ANIMATION_CONFIG.stagger.children,
  childrenDelay: number = 0.1
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: childrenDelay,
    },
  },
})

// Animation helper functions
export const getReducedMotionVariant = (variant: Variants): Variants => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.01 } },
    }
  }
  return variant
}

export const createResponsiveVariant = (
  mobileVariant: Variants,
  desktopVariant: Variants
): Variants => {
  if (typeof window !== 'undefined') {
    return window.innerWidth < 768 ? mobileVariant : desktopVariant
  }
  return desktopVariant
}
