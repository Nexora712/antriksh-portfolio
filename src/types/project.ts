import { BaseEntity, Skill, DateRange, AnimationConfig } from './index'
import { LucideIcon } from 'lucide-react'

// Main Project Interface
export interface Project extends BaseEntity {
  title: string
  slug: string
  description: string
  longDescription?: string
  category: ProjectCategory
  status: ProjectStatus
  priority: ProjectPriority
  
  // Dates
  startDate: string
  endDate: string | 'Present'
  duration?: string // Calculated field like "3 months"
  
  // Team and Collaboration
  teamSize: number
  role: string
  guide?: string
  collaborators?: ProjectCollaborator[]
  
  // Technical Details
  technologies: ProjectTechnology[]
  techStack: TechStack
  features: ProjectFeature[]
  challenges?: ProjectChallenge[]
  learnings?: string[]
  
  // Media and Assets
  images: ProjectImage[]
  videos?: ProjectVideo[]
  screenshots?: ProjectScreenshot[]
  logo?: string
  thumbnail: string
  
  // Links and Resources
  links: ProjectLink[]
  repositories?: ProjectRepository[]
  documentation?: string
  
  // Metrics and Analytics
  metrics?: ProjectMetrics
  testimonials?: ProjectTestimonial[]
  
  // Display and UI
  featured: boolean
  highlighted: boolean
  showOnHomepage: boolean
  displayOrder: number
  color?: string
  gradient?: string
  
  // SEO and Marketing
  seo?: ProjectSEO
  tags: string[]
  keywords?: string[]
}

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

export type ProjectStatus = 
  | 'concept'
  | 'planning'
  | 'in-progress'
  | 'testing'
  | 'completed'
  | 'deployed'
  | 'maintained'
  | 'archived'
  | 'cancelled'

export type ProjectPriority = 
  | 'low'
  | 'medium'
  | 'high'
  | 'critical'
  | 'showcase'

// Team and Collaboration
export interface ProjectCollaborator {
  id: string
  name: string
  role: string
  avatar?: string
  profileUrl?: string
  contribution: string
}

// Technology Stack
export interface ProjectTechnology {
  id: string
  name: string
  category: TechnologyCategory
  version?: string
  description?: string
  icon?: LucideIcon | string
  color?: string
  proficiency: 'basic' | 'intermediate' | 'advanced' | 'expert'
  usageDescription?: string
}

export type TechnologyCategory =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'framework'
  | 'library'
  | 'tool'
  | 'language'
  | 'platform'
  | 'game-engine'
  | 'graphics'
  | 'physics'
  | 'ai-ml'
  | 'testing'
  | 'deployment'
  | 'monitoring'

export interface TechStack {
  frontend?: ProjectTechnology[]
  backend?: ProjectTechnology[]
  database?: ProjectTechnology[]
  tools?: ProjectTechnology[]
  gameEngine?: ProjectTechnology[]
  languages: ProjectTechnology[]
  frameworks?: ProjectTechnology[]
  libraries?: ProjectTechnology[]
}

// Project Features
export interface ProjectFeature {
  id: string
  title: string
  description: string
  implemented: boolean
  priority: 'low' | 'medium' | 'high' | 'critical'
  complexity: 'simple' | 'moderate' | 'complex' | 'very-complex'
  estimatedHours?: number
  actualHours?: number
  screenshots?: string[]
  demoUrl?: string
}

// Challenges and Solutions
export interface ProjectChallenge {
  id: string
  title: string
  description: string
  category: 'technical' | 'design' | 'performance' | 'team' | 'timeline' | 'scope'
  impact: 'low' | 'medium' | 'high' | 'critical'
  solution: string
  timeSpent?: number
  lessonsLearned: string[]
  relatedTechnologies?: string[]
}

// Media Assets
export interface ProjectImage {
  id: string
  url: string
  alt: string
  caption?: string
  type: 'screenshot' | 'diagram' | 'logo' | 'banner' | 'mockup' | 'photo'
  featured: boolean
  order: number
  width?: number
  height?: number
}

export interface ProjectVideo {
  id: string
  url: string
  title: string
  description?: string
  type: 'demo' | 'tutorial' | 'presentation' | 'gameplay' | 'walkthrough'
  thumbnail: string
  duration?: number
  featured: boolean
}

export interface ProjectScreenshot {
  id: string
  url: string
  title: string
  description?: string
  category: 'gameplay' | 'ui' | 'admin' | 'mobile' | 'desktop' | 'feature'
  device?: 'desktop' | 'tablet' | 'mobile'
}

// Links and Resources
export interface ProjectLink {
  id: string
  label: string
  url: string
  type: ProjectLinkType
  icon?: LucideIcon
  primary: boolean
  description?: string
}

export type ProjectLinkType = 
  | 'live-demo'
  | 'github'
  | 'documentation'
  | 'case-study'
  | 'download'
  | 'play-store'
  | 'app-store'
  | 'steam'
  | 'itch-io'
  | 'website'
  | 'api'
  | 'presentation'
  | 'video'
  | 'article'

export interface ProjectRepository {
  id: string
  name: string
  url: string
  platform: 'github' | 'gitlab' | 'bitbucket'
  private: boolean
  stars?: number
  forks?: number
  language: string
  description: string
}

// Metrics and Performance
export interface ProjectMetrics {
  linesOfCode?: number
  commits?: number
  contributors?: number
  stars?: number
  forks?: number
  downloads?: number
  users?: number
  performanceScore?: number
  loadTime?: number
  testCoverage?: number
  bugsFixed?: number
  features?: number
}

// Testimonials and Feedback
export interface ProjectTestimonial {
  id: string
  author: string
  role?: string
  company?: string
  content: string
  rating?: number
  date: string
  avatar?: string
  verified: boolean
}

// SEO and Marketing
export interface ProjectSEO {
  title: string
  description: string
  keywords: string[]
  ogImage?: string
  canonicalUrl?: string
}

// Game-Specific Types
export interface GameProjectDetails {
  genre: GameGenre[]
  platform: GamePlatform[]
  players: 'single' | 'multi' | 'both'
  rating?: GameRating
  gameEngine: string
  gameplayDuration?: string
  difficulty: 'easy' | 'medium' | 'hard' | 'variable'
  mechanics: string[]
  artStyle: string
  soundDesign?: string
  controls: string[]
}

export type GameGenre = 
  | 'action'
  | 'adventure'
  | 'rpg'
  | 'strategy'
  | 'simulation'
  | 'puzzle'
  | 'racing'
  | 'sports'
  | 'fighting'
  | 'platformer'
  | 'shooter'
  | 'survival'
  | 'horror'
  | 'casual'

export type GamePlatform = 
  | 'web'
  | 'desktop'
  | 'mobile'
  | 'console'
  | 'vr'
  | 'ar'

export type GameRating = 
  | 'E' // Everyone
  | 'E10+' // Everyone 10+
  | 'T' // Teen
  | 'M' // Mature
  | 'AO' // Adults Only

// Project Creation and Update Types
export type CreateProjectInput = Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'slug'>
export type UpdateProjectInput = Partial<Omit<Project, 'id' | 'createdAt'>>

// Filter and Search Types
export interface ProjectFilters {
  categories?: ProjectCategory[]
  technologies?: string[]
  status?: ProjectStatus[]
  featured?: boolean
  dateRange?: DateRange
  search?: string
}

export interface ProjectSortOption {
  field: keyof Project
  direction: 'asc' | 'desc'
  label: string
}

// Component-Specific Types
export interface ProjectCardProps {
  project: Project
  variant?: 'default' | 'featured' | 'compact'
  showDetails?: boolean
  onClick?: (project: Project) => void
  animationConfig?: AnimationConfig
}

export interface ProjectGridProps {
  projects: Project[]
  columns?: number
  gap?: number
  filters?: ProjectFilters
  sortBy?: ProjectSortOption
  loading?: boolean
}

// API Response Types
export interface ProjectListResponse {
  projects: Project[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface ProjectResponse {
  project: Project
  related?: Project[]
  similar?: Project[]
}
