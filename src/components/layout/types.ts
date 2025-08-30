// Layout Component Types
// Shared type definitions for layout components

import { LucideIcon } from 'lucide-react';

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  external?: boolean;
}

export interface NavigationState {
  isOpen: boolean;
  scrolled: boolean;
  mounted: boolean;
}

// Footer Types
export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
  username?: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// Layout Props
export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  showNavigation?: boolean;
  showFooter?: boolean;
}

// Theme Types
export type ThemeMode = 'light' | 'dark' | 'system';
export type ColorScheme = 'blue' | 'green' | 'purple' | 'yellow' | 'white';

// Responsive Types
export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'wide';
export type ResponsiveValue<T> = T | { [key in Breakpoint]?: T };

// Animation Types
export interface AnimationConfig {
  duration: number;
  delay?: number;
  easing: string;
  stagger?: number;
}

// Loading States
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface LoadingConfig {
  showSpinner: boolean;
  showProgress: boolean;
  message?: string;
  timeout?: number;
}
