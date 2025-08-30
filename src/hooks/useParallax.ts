'use client';

import { useRef, useCallback, useEffect, useState } from 'react';
import { useScroll, useTransform, MotionValue } from 'framer-motion';

export interface ParallaxOptions {
  speed?: number;
  offset?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  range?: [number, number];
  clamp?: boolean;
  disabled?: boolean;
}

export interface ParallaxReturn {
  ref: React.RefObject<HTMLDivElement>;
  transform: MotionValue<string>;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  progress: MotionValue<number>;
}

/**
 * Advanced parallax hook with multiple transform effects
 * Provides smooth, performant parallax scrolling with customizable options
 */
export function useParallax(options: ParallaxOptions = {}): ParallaxReturn {
  const {
    speed = 0.5,
    offset = 0,
    direction = 'up',
    range = [0, 1],
    clamp = true,
    disabled = false
  } = options;

  const ref = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  
  // Client-side only to prevent SSR issues
  useEffect(() => {
    setIsClient(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Transform calculations based on direction and speed
  const getTransformValue = useCallback((progress: number) => {
    if (disabled || !isClient) return 0;
    
    const adjustedProgress = progress - offset;
    const multiplier = speed * 100;
    
    switch (direction) {
      case 'up':
        return adjustedProgress * -multiplier;
      case 'down':
        return adjustedProgress * multiplier;
      case 'left':
        return adjustedProgress * -multiplier;
      case 'right':
        return adjustedProgress * multiplier;
      default:
        return adjustedProgress * -multiplier;
    }
  }, [speed, offset, direction, disabled, isClient]);

  // Main transform for position
  const transform = useTransform(
    scrollYProgress,
    range,
    direction === 'left' || direction === 'right'
      ? [
          `translateX(${getTransformValue(range[0])}px)`,
          `translateX(${getTransformValue(range[1])}px)`
        ]
      : [
          `translateY(${getTransformValue(range[0])}px)`,
          `translateY(${getTransformValue(range[1])}px)`
        ],
    { clamp }
  );

  // Opacity fade effect
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0],
    { clamp }
  );

  // Scale effect for depth
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.8, 1, 1.2],
    { clamp }
  );

  // 3D rotation effects
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-15, 0, 15],
    { clamp }
  );

  const rotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-5, 0, 5],
    { clamp }
  );

  return {
    ref,
    transform,
    opacity,
    scale,
    rotateX,
    rotateY,
    progress: scrollYProgress
  };
}

/**
 * Mouse-based parallax effect with SSR safety
 */
export function useMouseParallax(intensity: number = 0.1) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isClient) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * intensity;
    const y = (e.clientY - rect.top - rect.height / 2) * intensity;
    setMousePosition({ x, y });
  }, [intensity, isClient]);

  const handleMouseEnter = useCallback(() => {
    if (!isClient) return;
    setIsHovering(true);
  }, [isClient]);

  const handleMouseLeave = useCallback(() => {
    if (!isClient) return;
    setIsHovering(false);
    setMousePosition({ x: 0, y: 0 });
  }, [isClient]);

  return {
    mousePosition,
    isHovering,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave
    },
    style: {
      transform: `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0)`,
      transition: isHovering ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    }
  };
}

/**
 * Intersection-based parallax that only animates when visible
 */
export function useInViewParallax(options: ParallaxOptions = {}) {
  const [isInView, setIsInView] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isClient]);

  const parallax = useParallax({
    ...options,
    disabled: !isInView || !isClient
  });

  return {
    ...parallax,
    isInView,
    ref
  };
}

export default useParallax;
