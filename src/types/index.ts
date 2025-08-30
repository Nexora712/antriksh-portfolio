import { LucideIcon } from 'lucide-react'

// Base Types
export interface BaseEntity {
  id: string
  createdAt?: Date
  updatedAt?: Date
}

// Personal Information
export interface PersonalInfo {
  name: string
  title: string
  subtitle?: string
  email: string
  phone?: string
  location: string
  dateOfBirth?: string
  avatar?: string
  resume?: string
  bio: string
  tagline: string
}

// Social Links
export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'portfolio' | 'email'
  url: string
  username?: string
  icon: LucideIcon
  isActive: boolean
}

// Education
export interface Education extends BaseEntity {
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string | 'Present'
  grade?: string
  percentage?: number
  gpa?: number
  location: string
  description?: string
  achievements?: string[]
  coursework?: string[]
  isCurrently: boolean
}

// Skills and Technologies
export interface Skill extends BaseEntity {
  name: string
  category: SkillCategory
  proficiency: SkillProficiency
  yearsOfExperience?: number
  icon?: LucideIcon
  color?: string
  description?: string
  projects?: string[] // Project IDs that use this skill
  certifications?: string[]
}

export type SkillCategory = 
  | 'programming-languages'
  | 'frameworks-libraries' 
  | 'tools-technologies'
  | 'databases'
  | 'game-development'
  | 'hardware-embedded'
  | 'algorithms-ds'
  | 'design-ui-ux'
  | 'soft-skills'

export type SkillProficiency = 
  | 'beginner'      // 0-1 years
  | 'intermediate'  // 1-3 years  
  | 'advanced'      // 3-5 years
  | 'expert'        // 5+ years

// Experience and Positions
export interface Experience extends BaseEntity {
  title: string
  organization: string
  organizationType: 'company' | 'club' | 'volunteer' | 'freelance' | 'academic'
  startDate: string
  endDate: string | 'Present'
  location: string
  description: string
  responsibilities: string[]
  achievements?: string[]
  skills?: string[] // Skill IDs
  isCurrentPosition: boolean
  teamSize?: number
  supervisor?: string
}

// Contact Information
export interface ContactInfo {
  email: string
  phone?: string
  location: string
  timezone: string
  availability: 'available' | 'partially-available' | 'not-available'
  preferredContactMethod: 'email' | 'phone' | 'linkedin'
  responseTime: string // e.g., "Within 24 hours"
}

// Navigation
export interface NavItem {
  label: string
  href: string
  icon?: LucideIcon
  isActive?: boolean
  subItems?: NavItem[]
}

// SEO and Metadata
export interface SEOData {
  title: string
  description: string
  keywords: string[]
  ogImage?: string
  canonicalUrl?: string
  author: string
}

// Animation and UI States
export interface AnimationConfig {
  duration: number
  delay: number
  easing: string
  staggerChildren?: number
}

export interface UIState {
  isLoading: boolean
  error: string | null
  theme: 'light' | 'dark'
  isNavigationOpen: boolean
  activeSection: string
}

// Form Types
export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  budget?: string
  timeline?: string
  projectType?: string[]
}

export interface ContactFormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

// API Response Types
export interface APIResponse<T = any> {
  data: T
  success: boolean
  message: string
  timestamp: string
}

// Component Props Base Types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
  id?: string
}

export interface InteractiveComponentProps extends BaseComponentProps {
  onClick?: () => void
  onHover?: () => void
  disabled?: boolean
  loading?: boolean
}

// Theme and Styling
export interface ThemeColors {
  primary: string
  secondary: string
  accent: string
  background: string
  foreground: string
  muted: string
  border: string
}

export interface BreakpointConfig {
  mobile: number
  tablet: number
  desktop: number
  largeDesktop: number
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>

// Status Types
export type ProjectStatus = 'planning' | 'in-progress' | 'completed' | 'on-hold' | 'cancelled' | 'concept' | 'testing' | 'deployed' | 'maintained' | 'archived'
export type PriorityLevel = 'low' | 'medium' | 'high' | 'critical'

// Project Categories
export type ProjectCategory = 
  | 'game-development'
  | 'web-development'
  | 'mobile-development'
  | 'desktop-application'
  | 'system-programming'
  | 'hardware-embedded'
  | 'machine-learning'
  | 'data-science'
  | 'cybersecurity'
  | 'blockchain'
  | 'iot'
  | 'academic-research'
  | 'open-source'
  | 'personal-project'

// Date Range Type
export interface DateRange {
  start: string
  end: string | 'Present'
}

// Generic Filter Types
export interface FilterOption {
  value: string
  label: string
  count?: number
}

export interface FilterConfig {
  categories: FilterOption[]
  technologies: FilterOption[]
  status: FilterOption[]
  dateRange?: DateRange
}

// Intersection Observer Types
export interface InViewConfig {
  threshold: number
  rootMargin: string
  triggerOnce: boolean
}

// Portfolio Statistics
export interface PortfolioStats {
  totalProjects: number
  completedProjects: number
  technologiesUsed: number
  yearsOfExperience: number
  linesOfCode?: number
  githubContributions?: number
}
