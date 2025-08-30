import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { SkillProficiency, ProjectStatus, ProjectCategory } from '@/types'

/**
 * Combines Tailwind CSS classes with proper merging
 * Handles conflicting classes and removes duplicates
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats dates consistently throughout the application
 */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
  
  return dateObj.toLocaleDateString('en-US', { ...defaultOptions, ...options })
}

/**
 * Formats date ranges (e.g., "Jan 2023 - Present")
 */
export function formatDateRange(startDate: string, endDate: string | 'Present'): string {
  const start = new Date(startDate).toLocaleDateString('en-US', { 
    month: 'short', 
    year: 'numeric' 
  })
  
  if (endDate === 'Present') {
    return `${start} - Present`
  }
  
  const end = new Date(endDate).toLocaleDateString('en-US', { 
    month: 'short', 
    year: 'numeric' 
  })
  
  return `${start} - ${end}`
}

/**
 * Calculates duration between two dates
 */
export function calculateDuration(startDate: string, endDate: string | 'Present'): string {
  const start = new Date(startDate)
  const end = endDate === 'Present' ? new Date() : new Date(endDate)
  
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffMonths / 12)
  
  if (diffYears >= 1) {
    const remainingMonths = diffMonths % 12
    if (remainingMonths === 0) {
      return `${diffYears} ${diffYears === 1 ? 'year' : 'years'}`
    }
    return `${diffYears} ${diffYears === 1 ? 'year' : 'years'} ${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`
  }
  
  if (diffMonths >= 1) {
    return `${diffMonths} ${diffMonths === 1 ? 'month' : 'months'}`
  }
  
  return `${diffDays} ${diffDays === 1 ? 'day' : 'days'}`
}

/**
 * Slugify text for URLs and IDs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-')
    .trim()
}

/**
 * Truncate text to specified length with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Capitalize first letter of each word
 */
export function capitalizeWords(text: string): string {
  return text.replace(/\b\w/g, l => l.toUpperCase())
}

/**
 * Generate random string for IDs
 */
export function generateId(length: number = 8): string {
  return Math.random().toString(36).substring(2, length + 2)
}

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as unknown as T
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as unknown as T
  if (typeof obj === 'object') {
    const clonedObj = {} as T
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
  return obj
}

/**
 * Debounce function calls
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Throttle function calls
 */
export function throttle<T extends (...args: any[]) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element: Element): boolean {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

/**
 * Smooth scroll to element
 */
export function scrollToElement(element: Element | string, offset: number = 0): void {
  const targetElement = typeof element === 'string' 
    ? document.querySelector(element) 
    : element
    
  if (!targetElement) return
  
  const rect = targetElement.getBoundingClientRect()
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const targetPosition = rect.top + scrollTop - offset
  
  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  })
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.left = '-999999px'
    textArea.style.top = '-999999px'
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    
    try {
      document.execCommand('copy')
      textArea.remove()
      return true
    } catch (error) {
      textArea.remove()
      return false
    }
  }
}

/**
 * Format file size in human readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Get skill proficiency color
 */
export function getSkillProficiencyColor(proficiency: SkillProficiency): string {
  const colors = {
    beginner: '#FCD34D',
    intermediate: '#60A5FA',
    advanced: '#34D399',
    expert: '#A78BFA'
  }
  return colors[proficiency]
}

/**
 * Get skill proficiency percentage
 */
export function getSkillProficiencyPercentage(proficiency: SkillProficiency): number {
  const percentages = {
    beginner: 40,
    intermediate: 60,
    advanced: 80,
    expert: 95
  }
  return percentages[proficiency]
}

/**
 * Get project status color
 */
export function getProjectStatusColor(status: ProjectStatus): string {
  const colors: Record<ProjectStatus, string> = {
    concept: '#9CA3AF',
    planning: '#FBBF24',
    'in-progress': '#60A5FA',
    testing: '#A78BFA',
    completed: '#10B981',
    deployed: '#34D399',
    maintained: '#059669',
    archived: '#6B7280',
    cancelled: '#EF4444',
    'on-hold': '#F59E0B'
  }
  return colors[status]
}

/**
 * Get project category color
 */
export function getProjectCategoryColor(category: ProjectCategory): string {
  const colors: Record<ProjectCategory, string> = {
    'game-development': '#34D399',
    'web-development': '#60A5FA',
    'mobile-development': '#A78BFA',
    'desktop-application': '#FBBF24',
    'system-programming': '#F87171',
    'hardware-embedded': '#FB7185',
    'machine-learning': '#10B981',
    'data-science': '#06B6D4',
    'cybersecurity': '#EF4444',
    'blockchain': '#FBBF24',
    'iot': '#8B5CF6',
    'academic-research': '#3B82F6',
    'open-source': '#059669',
    'personal-project': '#EC4899'
  }
  return colors[category]
}

/**
 * Generate color palette from primary color
 */
export function generateColorPalette(baseColor: string): {
  50: string, 100: string, 200: string, 300: string, 400: string,
  500: string, 600: string, 700: string, 800: string, 900: string
} {
  // This is a simplified version - in a real app you'd use a proper color library
  return {
    50: `${baseColor}0D`,   // 5% opacity
    100: `${baseColor}1A`,  // 10% opacity
    200: `${baseColor}33`,  // 20% opacity
    300: `${baseColor}4D`,  // 30% opacity
    400: `${baseColor}66`,  // 40% opacity
    500: baseColor,         // Base color
    600: `${baseColor}CC`,  // 80% opacity
    700: `${baseColor}B3`,  // 70% opacity
    800: `${baseColor}80`,  // 50% opacity
    900: `${baseColor}4D`   // 30% opacity (dark)
  }
}

/**
 * Calculate reading time for text content
 */
export function calculateReadingTime(text: string, wordsPerMinute: number = 200): number {
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Get device type based on screen size
 */
export function getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop'
  
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate SEO-friendly meta description
 */
export function generateMetaDescription(content: string, maxLength: number = 160): string {
  const cleaned = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
  return truncateText(cleaned, maxLength)
}

/**
 * Local storage utilities with error handling
 */
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    if (typeof window === 'undefined') return defaultValue
    
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.warn(`Error reading from localStorage key "${key}":`, error)
      return defaultValue
    }
  },
  
  set: <T>(key: string, value: T): boolean => {
    if (typeof window === 'undefined') return false
    
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error)
      return false
    }
  },
  
  remove: (key: string): boolean => {
    if (typeof window === 'undefined') return false
    
    try {
      window.localStorage.removeItem(key)
      return true
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error)
      return false
    }
  }
}

/**
 * Array utilities
 */
export const arrayUtils = {
  shuffle: <T>(array: T[]): T[] => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const temp = shuffled[i]
      shuffled[i] = shuffled[j]!
      shuffled[j] = temp!
    }
    return shuffled
  },
  
  unique: <T>(array: T[]): T[] => [...new Set(array)],
  
  groupBy: <T, K extends keyof T>(array: T[], key: K): Record<string, T[]> => {
    return array.reduce((groups, item) => {
      const group = String(item[key])
      groups[group] = groups[group] || []
      groups[group].push(item)
      return groups
    }, {} as Record<string, T[]>)
  },
  
  sortBy: <T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] => {
    return [...array].sort((a, b) => {
      const aVal = a[key]
      const bVal = b[key]
      
      if (aVal < bVal) return direction === 'asc' ? -1 : 1
      if (aVal > bVal) return direction === 'asc' ? 1 : -1
      return 0
    })
  }
}
