'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Premium easing curves
const easingCurves = {
  luxury: [0.25, 0.46, 0.45, 0.94],
  easeOut: [0.16, 1, 0.3, 1],
  easeBack: [0.175, 0.885, 0.32, 1.275],
  anticipate: [0.68, -0.55, 0.265, 1.55],
} as const;

export interface TextRevealProps {
  children: string;
  className?: string;
  variant?: 'typewriter' | 'wordByWord' | 'letterByLetter' | 'slideUp' | 'fadeIn' | 'glitch' | 'wave';
  delay?: number;
  duration?: number;
  staggerDelay?: number;
  triggerOnView?: boolean;
  repeat?: boolean;
  cursor?: boolean;
  splitBy?: 'word' | 'letter' | 'line';
  preserveSpaces?: boolean;
}

// Animation variants for different text reveal types
const textVariants: Record<string, Variants> = {
  // Character/word container
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  },

  // Individual character animations
  char: {
    hidden: {
      opacity: 0,
      y: 20,
      rotateX: -90,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easingCurves.easeOut,
      },
    },
  },

  // Word animations
  word: {
    hidden: {
      opacity: 0,
      y: 30,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: easingCurves.luxury,
      },
    },
  },

  // Slide up animation
  slideUp: {
    hidden: {
      y: '100%',
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: easingCurves.easeOut,
      },
    },
  },

  // Fade animation
  fade: {
    hidden: {
      opacity: 0,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: easingCurves.luxury,
      },
    },
  },

  // Glitch effect
  glitch: {
    hidden: {
      opacity: 0,
      x: 0,
      scaleX: 1,
      filter: 'hue-rotate(0deg)',
    },
    visible: {
      opacity: 1,
      x: [0, -2, 2, 0],
      scaleX: [1, 1.02, 0.98, 1],
      filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(180deg)', 'hue-rotate(0deg)'],
      transition: {
        duration: 0.6,
        ease: easingCurves.anticipate,
        times: [0, 0.3, 0.6, 1],
      },
    },
  },

  // Wave effect for individual characters
  wave: {
    hidden: {
      y: 0,
      opacity: 0,
    },
    visible: (i: number) => ({
      y: [0, -10, 0],
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: easingCurves.easeOut,
        repeat: 1,
      },
    }),
  },
};

// Default fallback variants
const defaultTextVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6 }
  },
};

export default function TextReveal({
  children,
  className = '',
  variant = 'wordByWord',
  delay = 0,
  duration,
  staggerDelay = 0.05,
  triggerOnView = true,
  repeat = false,
  cursor = false,
  splitBy = 'word',
  preserveSpaces = true,
}: TextRevealProps) {
  const [isVisible, setIsVisible] = useState(!triggerOnView);
  const [showCursor, setShowCursor] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const text = children;

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: !repeat,
  });

  // Handle visibility - Fixed: Added explicit return
  useEffect(() => {
    if (triggerOnView && inView) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay * 1000);
      return () => clearTimeout(timer);
    } else if (!triggerOnView) {
      setIsVisible(true);
    }
    return undefined;
  }, [inView, triggerOnView, delay]);

  // Typewriter effect - Fixed: Added explicit return
  useEffect(() => {
    if (variant === 'typewriter' && isVisible) {
      setShowCursor(true);
      const timer = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev < text.length) {
            return prev + 1;
          } else {
            setShowCursor(false);
            clearInterval(timer);
            return prev;
          }
        });
      }, duration ? duration / text.length : 50);

      return () => clearInterval(timer);
    }
    return undefined;
  }, [isVisible, variant, text.length, duration]);

  // Split text into segments
  const splitText = (text: string, type: 'word' | 'letter' | 'line') => {
    switch (type) {
      case 'word':
        return text.split(' ').map((word, index, array) => 
          index < array.length - 1 ? word + ' ' : word
        );
      case 'letter':
        return text.split('');
      case 'line':
        return text.split('\n');
      default:
        return [text];
    }
  };

  // Render typewriter effect
  if (variant === 'typewriter') {
    return (
      <div ref={ref} className={className}>
        <span>{text.slice(0, currentIndex)}</span>
        <AnimatePresence>
          {showCursor && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="inline-block w-0.5 h-5 bg-white ml-1"
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Get safe variants for motion components
  const getSafeVariants = (variantName: string): Variants => {
    return textVariants[variantName] || defaultTextVariants;
  };

  // Render glitch effect - Fixed: Added safe variants
  if (variant === 'glitch') {
    return (
      <motion.div
        ref={ref}
        className={className}
        variants={getSafeVariants('glitch')}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        {text}
      </motion.div>
    );
  }

  // Render slide up effect - Fixed: Added safe variants
  if (variant === 'slideUp') {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.div
          variants={getSafeVariants('slideUp')}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
        >
          {text}
        </motion.div>
      </div>
    );
  }

  // Render fade effect - Fixed: Added safe variants
  if (variant === 'fadeIn') {
    return (
      <motion.div
        ref={ref}
        className={className}
        variants={getSafeVariants('fade')}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        {text}
      </motion.div>
    );
  }

  // Split text for segmented animations
  const segments = splitText(text, splitBy);

  // Container variants with custom stagger delay
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  // Get appropriate segment variant - Fixed: Added fallback
  const getSegmentVariant = (): Variants => {
    if (variant === 'wave') return textVariants.wave || defaultTextVariants;
    if (splitBy === 'letter') return textVariants.char || defaultTextVariants;
    return textVariants.word || defaultTextVariants;
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
    >
      {segments.map((segment, index) => (
        <motion.span
          key={index}
          variants={getSegmentVariant()}
          custom={index}
          className="inline-block"
          style={{
            whiteSpace: preserveSpaces ? 'pre-wrap' : 'normal',
          }}
        >
          {segment}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Pre-configured text reveal components
export function TypewriterText({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="typewriter" cursor {...props}>
      {children}
    </TextReveal>
  );
}

export function WordByWordReveal({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="wordByWord" splitBy="word" {...props}>
      {children}
    </TextReveal>
  );
}

export function LetterByLetterReveal({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="letterByLetter" splitBy="letter" staggerDelay={0.02} {...props}>
      {children}
    </TextReveal>
  );
}

export function SlideUpText({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="slideUp" {...props}>
      {children}
    </TextReveal>
  );
}

export function GlitchText({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="glitch" {...props}>
      {children}
    </TextReveal>
  );
}

export function WaveText({ children, ...props }: Omit<TextRevealProps, 'variant'>) {
  return (
    <TextReveal variant="wave" splitBy="letter" staggerDelay={0.1} {...props}>
      {children}
    </TextReveal>
  );
}

// Advanced text reveal hook - Fixed: Added explicit return type
export function useTextReveal(text: string, options: Partial<TextRevealProps> = {}) {
  const [currentText, setCurrentText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  
  const startReveal = (): (() => void) | undefined => {
    const { variant = 'typewriter', duration = 2000 } = options;
    
    if (variant === 'typewriter') {
      let index = 0;
      const interval = setInterval(() => {
        setCurrentText(text.slice(0, index + 1));
        index++;
        
        if (index >= text.length) {
          clearInterval(interval);
          setIsComplete(true);
        }
      }, duration / text.length);
      
      return () => clearInterval(interval);
    }
    
    return undefined;
  };
  
  return { currentText, isComplete, startReveal };
}
