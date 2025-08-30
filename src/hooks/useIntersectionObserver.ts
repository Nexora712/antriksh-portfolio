'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useAnimation } from 'framer-motion';

// Premium easing curves from design system
const EASING_CURVES = {
  luxury: [0.25, 0.46, 0.45, 0.94] as const,
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeIn: [0.7, 0, 0.84, 0] as const,
  easeBack: [0.175, 0.885, 0.32, 1.275] as const,
  anticipate: [0.68, -0.55, 0.265, 1.55] as const,
} as const;

// Animation durations from design system
const DURATIONS = {
  instant: 0.1,
  fast: 0.2,
  medium: 0.4,
  slow: 0.6,
  slower: 0.8,
} as const;

// Standard threshold configurations
const THRESHOLD_PRESETS = {
  immediate: [0] as const,
  early: [0.1] as const,
  quarter: [0.25] as const,
  half: [0.5] as const,
  full: [1.0] as const,
  progressive: [0, 0.1, 0.25, 0.5, 0.75, 1.0] as const,
} as const;

// Basic intersection observer options
export interface IntersectionObserverOptions {
  threshold?: number | number[] | keyof typeof THRESHOLD_PRESETS;
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
  skip?: boolean;
  delay?: number;
}

// Enhanced options for animation integration
export interface IntersectionObserverAnimationOptions extends IntersectionObserverOptions {
  variants?: {
    hidden: Record<string, any>;
    visible: Record<string, any>;
  };
  duration?: number | keyof typeof DURATIONS;
  easing?: keyof typeof EASING_CURVES | number[];
  stagger?: number;
  cascade?: boolean;
}

// Return type for basic hook
export interface IntersectionObserverReturn {
  ref: React.RefObject<Element>;
  entry: IntersectionObserverEntry | null;
  isIntersecting: boolean;
  hasIntersected: boolean;
  intersectionRatio: number;
}

// Return type for animation-enhanced hook
export interface IntersectionObserverAnimationReturn extends IntersectionObserverReturn {
  controls: ReturnType<typeof useAnimation>;
  variants: {
    hidden: Record<string, any>;
    visible: Record<string, any>;
  };
  animate: string;
}

/**
 * Enhanced useIntersectionObserver hook with premium features
 */
export function useIntersectionObserver(
  options: IntersectionObserverOptions = {}
): IntersectionObserverReturn {
  const {
    threshold = 'early',
    root = null,
    rootMargin = '0px',
    triggerOnce = true,
    skip = false,
    delay = 0,
  } = options;

  const ref = useRef<Element>(null);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [hasIntersected, setHasIntersected] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Handle client-side mounting and reduced motion preference
  useEffect(() => {
    setIsClient(true);
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Resolve threshold value with proper typing
  const resolvedThreshold = useMemo(() => {
    if (typeof threshold === 'string') {
      return [...(THRESHOLD_PRESETS[threshold] || THRESHOLD_PRESETS.early)];
    }
    return Array.isArray(threshold) ? [...threshold] : [threshold];
  }, [threshold]);

  // Create intersection observer
  useEffect(() => {
    if (!isClient || skip || !ref.current) return;

    const element = ref.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (delay > 0) {
            setTimeout(() => {
              setEntry(entry);
              if (entry.isIntersecting && !hasIntersected) {
                setHasIntersected(true);
              }
            }, delay * 1000);
          } else {
            setEntry(entry);
            if (entry.isIntersecting && !hasIntersected) {
              setHasIntersected(true);
            }
          }
        });
      },
      {
        root,
        rootMargin,
        threshold: resolvedThreshold,
      }
    );

    observerRef.current = observer;
    observer.observe(element);

    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  }, [isClient, skip, root, rootMargin, resolvedThreshold, triggerOnce, delay, hasIntersected]);

  // Cleanup on triggerOnce
  useEffect(() => {
    if (triggerOnce && hasIntersected && observerRef.current) {
      observerRef.current.disconnect();
    }
  }, [triggerOnce, hasIntersected]);

  return {
    ref,
    entry,
    isIntersecting: entry?.isIntersecting ?? false,
    hasIntersected,
    intersectionRatio: entry?.intersectionRatio ?? 0,
  };
}

/**
 * Enhanced hook with Framer Motion animation integration
 */
export function useIntersectionObserverAnimation(
  options: IntersectionObserverAnimationOptions = {}
): IntersectionObserverAnimationReturn {
  const {
    variants: customVariants,
    duration = 'slow',
    easing = 'easeOut',
    stagger = 0,
    cascade = false,
    ...observerOptions
  } = options;

  const observerResult = useIntersectionObserver(observerOptions);
  const controls = useAnimation();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Handle reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Default animation variants following design system
  const defaultVariants = useMemo(() => ({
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
        duration: typeof duration === 'string' ? DURATIONS[duration] : duration,
        ease: typeof easing === 'string' ? EASING_CURVES[easing] : easing,
        ...(stagger > 0 && {
          staggerChildren: stagger,
          delayChildren: 0.1,
        }),
      },
    },
  }), [duration, easing, stagger]);

  // Resolve final variants
  const variants = useMemo(() => {
    if (customVariants) return customVariants;
    return defaultVariants;
  }, [customVariants, defaultVariants]);

  // Trigger animation based on intersection
  useEffect(() => {
    if (prefersReducedMotion) {
      controls.set('visible');
      return;
    }

    if (observerResult.isIntersecting) {
      if (cascade && stagger > 0) {
        // Cascade animation for multiple children
        controls.start('visible');
      } else {
        controls.start('visible');
      }
    } else if (!observerOptions.triggerOnce) {
      controls.start('hidden');
    }
  }, [
    observerResult.isIntersecting,
    controls,
    cascade,
    stagger,
    prefersReducedMotion,
    observerOptions.triggerOnce
  ]);

  return {
    ...observerResult,
    controls,
    variants,
    animate: observerResult.isIntersecting ? 'visible' : 'hidden',
  };
}

/**
 * Specialized hook for scroll progress tracking
 */
export function useScrollProgress(element?: Element | null) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const targetElement = element || window;
    
    const updateProgress = () => {
      if (element) {
        const rect = element.getBoundingClientRect();
        const elementHeight = rect.height;
        const windowHeight = window.innerHeight;
        
        const startOffset = rect.top + elementHeight;
        const endOffset = rect.top;
        
        if (startOffset <= windowHeight && endOffset >= 0) {
          setIsVisible(true);
          const visibleHeight = Math.min(startOffset, windowHeight) - Math.max(endOffset, 0);
          const progressValue = Math.max(0, Math.min(1, visibleHeight / Math.min(elementHeight, windowHeight)));
          setProgress(progressValue);
        } else {
          setIsVisible(false);
          setProgress(0);
        }
      } else {
        // Window scroll progress
        const scrolled = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progressValue = Math.max(0, Math.min(1, scrolled / maxScroll));
        setProgress(progressValue);
        setIsVisible(true);
      }
    };
    
    updateProgress();
    
    const handleScroll = () => {
      requestAnimationFrame(updateProgress);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, [element]);
  
  return { progress, isVisible };
}

/**
 * Hook for multiple element intersection tracking
 */
export function useIntersectionObserverMultiple<T extends Element = Element>(
  options: IntersectionObserverOptions = {}
) {
  const [entries, setEntries] = useState<Map<T, IntersectionObserverEntry>>(new Map());
  const elementsRef = useRef<Set<T>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  
  const observe = useCallback((element: T) => {
    if (!element) return;
    
    elementsRef.current.add(element);
    
    if (!observerRef.current) {
      const { threshold = 'early', root = null, rootMargin = '0px' } = options;
      const resolvedThreshold = typeof threshold === 'string' 
        ? [...THRESHOLD_PRESETS[threshold]]
        : Array.isArray(threshold) ? [...threshold] : [threshold];
      
      observerRef.current = new IntersectionObserver(
        (observerEntries) => {
          setEntries(prev => {
            const newEntries = new Map(prev);
            observerEntries.forEach(entry => {
              newEntries.set(entry.target as T, entry);
            });
            return newEntries;
          });
        },
        {
          root,
          rootMargin,
          threshold: resolvedThreshold,
        }
      );
    }
    
    observerRef.current.observe(element);
  }, [options]);
  
  const unobserve = useCallback((element: T) => {
    if (!element || !observerRef.current) return;
    
    elementsRef.current.delete(element);
    observerRef.current.unobserve(element);
    
    setEntries(prev => {
      const newEntries = new Map(prev);
      newEntries.delete(element);
      return newEntries;
    });
  }, []);
  
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);
  
  return { observe, unobserve, entries };
}

// Utility functions for common use cases
export const intersectionUtils = {
  // Create staggered animation variants
  createStaggerVariants: (baseDelay = 0, staggerDelay = 0.1) => ({
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: baseDelay + (i * staggerDelay),
        duration: DURATIONS.medium,
        ease: EASING_CURVES.easeOut,
      },
    }),
  }),
  
  // Create scroll-triggered parallax effect
  createParallaxVariants: (offset = 50) => ({
    hidden: { y: offset },
    visible: { y: -offset },
  }),
  
  // Performance-optimized observer options
  performanceOptions: {
    threshold: THRESHOLD_PRESETS.early,
    rootMargin: '50px',
    triggerOnce: true,
  },
  
  // Accessibility-safe options
  accessibleOptions: {
    threshold: THRESHOLD_PRESETS.immediate,
    triggerOnce: false,
    delay: 0,
  },
} as const;

// Export constants for external use
export {
  EASING_CURVES,
  DURATIONS,
  THRESHOLD_PRESETS,
};
