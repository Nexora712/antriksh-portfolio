'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

// Particle types based on your tech background
type ParticleType = 'dot' | 'code' | 'geometric' | 'circuit' | 'binary';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  type: ParticleType;
  color: string;
  rotation: number;
  rotationSpeed: number;
  pulsePhase: number;
  connectionDistance: number;
}

export interface ParticleSystemProps {
  className?: string;
  particleCount?: number;
  particleTypes?: ParticleType[];
  colors?: string[];
  speed?: number;
  connectionLines?: boolean;
  mouseInteraction?: boolean;
  density?: 'low' | 'medium' | 'high';
  theme?: 'default' | 'code' | 'circuit' | 'minimal';
  disabled?: boolean;
}

// Premium color schemes from design system
const colorSchemes = {
  default: ['#B0B0B0', '#60A5FA', '#34D399', '#FBBF24', '#A78BFA'],
  code: ['#60A5FA', '#34D399', '#FBBF24', '#EF4444'],
  circuit: ['#60A5FA', '#34D399', '#B0B0B0'],
  minimal: ['#B0B0B0', '#FFFFFF'],
};

// Particle density configurations
const densityConfigs = {
  low: { base: 30, multiplier: 0.8 },
  medium: { base: 50, multiplier: 1.0 },
  high: { base: 80, multiplier: 1.2 },
};

export default function ParticleSystem({
  className = '',
  particleCount,
  particleTypes = ['dot', 'geometric', 'circuit'],
  colors,
  speed = 1,
  connectionLines = true,
  mouseInteraction = true,
  density = 'medium',
  theme = 'default',
  disabled = false,
}: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Handle client-side mounting
  useEffect(() => {
    setIsClient(true);
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Get particle colors based on theme
  const getParticleColors = useCallback((): string[] => {
    if (colors) return colors;
    return colorSchemes[theme] || colorSchemes.default;
  }, [colors, theme]);

  // Create particle with safe type assignments
  const createParticle = useCallback((canvas: HTMLCanvasElement, id: number): Particle => {
    const particleColors = getParticleColors();
    
    // Safe assignments with fallbacks
    const typeIndex = Math.floor(Math.random() * particleTypes.length);
    const safeType: ParticleType = particleTypes[typeIndex] ?? 'dot';
    
    const colorIndex = Math.floor(Math.random() * particleColors.length);
    const safeColor: string = particleColors[colorIndex] ?? '#B0B0B0';
    
    return {
      id,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed * 0.5,
      vy: (Math.random() - 0.5) * speed * 0.5,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.6 + 0.2,
      type: safeType,
      color: safeColor,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      pulsePhase: Math.random() * Math.PI * 2,
      connectionDistance: Math.random() * 100 + 80,
    };
  }, [particleTypes, getParticleColors, speed]);

  // Initialize particles
  const initParticles = useCallback((canvas: HTMLCanvasElement) => {
    const config = densityConfigs[density];
    const count = particleCount || Math.floor((canvas.width * canvas.height) / 10000 * config.multiplier);
    const maxParticles = Math.min(count, config.base * 2); // Performance cap
    
    particlesRef.current = Array.from({ length: maxParticles }, (_, i) => 
      createParticle(canvas, i)
    );
  }, [createParticle, particleCount, density]);

  // Draw particle shapes
  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save();
    ctx.globalAlpha = particle.opacity;
    ctx.fillStyle = particle.color;
    ctx.strokeStyle = particle.color;
    
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);

    switch (particle.type) {
      case 'dot':
        ctx.beginPath();
        ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'geometric':
        const size = particle.size;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size, size);
        ctx.lineTo(-size, size);
        ctx.closePath();
        ctx.fill();
        break;

      case 'circuit':
        const s = particle.size;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-s, -s);
        ctx.lineTo(s, -s);
        ctx.lineTo(s, s);
        ctx.lineTo(-s, s);
        ctx.closePath();
        ctx.stroke();
        
        // Add circuit node
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.3, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'code':
        ctx.font = `${particle.size * 2}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const codeChars = ['0', '1', '{', '}', '<', '>', '/', '\\'];
        const char = codeChars[Math.floor(particle.pulsePhase) % codeChars.length];
        const safeChar = char ?? '0'; // Safe fallback
        ctx.fillText(safeChar, 0, 0);
        break;

      case 'binary':
        ctx.font = `${particle.size * 1.5}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(Math.random() > 0.5 ? '1' : '0', 0, 0);
        break;
    }
    
    ctx.restore();
  }, []);

  // Draw connection lines between nearby particles with safe access
  const drawConnections = useCallback((ctx: CanvasRenderingContext2D, particles: Particle[]) => {
    if (!connectionLines) return;

    ctx.strokeStyle = 'rgba(176, 176, 176, 0.1)';
    ctx.lineWidth = 1;

    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      if (!p1) continue; // Safe check
      
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        if (!p2) continue; // Safe check
        
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < Math.min(p1.connectionDistance, p2.connectionDistance)) {
          const opacity = (1 - distance / 120) * 0.2;
          ctx.globalAlpha = opacity;
          
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
    
    ctx.globalAlpha = 1;
  }, [connectionLines]);

  // Update particle positions and properties
  const updateParticles = useCallback((canvas: HTMLCanvasElement, particles: Particle[]) => {
    particles.forEach((particle) => {
      // Update position
      particle.x += particle.vx * speed;
      particle.y += particle.vy * speed;

      // Update rotation and pulse
      particle.rotation += particle.rotationSpeed;
      particle.pulsePhase += 0.02;

      // Pulse opacity
      particle.opacity = 0.3 + Math.sin(particle.pulsePhase) * 0.3;

      // Mouse interaction
      if (mouseInteraction) {
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100 * 0.01;
          particle.vx -= dx * force * 0.1;
          particle.vy -= dy * force * 0.1;
        }
      }

      // Boundary conditions with smooth wrapping
      const buffer = particle.size * 2;
      
      if (particle.x < -buffer) {
        particle.x = canvas.width + buffer;
      } else if (particle.x > canvas.width + buffer) {
        particle.x = -buffer;
      }
      
      if (particle.y < -buffer) {
        particle.y = canvas.height + buffer;
      } else if (particle.y > canvas.height + buffer) {
        particle.y = -buffer;
      }

      // Damping to prevent runaway particles
      particle.vx *= 0.99;
      particle.vy *= 0.99;
    });
  }, [speed, mouseInteraction]);

  // Animation loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas with fade effect for trails
    ctx.fillStyle = 'rgba(12, 12, 12, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;
    
    // Update and draw particles
    updateParticles(canvas, particles);
    drawConnections(ctx, particles);
    
    particles.forEach(particle => drawParticle(ctx, particle));

    animationRef.current = requestAnimationFrame(animate);
  }, [updateParticles, drawConnections, drawParticle]);

  // Handle canvas resize
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      // Set initial background
      ctx.fillStyle = 'rgb(12, 12, 12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    initParticles(canvas);
  }, [initParticles]);

  // Handle mouse movement
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!mouseInteraction) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, [mouseInteraction]);

  // Setup and cleanup
  useEffect(() => {
    if (!isClient || disabled || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    handleResize();
    
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas.parentElement!);

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    // Mouse events
    if (mouseInteraction) {
      document.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      resizeObserver.disconnect();
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isClient, disabled, prefersReducedMotion, animate, handleResize, handleMouseMove, mouseInteraction]);

  if (!isClient || disabled || prefersReducedMotion) {
    return null;
  }

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'transparent',
        }}
      />
    </div>
  );
}

// Pre-configured particle system variants
export function CodeParticles({ ...props }: Omit<ParticleSystemProps, 'theme' | 'particleTypes'>) {
  return (
    <ParticleSystem
      theme="code"
      particleTypes={['code', 'binary', 'geometric']}
      {...props}
    />
  );
}

export function CircuitParticles({ ...props }: Omit<ParticleSystemProps, 'theme' | 'particleTypes'>) {
  return (
    <ParticleSystem
      theme="circuit"
      particleTypes={['circuit', 'dot']}
      connectionLines
      {...props}
    />
  );
}

export function MinimalParticles({ ...props }: Omit<ParticleSystemProps, 'theme' | 'particleTypes'>) {
  return (
    <ParticleSystem
      theme="minimal"
      particleTypes={['dot']}
      density="low"
      connectionLines={false}
      {...props}
    />
  );
}

// Hook for particle system control
export function useParticleSystem() {
  const [isActive, setIsActive] = useState(true);
  const [density, setDensity] = useState<'low' | 'medium' | 'high'>('medium');
  
  const toggle = useCallback(() => setIsActive(prev => !prev), []);
  const changeDensity = useCallback((newDensity: 'low' | 'medium' | 'high') => {
    setDensity(newDensity);
  }, []);

  return { isActive, density, toggle, changeDensity };
}
