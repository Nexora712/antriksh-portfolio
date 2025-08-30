// Layout Components Barrel Export
// Centralized exports for all layout-related components

// Core Layout Components
export { default as Navigation } from './Navigation';
export { default as Footer } from './Footer';

// Layout Component Types
export type { 
  NavItem,
  NavigationState,
  SocialLink,
  FooterLink,
  FooterSection,
  LayoutProps,
  ThemeMode,
  ColorScheme,
  Breakpoint,
  ResponsiveValue,
  AnimationConfig,
  LoadingState,
  LoadingConfig
} from './types';

// Layout Utilities (if you create them later)
// export { default as LayoutProvider } from './LayoutProvider';
// export { default as useLayout } from './useLayout';

// Re-export everything from types for convenience
export * from './types';
