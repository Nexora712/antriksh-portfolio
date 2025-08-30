'use client'

import React from 'react'
import { motion, type Variants } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'cta'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  loading?: boolean
  leftIcon?: LucideIcon
  rightIcon?: LucideIcon
  fullWidth?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
  href?: string
  target?: string
  download?: boolean | string
}

export interface ButtonGroupProps {
  children: React.ReactNode
  orientation?: 'horizontal' | 'vertical'
  spacing?: 'sm' | 'md' | 'lg'
  className?: string
}

export interface IconButtonProps {
  icon: LucideIcon
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick: () => void
  className?: string
  'aria-label': string
}

const buttonVariants: Variants = {
  rest: {
    scale: 1,
    y: 0,
  },
  hover: {
    scale: 1.02,
    y: -2,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.98,
    y: 0,
    transition: {
      duration: 0.1,
    },
  },
}

const ctaVariants: Variants = {
  rest: {
    scale: 1,
    rotate: 0,
    boxShadow: '0 4px 16px rgba(96, 165, 250, 0.3)',
  },
  hover: {
    scale: 1.05,
    rotate: 1,
    boxShadow: '0 8px 32px rgba(96, 165, 250, 0.6)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: {
    scale: 0.95,
    rotate: 0,
  },
}

const iconVariants: Variants = {
  rest: { x: 0 },
  hover: { x: 4 },
}

const loadingVariants: Variants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      ease: 'linear',
      repeat: Infinity,
    },
  },
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  fullWidth = false,
  onClick,
  type = 'button',
  className,
  href,
  target,
  download,
}: ButtonProps) {
  const baseClasses = cn(
    'relative inline-flex items-center justify-center gap-2 font-medium rounded-button transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden',
    {
      'w-full': fullWidth,
    }
  )

  const variantClasses = {
    primary: 'bg-white text-black hover:bg-gray-100 shadow-button',
    secondary: 'bg-surface border border-border-strong text-white hover:bg-surface-elevated hover:border-light-grey',
    ghost: 'text-light-grey hover:text-white hover:bg-surface',
    outline: 'border border-border-strong text-white hover:bg-white hover:text-black hover:border-white',
    cta: 'bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold shadow-lg hover:shadow-xl',
  }

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm h-8',
    md: 'px-4 py-3 text-sm h-10',
    lg: 'px-6 py-4 text-base h-12',
    xl: 'px-8 py-5 text-lg h-14',
  }

  const buttonClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  )

  const AnimationVariant = variant === 'cta' ? ctaVariants : buttonVariants
  const isInteractive = !disabled && !loading

  const ButtonContent = () => (
    <>
      {loading && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-inherit rounded-button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            variants={loadingVariants}
            animate="animate"
          />
        </motion.div>
      )}

      <span className={cn('flex items-center gap-2', { 'opacity-0': loading })}>
        {LeftIcon && (
          <motion.div variants={iconVariants}>
            <LeftIcon className="w-4 h-4" />
          </motion.div>
        )}
        
        <span className="relative">{children}</span>
        
        {RightIcon && (
          <motion.div variants={iconVariants}>
            <RightIcon className="w-4 h-4" />
          </motion.div>
        )}
      </span>

      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
        whileHover={{
          translateX: '100%',
          transition: { duration: 0.6, ease: 'easeInOut' },
        }}
      />
    </>
  )

  // Build motion props conditionally
  const motionProps: any = {}
  if (isInteractive) {
    motionProps.variants = AnimationVariant
    motionProps.initial = "rest"
    motionProps.whileHover = "hover"
    motionProps.whileTap = "tap"
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        download={download}
        className={buttonClasses}
        aria-disabled={disabled}
        {...motionProps}
      >
        <ButtonContent />
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={buttonClasses}
      {...motionProps}
    >
      <ButtonContent />
    </motion.button>
  )
}

export function ButtonGroup({
  children,
  orientation = 'horizontal',
  spacing = 'md',
  className,
}: ButtonGroupProps) {
  const spacingClasses = {
    sm: orientation === 'horizontal' ? 'gap-2' : 'gap-2',
    md: orientation === 'horizontal' ? 'gap-3' : 'gap-3',
    lg: orientation === 'horizontal' ? 'gap-4' : 'gap-4',
  }

  const orientationClasses = {
    horizontal: 'flex-row items-center',
    vertical: 'flex-col items-stretch',
  }

  return (
    <div
      className={cn(
        'flex',
        orientationClasses[orientation],
        spacingClasses[spacing],
        className
      )}
    >
      {children}
    </div>
  )
}

export function IconButton({
  icon: Icon,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  className,
  'aria-label': ariaLabel,
}: IconButtonProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 p-2',
    md: 'w-10 h-10 p-2.5',
    lg: 'w-12 h-12 p-3',
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  return (
    <Button
      variant={variant}
      disabled={disabled}
      loading={loading}
      onClick={onClick}
      className={cn('rounded-full', sizeClasses[size], className)}
      aria-label={ariaLabel}
    >
      {!loading && <Icon className={iconSizes[size]} />}
    </Button>
  )
}
