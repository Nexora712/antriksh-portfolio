'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation, Variants } from 'framer-motion';
import { useInView as useInViewHook } from 'react-intersection-observer';

// Premium easing curves from design system
const easingCurves = {
  luxury: [0.25, 0.46, 0.45, 0.94],
  easeOut: [0.16, 1, 0.3, 1],
  easeBack: [0.175, 0.885, 0.32, 1.275],
  anticipate: [0.68, -0.55, 0.265, 1.55],
} as const;

// Animation variants for different reveal types
const revealVariants: Record<string, Variants> = {
  // Fade up animation (default)
  fadeUp: {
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
        duration: 0.8,
        ease: easingCurves.easeOut,
      },
    },
  },

  // Fade down animation
  fadeDown: {
    hidden: {
      opacity: 0,
      y: -30,
      scale: 0.95,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: easingCurves.easeOut,
      },
    },
  },

  // Slide from left
  slideLeft: {
    hidden: {
      opacity: 0,
      x: -50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: easingCurves.luxury,
      },
    },
  },

  // Slide from right
  slideRight: {
    hidden: {
      opacity: 0,
      x: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: easingCurves.luxury,
      },
    },
  },

  // Scale animation
  scale: {
    hidden: {
      opacity: 0,
      scale: 0.8,
      filter: 'blur(6px)',
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: easingCurves.easeBack,
      },
    },
  },

  // Rotate animation
  rotate: {
    hidden: {
      opacity: 0,
      scale: 0.8,
      rotate: -10,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: easingCurves.anticipate,
      },
    },
  },

  // Elastic animation
  elastic: {
    hidden: {
      opacity: 0,
      scale: 0.3,
      rotate: -10,
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: easingCurves.anticipate,
        scale: {
          type: 'spring',
          damping: 12,
          stiffness: 200,
        },
      },
    },
  },

  // Stagger children animation
  staggerContainer: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },

  staggerItem: {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easingCurves.easeOut,
      },
    },
  },
};

// Default fallback variants
const defaultVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6 }
  },
};

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof revealVariants;
  delay?: number;
  duration?: number;
  threshold?: number;
  triggerOnce?: boolean;
  stagger?: boolean;
  customVariants?: Variants;
  disabled?: boolean;
}

export default function ScrollReveal({
  children,
  className = '',
  variant = 'fadeUp',
  delay = 0,
  duration,
  threshold = 0.1,
  triggerOnce = true,
  stagger = false,
  customVariants,
  disabled = false,
}: ScrollRevealProps) {
  const controls = useAnimation();
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const { ref, inView } = useInViewHook({
    threshold,
    triggerOnce,
  });

  // Handle reduced motion preference
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Animation logic - Fixed: Added explicit return for all code paths
  useEffect(() => {
    if (disabled || prefersReducedMotion) {
      controls.start('visible');
      return;
    }

    if (inView && !hasAnimated) {
      const timer = setTimeout(() => {
        controls.start('visible');
        if (triggerOnce) {
          setHasAnimated(true);
        }
      }, delay * 1000);

      return () => clearTimeout(timer);
    } else if (!inView && !triggerOnce && !hasAnimated) {
      controls.start('hidden');
    }

    // Explicit return for TypeScript
    return undefined;
  }, [inView, controls, delay, triggerOnce, hasAnimated, disabled, prefersReducedMotion]);

  // Get animation variants - Fixed: Added proper type safety and fallbacks
  const getVariants = (): Variants => {
    if (customVariants) return customVariants;
    
    const baseVariants = revealVariants[variant];
    if (!baseVariants) {
      return defaultVariants;
    }
    
    if (!duration) return baseVariants;
    
    // Override duration if provided - Fixed: Added proper type checking
    return {
      ...baseVariants,
      visible: {
        ...baseVariants.visible,
        transition: {
          ...(typeof baseVariants.visible === 'object' && 'transition' in baseVariants.visible 
              ? (baseVariants.visible as any).transition 
              : {}),
          duration,
        },
      },
    };
  };

  // Handle stagger animations - Fixed: Added safe variants
  if (stagger) {
    const staggerVariants = revealVariants.staggerContainer || defaultVariants;
    const itemVariants = revealVariants.staggerItem || defaultVariants;

    return (
      <motion.div
        ref={ref}
        className={className}
        variants={staggerVariants}
        initial="hidden"
        animate={controls}
      >
        {React.Children.map(children, (child, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // Fixed: Ensure variants is never undefined
  const safeVariants = getVariants();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={safeVariants}
      initial="hidden"
      animate={controls}
    >
      {children}
    </motion.div>
  );
}

// Pre-configured scroll reveal components for common use cases
export function FadeUpReveal({ children, ...props }: Omit<ScrollRevealProps, 'variant'>) {
  return (
    <ScrollReveal variant="fadeUp" {...props}>
      {children}
    </ScrollReveal>
  );
}

export function SlideLeftReveal({ children, ...props }: Omit<ScrollRevealProps, 'variant'>) {
  return (
    <ScrollReveal variant="slideLeft" {...props}>
      {children}
    </ScrollReveal>
  );
}

export function SlideRightReveal({ children, ...props }: Omit<ScrollRevealProps, 'variant'>) {
  return (
    <ScrollReveal variant="slideRight" {...props}>
      {children}
    </ScrollReveal>
  );
}

export function ScaleReveal({ children, ...props }: Omit<ScrollRevealProps, 'variant'>) {
  return (
    <ScrollReveal variant="scale" {...props}>
      {children}
    </ScrollReveal>
  );
}

export function StaggerReveal({ children, ...props }: Omit<ScrollRevealProps, 'variant' | 'stagger'>) {
  return (
    <ScrollReveal variant="fadeUp" stagger {...props}>
      {children}
    </ScrollReveal>
  );
}

// Hook for manual scroll reveal control
export function useScrollReveal(threshold = 0.1) {
  const controls = useAnimation();
  const { ref, inView } = useInViewHook({ threshold });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
    }
  }, [inView, controls]);

  return { ref, controls, inView };
}
