import { LucideIcon } from 'lucide-react'
import { BaseEntity } from './index'

// Main Skill Interface
export interface Skill extends BaseEntity {
  name: string
  displayName?: string
  category: SkillCategory
  subcategory?: string
  proficiency: SkillProficiency
  proficiencyScore: number // 0-100
  
  // Experience Details
  yearsOfExperience: number
  firstUsed: string // Year or date
  lastUsed: string // Year or date or "Present"
  
  // Visual and Display
  icon?: LucideIcon | string
  color: string
  gradient?: SkillGradient
  logo?: string
  
  // Description and Context
  description: string
  shortDescription?: string
  useCases: string[]
  
  // Learning and Certification
  certifications?: SkillCertification[]
  courses?: SkillCourse[]
  learningResources?: SkillResource[]
  
  // Project Relations
  projectsUsed: string[] // Project IDs
  featuredProjects?: string[] // Key projects highlighting this skill
  
  // Display Properties
  featured: boolean
  showOnResume: boolean
  displayOrder: number
  groupWith?: string[] // Related skill IDs to group together
  
  // Endorsements and Validation
  endorsements?: SkillEndorsement[]
  githubRepos?: string[]
  linesOfCode?: number
}

// Skill Categories (Based on Antriksh's expertise)
export type SkillCategory = 
  | 'programming-languages'
  | 'game-development'
  | 'web-development'
  | 'tools-technologies'
  | 'frameworks-libraries'
  | 'algorithms-data-structures'
  | 'computer-systems'
  | 'hardware-embedded'
  | 'design-ui-ux'
  | 'databases'
  | 'version-control'
  | 'testing-qa'
  | 'soft-skills'
  | 'academic-coursework'

// Proficiency Levels
export type SkillProficiency = 
  | 'learning'      // Just started learning
  | 'beginner'      // 0-1 years, basic understanding
  | 'intermediate'  // 1-3 years, comfortable usage
  | 'advanced'      // 3-5 years, deep knowledge
  | 'expert'        // 5+ years, can teach others
  | 'master'        // Industry expert level

// Skill Gradients for Visual Appeal
export interface SkillGradient {
  from: string
  to: string
  direction?: 'to-r' | 'to-l' | 'to-t' | 'to-b' | 'to-br' | 'to-tr'
}

// Certifications
export interface SkillCertification {
  id: string
  name: string
  issuer: string
  issueDate: string
  expiryDate?: string
  credentialId?: string
  verificationUrl?: string
  badge?: string
}

// Courses and Learning
export interface SkillCourse {
  id: string
  title: string
  provider: string
  completionDate: string
  certificate?: string
  rating?: number
  duration: string
}

export interface SkillResource {
  id: string
  title: string
  type: 'book' | 'course' | 'documentation' | 'tutorial' | 'video' | 'blog'
  url?: string
  author?: string
  rating?: number
  notes?: string
}

// Endorsements
export interface SkillEndorsement {
  id: string
  endorser: string
  relationship: 'colleague' | 'supervisor' | 'client' | 'mentor' | 'peer'
  message: string
  date: string
  verified: boolean
}

// Programming Language Specific Details
export interface ProgrammingLanguageSkill extends Skill {
  syntax: 'C-like' | 'Python-like' | 'Functional' | 'Assembly' | 'Markup'
  paradigms: ProgrammingParadigm[]
  applications: LanguageApplication[]
  frameworks?: string[]
  libraries?: string[]
  ecosystemKnowledge: EcosystemKnowledge
  codeExamples?: CodeExample[]
}

export type ProgrammingParadigm = 
  | 'object-oriented'
  | 'procedural'
  | 'functional'
  | 'declarative'
  | 'imperative'
  | 'event-driven'
  | 'concurrent'

export type LanguageApplication = 
  | 'web-development'
  | 'mobile-development'
  | 'game-development'
  | 'system-programming'
  | 'embedded-systems'
  | 'data-science'
  | 'machine-learning'
  | 'desktop-applications'
  | 'scripting'
  | 'hardware-description'

export interface EcosystemKnowledge {
  packageManagers: string[]
  buildTools: string[]
  testingFrameworks: string[]
  ides: string[]
  debuggingTools: string[]
}

export interface CodeExample {
  id: string
  title: string
  description: string
  code: string
  githubUrl?: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

// Game Development Specific Skills
export interface GameDevSkill extends Skill {
  gameEngines: string[]
  platforms: GameDevPlatform[]
  disciplines: GameDevDiscipline[]
  genres: GameGenre[]
  gameProjects: string[] // Project IDs
}

export type GameDevPlatform = 
  | 'desktop'
  | 'mobile'
  | 'web'
  | 'console'
  | 'vr'
  | 'ar'

export type GameDevDiscipline = 
  | 'programming'
  | 'game-design'
  | 'level-design'
  | 'ui-ux'
  | 'graphics'
  | 'audio'
  | 'physics'
  | 'ai'
  | 'networking'
  | 'optimization'

export type GameGenre = 
  | 'action'
  | 'adventure'
  | 'rpg'
  | 'strategy'
  | 'puzzle'
  | 'platformer'
  | 'racing'
  | 'simulation'
  | 'casual'
  | 'indie'

// Tool and Technology Skills
export interface ToolSkill extends Skill {
  toolType: ToolType
  integrations: string[]
  workflows: string[]
  productivity: ProductivityMetric
}

export type ToolType = 
  | 'ide'
  | 'version-control'
  | 'design-tool'
  | 'game-engine'
  | 'hardware-tool'
  | 'testing-tool'
  | 'deployment-tool'
  | 'monitoring-tool'
  | 'collaboration-tool'

export interface ProductivityMetric {
  timesSaved?: string
  efficiency?: number // percentage improvement
  automations?: string[]
}

// Skill Groups for Organization
export interface SkillGroup {
  id: string
  name: string
  description: string
  category: SkillCategory
  skills: string[] // Skill IDs
  featured: boolean
  displayOrder: number
  icon?: LucideIcon
  color: string
}

// Skill Assessment and Progress
export interface SkillAssessment {
  skillId: string
  date: string
  selfRating: number // 1-10
  peerRating?: number
  mentorRating?: number
  projectPerformance?: number
  areasOfImprovement: string[]
  nextSteps: string[]
}

export interface SkillProgress {
  skillId: string
  milestones: SkillMilestone[]
  currentGoal?: string
  targetProficiency?: SkillProficiency
  estimatedTimeToReach?: string
}

export interface SkillMilestone {
  id: string
  title: string
  description: string
  date: string
  type: 'project' | 'certification' | 'learning' | 'achievement'
  evidence?: string[]
}

// Skills Matrix and Comparison
export interface SkillMatrix {
  categories: SkillCategory[]
  skills: Skill[]
  comparison?: SkillComparison[]
}

export interface SkillComparison {
  skillId: string
  marketDemand: 'low' | 'medium' | 'high' | 'very-high'
  salaryImpact: 'low' | 'medium' | 'high' | 'very-high'
  learningCurve: 'easy' | 'moderate' | 'steep' | 'very-steep'
  industryRelevance: number // 1-10
}

// Skill Search and Filter Types
export interface SkillFilters {
  categories?: SkillCategory[]
  proficiency?: SkillProficiency[]
  featured?: boolean
  yearsRange?: [number, number]
  search?: string
}

export interface SkillSortOption {
  field: keyof Skill
  direction: 'asc' | 'desc'
  label: string
}

// Component Props
export interface SkillBadgeProps {
  skill: Skill
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'featured' | 'minimal'
  showProficiency?: boolean
  interactive?: boolean
  onClick?: (skill: Skill) => void
}

export interface SkillGridProps {
  skills: Skill[]
  columns?: number
  gap?: number
  showCategories?: boolean
  filters?: SkillFilters
  sortBy?: SkillSortOption
}

// API Types
export interface SkillsResponse {
  skills: Skill[]
  groups: SkillGroup[]
  total: number
}

// Skill Presets based on Antriksh's background
export type PredefinedSkillSet = 
  | 'programming-fundamentals'
  | 'game-development-stack'
  | 'algorithms-expert'
  | 'computer-systems'
  | 'full-stack-development'
  | 'academic-research'
