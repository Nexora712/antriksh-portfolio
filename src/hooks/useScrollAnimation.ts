import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';

// ===== ANIMATION CONFIGURATION TYPES =====
interface ScrollAnimationConfig {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  duration?: number;
  easing?: string;
  stagger?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  scale?: number;
  rotate?: number;
  blur?: number;
  opacity?: number;
  parallax?: boolean;
  parallaxSpeed?: number;
}

interface ScrollAnimationVariants {
  hidden: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    rotate?: number;
    filter?: string;
  };
  visible: {
    opacity?: number;
    y?: number;
    x?: number;
    scale?: number;
    rotate?: number;
    filter?: string;
    transition?: {
      duration?: number;
      ease?: string;
      delay?: number;
      staggerChildren?: number;
    };
  };
}

interface ParallaxConfig {
  speed: number;
  direction: 'vertical' | 'horizontal';
  smooth: boolean;
}

// ===== DEFAULT CONFIGURATIONS =====
const defaultConfig: Required<ScrollAnimationConfig> = {
  threshold: [0, 0.1, 0.5, 1],
  rootMargin: '-10% 0px -10% 0px',
  triggerOnce: true,
  delay: 0,
  duration: 0.8,
  easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  stagger: 0.1,
  direction: 'up',
  distance: 30,
  scale: 0.95,
  rotate: 0,
  blur: 4,
  opacity: 0,
  parallax: false,
  parallaxSpeed: 0.5
};

// ===== EASING PRESETS =====
export const easingPresets = {
  luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
  bounce: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  anticipate: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  swift: 'cubic-bezier(0.4, 0, 0.2, 1)',
  gentle: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
};

// ===== ANIMATION VARIANTS GENERATOR =====
export const generateScrollVariants = (config: ScrollAnimationConfig): ScrollAnimationVariants => {
  const mergedConfig = { ...defaultConfig, ...config };
  
  // Calculate direction-based transforms
  const getDirectionTransform = (direction: string, distance: number) => {
    switch (direction) {
      case 'up': return { y: distance };
      case 'down': return { y: -distance };
      case 'left': return { x: distance };
      case 'right': return { x: -distance };
      default: return { y: distance };
    }
  };

  const directionTransform = getDirectionTransform(mergedConfig.direction, mergedConfig.distance);
  
  // Create hidden state with conditional filter property
  const hiddenState: ScrollAnimationVariants['hidden'] = {
    opacity: mergedConfig.opacity,
    scale: mergedConfig.scale,
    rotate: mergedConfig.rotate,
    ...directionTransform
  };

  // Only add filter if blur is greater than 0
  if (mergedConfig.blur > 0) {
    hiddenState.filter = `blur(${mergedConfig.blur}px)`;
  }

  return {
    hidden: hiddenState,
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotate: 0,
      filter: 'blur(0px)',
      transition: {
        duration: mergedConfig.duration,
        ease: mergedConfig.easing,
        delay: mergedConfig.delay,
        staggerChildren: mergedConfig.stagger
      }
    }
  };
};

// ===== MAIN SCROLL ANIMATION HOOK =====
export const useScrollAnimation = (config: ScrollAnimationConfig = {}) => {
  const mergedConfig = useMemo(() => ({ ...defaultConfig, ...config }), [config]);
  
  const [ref, inView, entry] = useInView({
    threshold: mergedConfig.threshold,
    rootMargin: mergedConfig.rootMargin,
    triggerOnce: mergedConfig.triggerOnce
  });

  const [hasAnimated, setHasAnimated] = useState(false);
  
  // Track animation state
  useEffect(() => {
    if (inView && !hasAnimated && mergedConfig.triggerOnce) {
      setHasAnimated(true);
    }
  }, [inView, hasAnimated, mergedConfig.triggerOnce]);

  // Generate animation variants
  const variants = useMemo(() => generateScrollVariants(mergedConfig), [mergedConfig]);
  
  // Determine animation state
  const shouldAnimate = mergedConfig.triggerOnce ? (inView || hasAnimated) : inView;
  
  return {
    ref,
    inView,
    variants,
    animate: shouldAnimate ? 'visible' : 'hidden',
    initial: 'hidden',
    entry,
    progress: entry?.intersectionRatio || 0
  };
};

// ===== PARALLAX SCROLL HOOK =====
export const useParallaxScroll = (config: ParallaxConfig = { speed: 0.5, direction: 'vertical', smooth: true }) => {
  const [offset, setOffset] = useState(0);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const updateOffset = useCallback(() => {
    if (!mounted) return;
    
    const scrolled = window.pageYOffset;
    const parallax = scrolled * config.speed;
    setOffset(parallax);
  }, [config.speed, mounted]);

  useEffect(() => {
    if (!mounted) return;
    
    const handleScroll = config.smooth 
      ? () => requestAnimationFrame(updateOffset)
      : updateOffset;
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateOffset, config.smooth, mounted]);

  const transform = config.direction === 'vertical' 
    ? `translateY(${offset}px)`
    : `translateX(${offset}px)`;

  return {
    transform,
    offset,
    style: { transform }
  };
};

// ===== SMOOTH SCROLL HOOK =====
export const useSmoothScroll = () => {
  const scrollTo = useCallback((target: string | HTMLElement, options: ScrollIntoViewOptions = {}) => {
    const element = typeof target === 'string' 
      ? document.querySelector(target) 
      : target;
    
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
        ...options
      });
    }
  }, []);

  const scrollToTop = useCallback((smooth = true) => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }, []);

  return { scrollTo, scrollToTop };
};

// ===== SCROLL PROGRESS HOOK =====
export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const updateProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = scrollPx / winHeightPx;
      setProgress(Math.min(scrolled, 1));
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress(); // Initial calculation
    
    return () => window.removeEventListener('scroll', updateProgress);
  }, [mounted]);

  return progress;
};

// ===== ELEMENT VISIBILITY HOOK =====
export const useElementVisibility = (threshold = 0.1) => {
  const [ref, inView, entry] = useInView({
    threshold,
    rootMargin: '0px 0px -100px 0px'
  });

  return {
    ref,
    isVisible: inView,
    entry,
    visibilityRatio: entry?.intersectionRatio || 0
  };
};

// ===== STAGGERED ANIMATION HOOK =====
export const useStaggeredAnimation = (itemCount: number, config: ScrollAnimationConfig = {}) => {
  const mergedConfig = { ...defaultConfig, ...config };
  const [ref, inView] = useInView({
    threshold: mergedConfig.threshold,
    rootMargin: mergedConfig.rootMargin,
    triggerOnce: mergedConfig.triggerOnce
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: mergedConfig.stagger,
        delayChildren: mergedConfig.delay
      }
    }
  };

  const itemVariants = generateScrollVariants(mergedConfig);

  return {
    ref,
    inView,
    containerVariants,
    itemVariants,
    animate: inView ? 'visible' : 'hidden',
    initial: 'hidden'
  };
};

// ===== SCROLL DIRECTION HOOK =====
export const useScrollDirection = (threshold = 0) => {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [mounted, setMounted] = useState(false);
  const blocking = useRef(false);
  const prevScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);
    prevScrollY.current = window.pageYOffset;
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;
      
      if (Math.abs(scrollY - prevScrollY.current) < threshold) {
        blocking.current = false;
        return;
      }

      if (scrollY > prevScrollY.current && !blocking.current) {
        setScrollDirection('down');
        blocking.current = true;
      } else if (scrollY < prevScrollY.current && !blocking.current) {
        setScrollDirection('up');
        blocking.current = true;
      }

      prevScrollY.current = scrollY > 0 ? scrollY : 0;
    };

    const onScroll = () => requestAnimationFrame(updateScrollDirection);
    
    window.addEventListener('scroll', onScroll, { passive: true });
    
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, mounted]);

  return scrollDirection;
};

// ===== PREMIUM PRESET CONFIGURATIONS =====
export const animationPresets = {
  fadeInUp: {
    direction: 'up' as const,
    distance: 30,
    duration: 0.8,
    easing: easingPresets.luxury
  },
  fadeInDown: {
    direction: 'down' as const,
    distance: 30,
    duration: 0.8,
    easing: easingPresets.luxury
  },
  fadeInLeft: {
    direction: 'left' as const,
    distance: 40,
    duration: 0.8,
    easing: easingPresets.smooth
  },
  fadeInRight: {
    direction: 'right' as const,
    distance: 40,
    duration: 0.8,
    easing: easingPresets.smooth
  },
  zoomIn: {
    direction: 'up' as const,
    distance: 0,
    scale: 0.8,
    duration: 0.6,
    easing: easingPresets.bounce
  },
  slideInUp: {
    direction: 'up' as const,
    distance: 60,
    duration: 1.0,
    easing: easingPresets.anticipate
  },
  gentleFade: {
    direction: 'up' as const,
    distance: 20,
    duration: 1.2,
    easing: easingPresets.gentle,
    blur: 2
  },
  dramaticEntrance: {
    direction: 'up' as const,
    distance: 80,
    scale: 0.7,
    rotate: 3,
    blur: 8,
    duration: 1.4,
    easing: easingPresets.bounce
  }
};

// ===== MAIN EXPORT =====
export default {
  useScrollAnimation,
  useParallaxScroll,
  useSmoothScroll,
  useScrollProgress,
  useElementVisibility,
  useStaggeredAnimation,
  useScrollDirection,
  generateScrollVariants,
  animationPresets,
  easingPresets
};
