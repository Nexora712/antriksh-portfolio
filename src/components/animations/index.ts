// Animation Components Barrel Export
// Provides clean imports for all animation components

// Core animation components
export { default as ScrollReveal } from './ScrollReveal';
export type { ScrollRevealProps } from './ScrollReveal';

export { default as TextReveal } from './TextReveal';
export type { TextRevealProps } from './TextReveal';

export { default as ParticleSystem } from './ParticleSystem';
export type { ParticleSystemProps } from './ParticleSystem';

// Pre-configured ScrollReveal variants
export {
  FadeUpReveal,
  SlideLeftReveal,
  SlideRightReveal,
  ScaleReveal,
  StaggerReveal,
} from './ScrollReveal';

// Pre-configured TextReveal variants
export {
  TypewriterText,
  WordByWordReveal,
  LetterByLetterReveal,
  SlideUpText,
  GlitchText,
  WaveText,
} from './TextReveal';

// Pre-configured ParticleSystem variants
export {
  CodeParticles,
  CircuitParticles,
  MinimalParticles,
} from './ParticleSystem';

// Animation hooks
export { useScrollReveal } from './ScrollReveal';
export { useTextReveal } from './TextReveal';
export { useParticleSystem } from './ParticleSystem';

// Re-export common animation utilities if needed
export const animationUtils = {
  // Premium easing curves from design system
  easingCurves: {
    luxury: [0.25, 0.46, 0.45, 0.94] as const,
    easeOut: [0.16, 1, 0.3, 1] as const,
    easeIn: [0.7, 0, 0.84, 0] as const,
    easeBack: [0.175, 0.885, 0.32, 1.275] as const,
    anticipate: [0.68, -0.55, 0.265, 1.55] as const,
  },
  
  // Animation durations from design system
  durations: {
    instant: 0.1,
    fast: 0.2,
    medium: 0.4,
    slow: 0.6,
    slower: 0.8,
  },
  
  // Common animation variants
  fadeUp: {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  
  slideUp: {
    hidden: { y: '100%', opacity: 0 },
    visible: { y: '0%', opacity: 1 },
  },
} as const;

// Type exports for better TypeScript support
export type AnimationVariant = 'fadeUp' | 'fadeDown' | 'slideLeft' | 'slideRight' | 'scale' | 'rotate' | 'elastic';
export type TextAnimationVariant = 'typewriter' | 'wordByWord' | 'letterByLetter' | 'slideUp' | 'fadeIn' | 'glitch' | 'wave';
export type ParticleType = 'dot' | 'code' | 'geometric' | 'circuit' | 'binary';

// Animation context types (for future use)
export interface AnimationContextType {
  prefersReducedMotion: boolean;
  globalAnimationSpeed: number;
  isAnimationEnabled: boolean;
}
