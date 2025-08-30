'use client'

import React from 'react'
import { motion, type Variants } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SkillProficiency, ProjectStatus } from '@/types'

export interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  onClick?: () => void
  className?: string
  animate?: boolean
  pulse?: boolean
  glow?: boolean
}

export interface SkillBadgeProps {
  name: string
  proficiency: SkillProficiency
  color?: string
  icon?: LucideIcon
  interactive?: boolean
  onClick?: () => void
  className?: string
  showProficiency?: boolean
}

export interface StatusBadgeProps {
  status: ProjectStatus
  className?: string
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export interface TagBadgeProps {
  tag: string
  removable?: boolean
  onRemove?: () => void
  className?: string
  color?: string
}

export interface BadgeGroupProps {
  children: React.ReactNode
  className?: string
  wrap?: boolean
  spacing?: 'sm' | 'md' | 'lg'
}

const badgeVariants: Variants = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.05,
    y: -2,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
    },
  },
}

const skillBadgeVariants: Variants = {
  rest: {
    scale: 1,
    rotate: 0,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  hover: {
    scale: 1.1,
    rotate: 2,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  tap: {
    scale: 0.95,
    rotate: 0,
  },
}

const pulseVariants: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const glowVariants: Variants = {
  animate: {
    boxShadow: [
      '0 0 5px currentColor',
      '0 0 20px currentColor',
      '0 0 5px currentColor',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const floatVariants: Variants = {
  animate: {
    y: [-2, 2, -2],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  interactive = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  className,
  animate = false,
  pulse = false,
  glow = false,
}: BadgeProps) {
  const baseClasses = cn(
    'inline-flex items-center gap-1.5 font-medium rounded-badge border transition-all duration-200',
    {
      'cursor-pointer hover:opacity-80': interactive || onClick,
      'cursor-default': !interactive && !onClick,
    }
  )

  const variantClasses = {
    default: 'bg-surface text-light-grey border-border-strong',
    primary: 'bg-accent-blue/20 text-accent-blue border-accent-blue/30',
    secondary: 'bg-accent-purple/20 text-accent-purple border-accent-purple/30',
    success: 'bg-accent-green/20 text-accent-green border-accent-green/30',
    warning: 'bg-accent-yellow/20 text-accent-yellow border-accent-yellow/30',
    error: 'bg-red-500/20 text-red-400 border-red-500/30',
    info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs h-5',
    md: 'px-2.5 py-1 text-sm h-6',
    lg: 'px-3 py-1.5 text-sm h-8',
  }

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  }

  const badgeClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  // Build animation props conditionally
  const motionProps: any = {}
  
  if (pulse) {
    motionProps.variants = pulseVariants
    motionProps.animate = "animate"
  } else if (glow) {
    motionProps.variants = glowVariants
    motionProps.animate = "animate"
  } else if (animate) {
    motionProps.variants = floatVariants
    motionProps.animate = "animate"
  } else if (interactive || onClick) {
    motionProps.variants = badgeVariants
    motionProps.initial = "rest"
    motionProps.whileHover = "hover"
    motionProps.whileTap = "tap"
  }

  return (
    <motion.span
      className={badgeClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      } : undefined}
      {...motionProps}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className={iconSizes[size]} />
      )}
      
      <span>{children}</span>
      
      {Icon && iconPosition === 'right' && (
        <Icon className={iconSizes[size]} />
      )}
    </motion.span>
  )
}

export function SkillBadge({
  name,
  proficiency,
  color,
  icon: Icon,
  interactive = true,
  onClick,
  className,
  showProficiency = true,
}: SkillBadgeProps) {
  const proficiencyColors = {
    beginner: '#FCD34D',
    intermediate: '#60A5FA',
    advanced: '#34D399',
    expert: '#A78BFA',
  }

  const badgeColor = color || proficiencyColors[proficiency]
  
  const proficiencyLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate', 
    advanced: 'Advanced',
    expert: 'Expert',
  }

  // Build animation props conditionally
  const motionProps: any = {}
  if (interactive || onClick) {
    motionProps.variants = skillBadgeVariants
    motionProps.initial = "rest"
    motionProps.whileHover = "hover"
    motionProps.whileTap = "tap"
  }

  return (
    <motion.div
      className={cn(
        'relative inline-flex items-center gap-2 px-3 py-2 rounded-lg border backdrop-blur-sm transition-all duration-300',
        'bg-surface/80 border-border-strong hover:border-light-grey',
        { 'cursor-pointer': interactive || onClick },
        className
      )}
      style={{
        boxShadow: `0 2px 8px ${badgeColor}20`,
      }}
      onClick={onClick}
      {...motionProps}
    >
      {Icon && (
        <Icon 
          className="w-4 h-4 flex-shrink-0" 
          style={{ color: badgeColor }}
        />
      )}
      
      <span className="text-white font-medium text-sm">
        {name}
      </span>
      
      {showProficiency && (
        <div className="flex items-center gap-2">
          <div className="w-12 h-1.5 bg-surface-elevated rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: badgeColor }}
              initial={{ width: 0 }}
              animate={{ 
                width: proficiency === 'beginner' ? '25%' : 
                       proficiency === 'intermediate' ? '50%' : 
                       proficiency === 'advanced' ? '75%' : '100%' 
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
          
          <span 
            className="text-xs font-medium"
            style={{ color: badgeColor }}
          >
            {proficiencyLabels[proficiency]}
          </span>
        </div>
      )}

      <motion.div
        className="absolute inset-0 rounded-lg opacity-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${badgeColor}15, transparent)`,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  )
}

export function StatusBadge({
  status,
  className,
  size = 'md',
  animated = true,
}: StatusBadgeProps) {
  interface StatusConfig {
    label: string
    color: string
    icon: string
    pulse?: boolean
    glow?: boolean
  }

  const statusConfig: Record<ProjectStatus, StatusConfig> = {
    concept: { 
      label: 'Concept', 
      color: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
      icon: '💡'
    },
    planning: { 
      label: 'Planning', 
      color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      icon: '📋'
    },
    'in-progress': { 
      label: 'In Progress', 
      color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      icon: '⚡',
      pulse: true
    },
    testing: { 
      label: 'Testing', 
      color: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      icon: '🧪'
    },
    completed: { 
      label: 'Completed', 
      color: 'bg-green-500/20 text-green-400 border-green-500/30',
      icon: '✅'
    },
    deployed: { 
      label: 'Deployed', 
      color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      icon: '🚀',
      glow: true
    },
    maintained: { 
      label: 'Maintained', 
      color: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
      icon: '🔧'
    },
    archived: { 
      label: 'Archived', 
      color: 'bg-gray-600/20 text-gray-500 border-gray-600/30',
      icon: '📦'
    },
    cancelled: { 
      label: 'Cancelled', 
      color: 'bg-red-500/20 text-red-400 border-red-500/30',
      icon: '❌'
    },
    'on-hold': { 
      label: 'On Hold', 
      color: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      icon: '⏸️'
    },
  }

  const config = statusConfig[status]
  const shouldPulse = animated && Boolean(config.pulse)
  const shouldGlow = animated && Boolean(config.glow)

  return (
    <Badge
      variant="default"
      size={size}
      className={cn(config.color, className)}
      pulse={shouldPulse}
      glow={shouldGlow}
    >
      <span className="mr-1">{config.icon}</span>
      {config.label}
    </Badge>
  )
}

export function TagBadge({
  tag,
  removable = false,
  onRemove,
  className,
}: TagBadgeProps) {
  return (
    <motion.div
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border',
        'bg-surface/60 border-border text-light-grey hover:text-white',
        'transition-colors duration-200',
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span>{tag}</span>
      
      {removable && onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 text-medium-grey hover:text-red-400 transition-colors"
          aria-label={`Remove ${tag} tag`}
        >
          ×
        </button>
      )}
    </motion.div>
  )
}

export function BadgeGroup({
  children,
  className,
  wrap = true,
  spacing = 'md',
}: BadgeGroupProps) {
  const spacingClasses = {
    sm: 'gap-1',
    md: 'gap-2', 
    lg: 'gap-3',
  }

  return (
    <div
      className={cn(
        'flex items-center',
        spacingClasses[spacing],
        { 'flex-wrap': wrap },
        className
      )}
    >
      {children}
    </div>
  )
}
