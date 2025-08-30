'use client'

import React from 'react'
import { motion, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface CardProps {
  children: React.ReactNode
  variant?: 'default' | 'elevated' | 'glass' | 'outlined' | 'gradient'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  interactive?: boolean
  loading?: boolean
  onClick?: () => void
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hover?: boolean
}

export interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export interface CardTitleProps {
  children: React.ReactNode
  level?: 1 | 2 | 3 | 4 | 5 | 6
  className?: string
}

export interface CardContentProps {
  children: React.ReactNode
  className?: string
}

export interface CardFooterProps {
  children: React.ReactNode
  className?: string
}

export interface ProjectCardProps {
  title: string
  description: string
  image?: string
  tags?: string[]
  status?: 'in-progress' | 'completed' | 'planning'
  onClick?: () => void
  className?: string
}

const cardVariants: Variants = {
  rest: {
    scale: 1,
    y: 0,
    rotateX: 0,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
  },
  hover: {
    scale: 1.02,
    y: -8,
    rotateX: 2,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.24)',
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
    },
  },
}

const glassVariants: Variants = {
  rest: {
    scale: 1,
    y: 0,
    backdropFilter: 'blur(16px) saturate(180%)',
  },
  hover: {
    scale: 1.01,
    y: -4,
    backdropFilter: 'blur(20px) saturate(200%)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
}

const shimmerVariants: Variants = {
  animate: {
    x: [-100, 300],
    transition: {
      duration: 1.5,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 3,
    },
  },
}

const loadingVariants: Variants = {
  animate: {
    opacity: [0.5, 1, 0.5],
    transition: {
      duration: 1.5,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
}

export default function Card({
  children,
  variant = 'default',
  size = 'md',
  interactive = false,
  loading = false,
  onClick,
  className,
  padding = 'md',
  hover = true,
}: CardProps) {
  const baseClasses = cn(
    'relative rounded-card border transition-all duration-300 overflow-hidden',
    {
      'cursor-pointer': interactive || onClick,
      'cursor-default': !interactive && !onClick,
    }
  )

  const variantClasses = {
    default: 'bg-surface border-border',
    elevated: 'bg-surface-elevated border-border-strong shadow-card-elevated',
    glass: 'bg-white/8 backdrop-blur-md border-white/12 shadow-lg',
    outlined: 'bg-transparent border-border-strong hover:border-light-grey',
    gradient: 'bg-gradient-to-br from-surface to-surface-elevated border-border-strong',
  }

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }

  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  }

  const cardClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    paddingClasses[padding],
    className
  )

  const AnimationVariant = variant === 'glass' ? glassVariants : cardVariants
  const shouldAnimate = (interactive || onClick) && hover && !loading

  const CardContent = () => (
    <>
      {loading && (
        <motion.div
          className="absolute inset-0 bg-surface/50 backdrop-blur-sm rounded-card flex items-center justify-center z-10"
          variants={loadingVariants}
          animate="animate"
        >
          <div className="flex space-x-1">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-accent-blue rounded-full"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}

      <div className={cn('relative z-0', { 'opacity-50': loading })}>
        {children}
      </div>

      {shouldAnimate && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
          variants={shimmerVariants}
          whileHover="animate"
        />
      )}

      {(interactive || onClick) && (
        <div className="absolute inset-0 rounded-card bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}
    </>
  )

  // Build motion props conditionally
  const motionProps: any = {}
  if (shouldAnimate) {
    motionProps.variants = AnimationVariant
    motionProps.initial = "rest"
    motionProps.whileHover = "hover"
    motionProps.whileTap = "tap"
  }

  return (
    <motion.div
      className={cn(cardClasses, 'group')}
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
      <CardContent />
    </motion.div>
  )
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('pb-4 border-b border-border', className)}>
      {children}
    </div>
  )
}

export function CardTitle({ children, level = 3, className }: CardTitleProps) {
  const Component = `h${level}` as keyof JSX.IntrinsicElements

  return (
    <Component
      className={cn(
        'font-space-grotesk font-semibold text-white leading-tight',
        {
          'text-2xl': level <= 2,
          'text-xl': level === 3,
          'text-lg': level === 4,
          'text-base': level >= 5,
        },
        className
      )}
    >
      {children}
    </Component>
  )
}

export function CardContent({ children, className }: CardContentProps) {
  return (
    <div className={cn('text-light-grey leading-relaxed', className)}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn('pt-4 border-t border-border flex items-center justify-between', className)}>
      {children}
    </div>
  )
}

export function ProjectCard({
  title,
  description,
  image,
  tags = [],
  status = 'completed',
  onClick,
  className,
}: ProjectCardProps) {
  const statusColors = {
    planning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'in-progress': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  }

  // Build Card props conditionally to avoid passing undefined
  const cardProps: any = {
    variant: 'elevated' as const,
    className: cn('group overflow-hidden', className),
    padding: 'none' as const,
  }

  // Only add interactive and onClick if onClick is defined
  if (onClick) {
    cardProps.interactive = true
    cardProps.onClick = onClick
  }

  return (
    <Card {...cardProps}>
      {image && (
        <div className="relative h-48 bg-surface-elevated overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className={cn(
            'absolute top-3 right-3 px-2 py-1 rounded-badge text-xs font-medium border backdrop-blur-sm',
            statusColors[status]
          )}>
            {status.replace('-', ' ')}
          </div>
        </div>
      )}

      <div className="p-6">
        <CardTitle className="mb-2 group-hover:text-accent-blue transition-colors duration-300">
          {title}
        </CardTitle>
        
        <CardContent className="mb-4 line-clamp-3">
          {description}
        </CardContent>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-surface border border-border-strong rounded text-light-grey"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="px-2 py-1 text-xs text-medium-grey">
                +{tags.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}
