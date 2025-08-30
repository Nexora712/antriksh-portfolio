'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Code2, Zap, Cpu, Database, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

// Loading Spinner Types
type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type SpinnerVariant = 'default' | 'dots' | 'pulse' | 'orbit' | 'tech' | 'minimal' | 'gradient';
type SpinnerColor = 'white' | 'blue' | 'green' | 'purple' | 'yellow';

interface LoadingSpinnerProps {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  color?: SpinnerColor;
  text?: string;
  fullScreen?: boolean;
  className?: string;
  delay?: number;
}

// Size configurations
const sizeConfig = {
  xs: { spinner: 'w-4 h-4', text: 'text-xs', container: 'gap-2' },
  sm: { spinner: 'w-6 h-6', text: 'text-sm', container: 'gap-3' },
  md: { spinner: 'w-8 h-8', text: 'text-base', container: 'gap-4' },
  lg: { spinner: 'w-12 h-12', text: 'text-lg', container: 'gap-5' },
  xl: { spinner: 'w-16 h-16', text: 'text-xl', container: 'gap-6' }
};

// Color configurations
const colorConfig = {
  white: 'text-white',
  blue: 'text-accent-blue',
  green: 'text-accent-green',
  purple: 'text-accent-purple',
  yellow: 'text-accent-yellow'
};

// Animation variants
const spinnerVariants = {
  rotate: {
    rotate: [0, 360],
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  },
  pulse: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

// Default Spinner Component
const DefaultSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => (
  <motion.div
    variants={spinnerVariants}
    animate="rotate"
    className={cn(sizeConfig[size].spinner, colorConfig[color])}
  >
    <Loader2 className="w-full h-full" />
  </motion.div>
);

// Dots Spinner Component
const DotsSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => {
  const dotSize = size === 'xs' ? 'w-1 h-1' : size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : size === 'lg' ? 'w-2.5 h-2.5' : 'w-3 h-3';

  return (
    <div className="flex space-x-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={cn(dotSize, 'rounded-full', colorConfig[color].replace('text-', 'bg-'))}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
};

// Pulse Spinner Component
const PulseSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => (
  <motion.div
    variants={spinnerVariants}
    animate="pulse"
    className={cn(
      sizeConfig[size].spinner,
      'rounded-full border-2 border-current opacity-75',
      colorConfig[color]
    )}
  />
);

// Orbit Spinner Component
const OrbitSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => {
  const orbitSize = size === 'xs' ? 'w-8 h-8' : size === 'sm' ? 'w-12 h-12' : size === 'md' ? 'w-16 h-16' : size === 'lg' ? 'w-20 h-20' : 'w-24 h-24';
  const dotSize = size === 'xs' ? 'w-1.5 h-1.5' : size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';

  return (
    <div className={cn('relative', orbitSize)}>
      <motion.div
        className={cn('absolute inset-0 rounded-full border border-current opacity-20', colorConfig[color])}
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <div className={cn(dotSize, 'absolute -top-1 left-1/2 -translate-x-1/2 rounded-full', colorConfig[color].replace('text-', 'bg-'))} />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-2"
      >
        <div className={cn(dotSize, 'absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full opacity-60', colorConfig[color].replace('text-', 'bg-'))} />
      </motion.div>
    </div>
  );
};

// Tech Spinner Component (with rotating tech icons)
const TechSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => {
  const icons = [Code2, Database, Cpu, Zap];
  const iconSize = size === 'xs' ? 12 : size === 'sm' ? 16 : size === 'md' ? 20 : size === 'lg' ? 24 : 28;

  return (
    <div className="relative">
      {icons.map((Icon, index) => (
        <motion.div
          key={index}
          className={cn('absolute', colorConfig[color])}
          style={{
            top: '50%',
            left: '50%',
            transformOrigin: '0 0'
          }}
          animate={{
            rotate: [0, 360],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.5,
            ease: 'linear'
          }}
        >
          <Icon 
            size={iconSize} 
            className={`-translate-x-1/2 -translate-y-1/2`}
            style={{ transform: `translate(-50%, -50%) rotate(${index * 90}deg)` }}
          />
        </motion.div>
      ))}
    </div>
  );
};

// Minimal Spinner Component
const MinimalSpinner = ({ size, color }: { size: SpinnerSize; color: SpinnerColor }) => (
  <motion.div
    className={cn(
      sizeConfig[size].spinner,
      'rounded-full border-2 border-transparent border-t-current',
      colorConfig[color]
    )}
    animate={{ rotate: 360 }}
    transition={{
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }}
  />
);

// Gradient Spinner Component
const GradientSpinner = ({ size }: { size: SpinnerSize }) => (
  <motion.div
    className={cn(
      sizeConfig[size].spinner,
      'rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-green',
      'animate-spin'
    )}
    style={{
      background: 'conic-gradient(from 0deg, #60A5FA, #A78BFA, #34D399, #60A5FA)',
      mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
      WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))'
    }}
  />
);

// Main Loading Spinner Component
const LoadingSpinner = ({
  size = 'md',
  variant = 'default',
  color = 'white',
  text,
  fullScreen = false,
  className,
  delay = 0
}: LoadingSpinnerProps) => {
  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return <DotsSpinner size={size} color={color} />;
      case 'pulse':
        return <PulseSpinner size={size} color={color} />;
      case 'orbit':
        return <OrbitSpinner size={size} color={color} />;
      case 'tech':
        return <TechSpinner size={size} color={color} />;
      case 'minimal':
        return <MinimalSpinner size={size} color={color} />;
      case 'gradient':
        return <GradientSpinner size={size} />;
      default:
        return <DefaultSpinner size={size} color={color} />;
    }
  };

  const spinnerContent = (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ 
        duration: 0.3, 
        delay,
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={cn(
        'flex flex-col items-center justify-center',
        sizeConfig[size].container,
        className
      )}
    >
      {renderSpinner()}
      
      {text && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: delay + 0.1 }}
          className={cn(
            sizeConfig[size].text,
            colorConfig[color],
            'font-inter font-medium tracking-wide'
          )}
        >
          {text}
        </motion.p>
      )}
    </motion.div>
  );

  if (fullScreen) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      >
        <div className="bg-surface-elevated rounded-2xl border border-white/10 p-8 shadow-2xl">
          {spinnerContent}
        </div>
      </motion.div>
    );
  }

  return spinnerContent;
};

// Page Loading Component
const PageLoader = ({ text = "Loading..." }: { text?: string }) => (
  <LoadingSpinner
    size="lg"
    variant="gradient"
    text={text}
    fullScreen
    className="text-center"
  />
);

// Button Loading Component
const ButtonLoader = ({ size = 'sm' }: { size?: SpinnerSize }) => (
  <LoadingSpinner
    size={size}
    variant="minimal"
    color="white"
    className="mr-2"
  />
);

// Card Loading Component
const CardLoader = () => (
  <div className="animate-pulse">
    <div className="bg-surface rounded-xl p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-surface-elevated rounded-lg" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-surface-elevated rounded w-3/4" />
          <div className="h-3 bg-surface-elevated rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-surface-elevated rounded" />
        <div className="h-3 bg-surface-elevated rounded w-5/6" />
        <div className="h-3 bg-surface-elevated rounded w-2/3" />
      </div>
    </div>
  </div>
);

// Text Loading Component
const TextLoader = ({ lines = 3 }: { lines?: number }) => (
  <div className="animate-pulse space-y-2">
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className={cn(
          'h-3 bg-surface-elevated rounded',
          i === lines - 1 ? 'w-2/3' : 'w-full'
        )}
      />
    ))}
  </div>
);

// Loading Overlay Component
const LoadingOverlay = ({ 
  show, 
  text = "Processing...",
  variant = "orbit" 
}: { 
  show: boolean;
  text?: string;
  variant?: SpinnerVariant;
}) => (
  <AnimatePresence>
    {show && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-inherit"
      >
        <LoadingSpinner
          size="lg"
          variant={variant}
          text={text}
          color="white"
        />
      </motion.div>
    )}
  </AnimatePresence>
);

// Default export and named exports
export default LoadingSpinner;

export {
  PageLoader,
  ButtonLoader,
  CardLoader,
  TextLoader,
  LoadingOverlay
};

export type {
  SpinnerSize,
  SpinnerVariant,
  SpinnerColor,
  LoadingSpinnerProps
};
