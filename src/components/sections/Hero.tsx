'use client';

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, Code, Zap } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

interface FloatingElementProps {
  icon: React.ReactNode;
  delay: number;
  duration: number;
  x: string;
  y: string;
}

const FloatingElement: React.FC<FloatingElementProps> = ({ icon, delay, duration, x, y }) => (
  <motion.div
    className="absolute text-accent-blue/30 z-0 pointer-events-none"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0, rotate: -180 }}
    animate={{ 
      opacity: [0, 1, 0], 
      scale: [0.8, 1.2, 0.8], 
      rotate: [0, 360, 0],
      y: [-20, 20, -20]
    }}
    transition={{
      duration: duration,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut"
    }}
  >
    {icon}
  </motion.div>
);

const ParticleSystem: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const generateParticles = useCallback((): Particle[] => {
    if (typeof window === 'undefined') return [];
    
    const particleCount = window.innerWidth < 768 ? 15 : 30;
    const colors = ['#60A5FA', '#34D399', '#A78BFA', '#FBBF24'];
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const randomColorIndex = Math.floor(Math.random() * colors.length);
      const selectedColor = colors[randomColorIndex];
      
      particles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.1,
        color: selectedColor ?? '#60A5FA'
      });
    }
    
    return particles;
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const initialParticles = generateParticles();
    setParticles(initialParticles);
    
    const animateParticles = () => {
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx;
        let newY = particle.y + particle.vy;
        let newVx = particle.vx;
        let newVy = particle.vy;
        
        if (newX <= 0 || newX >= window.innerWidth) newVx *= -1;
        if (newY <= 0 || newY >= window.innerHeight) newVy *= -1;
        
        return {
          ...particle,
          x: Math.max(0, Math.min(window.innerWidth, newX)),
          y: Math.max(0, Math.min(window.innerHeight, newY)),
          vx: newVx,
          vy: newVy
        };
      }));
    };
    
    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, [mounted, generateParticles]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: particle.opacity,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [particle.opacity, particle.opacity * 0.5, particle.opacity]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const [mounted, setMounted] = useState(false);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  // Fix hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const y = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.95,
      filter: 'blur(10px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.5
      }
    }
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: -90,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const name = "ANTRIKSH MAHATO";
  const roles = [
    "Electrical and Communications Engineering Student",
    "Game Developer", 
    "Algorithm Enthusiast",
    "Problem Solver"
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole(prev => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const floatingElements = useMemo(() => [
    { icon: <Code size={32} />, delay: 1, duration: 4, x: '15%', y: '20%' },
    { icon: <Sparkles size={28} />, delay: 2, duration: 5, x: '85%', y: '15%' },
    { icon: <Zap size={30} />, delay: 3, duration: 4.5, x: '75%', y: '65%' },
    { icon: <Code size={26} />, delay: 4, duration: 6, x: '10%', y: '70%' }
  ], []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for navbar height
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Prevent hydration issues during SSR
  if (!mounted) {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="container mx-auto px-clamp(24px, 6vw, 80px) py-clamp(120px, 20vh, 200px)">
          <div className="text-center max-w-6xl mx-auto">
            <h1 className="h-display font-space-grotesk mb-8 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
              ANTRIKSH MAHATO
            </h1>
            <div className="h-subheading mb-8 text-accent-blue">
              Computer Engineering Student
            </div>
            <p className="body-text mb-12 max-w-3xl mx-auto">
              Passionate about creating innovative solutions through code, exploring the depths of
              algorithms, and building engaging interactive experiences that push the boundaries
              of technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <div className="px-8 py-4 bg-white text-black font-semibold rounded-xl font-inter text-sm shadow-[0_4px_20px_rgba(255,255,255,0.3)] transition-all duration-300 min-w-[180px]">
                View My Work
              </div>
              <div className="px-8 py-4 border border-border-strong text-white font-semibold rounded-xl font-inter text-sm transition-all duration-300 min-w-[180px]">
                Get In Touch
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={ref} 
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Particle System */}
      <ParticleSystem />
      
      {/* Floating Elements */}
      <AnimatePresence>
        {inView && floatingElements.map((element, index) => (
          <FloatingElement
            key={index}
            icon={element.icon}
            delay={element.delay}
            duration={element.duration}
            x={element.x}
            y={element.y}
          />
        ))}
      </AnimatePresence>
      
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 opacity-30">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue rounded-full blur-[120px]"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple rounded-full blur-[120px]"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ y, opacity, scale }}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="container mx-auto px-clamp(24px, 6vw, 80px) py-clamp(120px, 20vh, 200px) relative z-10"
      >
        <div className="text-center max-w-6xl mx-auto">
          {/* Name Animation */}
          <motion.h1 
            variants={titleVariants}
            className="h-display font-space-grotesk mb-8 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent"
          >
            {name.split('').map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="inline-block"
                style={{ transformOrigin: '50% 100%' }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            variants={itemVariants}
            className="h-subheading mb-8 text-accent-blue"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {roles[currentRole]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="body-text mb-12 max-w-3xl mx-auto"
          >
            Passionate about creating innovative solutions through code, exploring the depths of
            algorithms, and building engaging interactive experiences that push the boundaries
            of technology.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-white text-black font-semibold rounded-xl font-inter text-sm
                       shadow-[0_4px_20px_rgba(255,255,255,0.3)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.4)]
                       transition-all duration-300 min-w-[180px]"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              suppressHydrationWarning
            >
              View My Work
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border border-border-strong text-white font-semibold rounded-xl
                       font-inter text-sm hover:bg-white/10 transition-all duration-300 min-w-[180px]"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              suppressHydrationWarning
            >
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.button
            onClick={() => scrollToSection('about')}
            variants={itemVariants}
            className="flex flex-col items-center text-light-grey hover:text-white transition-colors duration-300 group"
            whileHover={{ y: -4 }}
          >
            <span className="text-sm mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Hero;
