'use client'

import React, { useState, forwardRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import { LucideIcon, Eye, EyeOff, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  success?: string
  leftIcon?: LucideIcon
  rightIcon?: LucideIcon
  clearable?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'glass'
  containerClassName?: string
}

export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string
  error?: string
  success?: string
  resize?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'glass'
  containerClassName?: string
}

export interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  loading?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const inputVariants: Variants = {
  rest: {
    scale: 1,
    boxShadow: '0 0 0 1px var(--border)',
  },
  focus: {
    scale: 1.01,
    boxShadow: '0 0 0 2px var(--accent-blue), 0 0 12px rgba(96, 165, 250, 0.3)',
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  error: {
    boxShadow: '0 0 0 2px #EF4444, 0 0 12px rgba(239, 68, 68, 0.3)',
  },
  success: {
    boxShadow: '0 0 0 2px var(--accent-green), 0 0 12px rgba(52, 211, 153, 0.3)',
  },
}

const labelVariants: Variants = {
  rest: {
    y: 0,
    scale: 1,
    color: 'var(--medium-grey)',
  },
  focus: {
    y: -20,
    scale: 0.85,
    color: 'var(--accent-blue)',
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  filled: {
    y: -20,
    scale: 0.85,
    color: 'var(--light-grey)',
  },
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  placeholder,
  type = 'text',
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  required = false,
  error,
  success,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  clearable = false,
  size = 'md',
  variant = 'default',
  className,
  containerClassName,
  autoComplete,
  maxLength,
  minLength,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [internalValue, setInternalValue] = useState(defaultValue || '')

  const currentValue = value !== undefined ? value : internalValue
  const isPasswordType = type === 'password'
  const isSearchType = type === 'search'
  const hasValue = currentValue && currentValue.toString().length > 0
  const isFloatingLabel = variant === 'default' && label

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    if (value === undefined) {
      setInternalValue(newValue)
    }
    onChange?.(e)
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true)
    onFocus?.(e)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false)
    onBlur?.(e)
  }

  const handleClear = () => {
    const newValue = ''
    if (value === undefined) {
      setInternalValue(newValue)
    }
    const syntheticEvent = {
      target: { value: newValue },
      currentTarget: { value: newValue },
    } as React.ChangeEvent<HTMLInputElement>
    onChange?.(syntheticEvent)
  }

  const baseClasses = cn(
    'w-full bg-transparent border rounded-input transition-all duration-200 outline-none',
    'placeholder:text-medium-grey disabled:opacity-50 disabled:cursor-not-allowed',
    'text-white font-inter'
  )

  const variantClasses = {
    default: 'bg-surface border-border focus:border-accent-blue',
    filled: 'bg-surface-elevated border-border-strong focus:border-accent-blue',
    glass: 'bg-white/5 backdrop-blur-md border-white/10 focus:border-accent-blue focus:bg-white/10',
  }

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm h-9',
    md: 'px-4 py-3 text-sm h-11',
    lg: 'px-5 py-4 text-base h-13',
  }

  const inputClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    {
      'pl-10': LeftIcon || isSearchType,
      'pr-10': RightIcon || clearable || isPasswordType,
      'border-red-500': error,
      'border-accent-green': success && !error,
    },
    className
  )

  const getAnimationState = () => {
    if (error) return 'error'
    if (success && !error) return 'success'
    if (isFocused) return 'focus'
    return 'rest'
  }

  const getLabelState = () => {
    if (isFocused || hasValue) return 'focus'
    if (hasValue) return 'filled'
    return 'rest'
  }

  return (
    <div className={cn('relative w-full', containerClassName)}>
      {label && (
        <div className="mb-1">
          {isFloatingLabel ? (
            <motion.label
              className="absolute left-4 top-3 pointer-events-none origin-left z-10"
              variants={labelVariants}
              animate={getLabelState()}
            >
              {label}
              {required && <span className="text-red-400 ml-1">*</span>}
            </motion.label>
          ) : (
            <label className="block text-sm font-medium text-light-grey mb-2">
              {label}
              {required && <span className="text-red-400 ml-1">*</span>}
            </label>
          )}
        </div>
      )}

      <motion.div
        className="relative"
        variants={inputVariants}
        animate={getAnimationState()}
      >
        {(LeftIcon || isSearchType) && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-medium-grey pointer-events-none">
            {LeftIcon ? (
              <LeftIcon className="w-4 h-4" />
            ) : (
              <Search className="w-4 h-4" />
            )}
          </div>
        )}

        <input
          ref={ref}
          type={isPasswordType && showPassword ? 'text' : type}
          value={currentValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isFloatingLabel ? '' : placeholder}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
          minLength={minLength}
          className={inputClasses}
          {...props}
        />

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {clearable && hasValue && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="text-medium-grey hover:text-light-grey transition-colors p-0.5"
              aria-label="Clear input"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {isPasswordType && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-medium-grey hover:text-light-grey transition-colors p-0.5"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          )}

          {RightIcon && !clearable && !isPasswordType && (
            <RightIcon className="w-4 h-4 text-medium-grey" />
          )}
        </div>
      </motion.div>

      {(error || success) && (
        <motion.div
          className={cn(
            'mt-1 text-xs',
            error ? 'text-red-400' : 'text-accent-green'
          )}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {error || success}
        </motion.div>
      )}

      {maxLength && (
        <div className="mt-1 text-right text-xs text-medium-grey">
          {currentValue.toString().length}/{maxLength}
        </div>
      )}
    </div>
  )
})

Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  required = false,
  error,
  success,
  rows = 4,
  resize = true,
  maxLength,
  minLength,
  size = 'md',
  variant = 'default',
  className,
  containerClassName,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false)
  const [internalValue, setInternalValue] = useState(defaultValue || '')

  const currentValue = value !== undefined ? value : internalValue

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    if (value === undefined) {
      setInternalValue(newValue)
    }
    onChange?.(e)
  }

  const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true)
    onFocus?.(e)
  }

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false)
    onBlur?.(e)
  }

  const baseClasses = cn(
    'w-full bg-transparent border rounded-input transition-all duration-200 outline-none',
    'placeholder:text-medium-grey disabled:opacity-50 disabled:cursor-not-allowed',
    'text-white font-inter',
    { 'resize-none': !resize }
  )

  const variantClasses = {
    default: 'bg-surface border-border focus:border-accent-blue',
    filled: 'bg-surface-elevated border-border-strong focus:border-accent-blue',
    glass: 'bg-white/5 backdrop-blur-md border-white/10 focus:border-accent-blue focus:bg-white/10',
  }

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-sm',
    lg: 'px-5 py-4 text-base',
  }

  const textareaClasses = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    {
      'border-red-500': error,
      'border-accent-green': success && !error,
    },
    className
  )

  const getAnimationState = () => {
    if (error) return 'error'
    if (success && !error) return 'success'
    if (isFocused) return 'focus'
    return 'rest'
  }

  return (
    <div className={cn('relative w-full', containerClassName)}>
      {label && (
        <label className="block text-sm font-medium text-light-grey mb-2">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}

      <motion.div
        className="relative"
        variants={inputVariants}
        animate={getAnimationState()}
      >
        <textarea
          ref={ref}
          value={currentValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          rows={rows}
          maxLength={maxLength}
          minLength={minLength}
          className={textareaClasses}
          {...props}
        />
      </motion.div>

      {(error || success) && (
        <motion.div
          className={cn(
            'mt-1 text-xs',
            error ? 'text-red-400' : 'text-accent-green'
          )}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {error || success}
        </motion.div>
      )}

      {maxLength && (
        <div className="mt-1 text-right text-xs text-medium-grey">
          {currentValue.toString().length}/{maxLength}
        </div>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

export function SearchInput({
  placeholder = 'Search...',
  value,
  onChange,
  onSearch,
  loading = false,
  className,
  size = 'md',
}: SearchInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && value) {
      onSearch?.(value)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value)
  }

  return (
    <Input
      type="search"
      placeholder={placeholder}
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      leftIcon={Search}
      clearable
      size={size}
      className={className}
    />
  )
}

export default Input
