'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code,
  Users,
  Heart,
  Coffee,
  ExternalLink,
  ArrowUp,
  Briefcase,
  TrendingUp,
  Sparkles,
  Cpu,
  Zap,
  Star
} from 'lucide-react';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  const [mounted, setMounted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll functions
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const socialHoverVariants = {
    hover: {
      scale: 1.1,
      y: -2,
      transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const scrollTopVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const promotionVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.8 }
    }
  };

  // Data
  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      url: 'https://github.com/antrikshmahato',
      color: 'hover:text-white hover:bg-red/10'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: 'https://www.linkedin.com/in/antrikshmahato?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      color: 'hover:text-accent-blue hover:bg-accent-blue/10'
    },
    {
      name: 'Email',
      icon: <Mail className="w-5 h-5" />,
      url: 'mailto:antrikshmahato11@gmail.com',
      color: 'hover:text-accent-green hover:bg-accent-green/10'
    }
  ];

  const quickLinks = [
    { label: 'About', href: 'about' },
    { label: 'Skills', href: 'skills' },
    { label: 'Projects', href: 'projects' },
    { label: 'Contact', href: 'contact' }
  ];

  const stats = [
    {
      icon: <Code className="w-5 h-5" />,
      value: '12+',
      label: 'Projects'
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      value: '2+',
      label: 'Years'
    }
  ];

  if (!mounted) {
    return (
      <footer className={`bg-background border-t border-border ${className}`}>
        <div className="container mx-auto px-6 py-16">
          <div className="animate-pulse">
            <div className="h-32 bg-surface rounded-2xl"></div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <motion.footer
      ref={ref}
      className={`relative bg-background border-t border-border/50 backdrop-blur-xl ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-surface/40"></div>
      
      {/* Main Content */}
      <div className="relative container mx-auto px-6 lg:px-8">
        {/* Top Section */}
        <motion.div
          variants={itemVariants}
          className="pt-20 pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Brand & Description */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <motion.div
                  className="flex items-center space-x-3"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-3 bg-gradient-to-br from-accent/20 to-accent-blue/20 rounded-2xl backdrop-blur-sm border border-accent/20">
                    <Cpu className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white font-space-grotesk">
                      Antriksh Mahato
                    </h3>
                    <p className="text-light-grey text-sm font-medium">
                      Electrical Engineering & Game Development
                    </p>
                  </div>
                </motion.div>
                
                <p className="text-medium-grey leading-relaxed text-base max-w-md">
                  Crafting innovative digital experiences through clean code, creative problem-solving, and continuous learning. Let's build something amazing together.
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3 p-4 rounded-2xl bg-surface/50 border border-border/50"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-accent">{stat.icon}</div>
                    <div>
                      <div className="text-2xl font-bold text-white font-space-grotesk">
                        {stat.value}
                      </div>
                      <div className="text-xs text-medium-grey font-medium">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h4 className="text-white font-semibold text-lg mb-6 font-space-grotesk">
                  Navigation
                </h4>
                <nav className="space-y-4">
                  {quickLinks.map((link, index) => (
                    <motion.button
                      key={index}
                      onClick={() => scrollToSection(link.href)}
                      className="block text-medium-grey hover:text-white transition-colors duration-300 text-left group relative py-2"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="relative z-10">{link.label}</span>
                      <motion.div
                        className="absolute left-0 top-0 h-full w-1 bg-accent rounded-full opacity-0 group-hover:opacity-100"
                        layoutId={`nav-indicator-${index}`}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Connect Section */}
            <div className="lg:col-span-4 space-y-8">
              <div>
                <h4 className="text-white font-semibold text-lg mb-6 font-space-grotesk">
                  Let's Connect
                </h4>
                
                {/* Social Links */}
                <div className="flex items-center space-x-4 mb-8">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        p-4 rounded-2xl bg-surface/50 border border-border/50 
                        text-medium-grey transition-all duration-300 group
                        ${social.color}
                      `}
                      variants={socialHoverVariants}
                      whileHover="hover"
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.icon}
                      <span className="sr-only">{social.name}</span>
                    </motion.a>
                  ))}
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-medium-grey">
                    <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">New Delhi, India</span>
                  </div>
                  <div className="flex items-center space-x-3 text-medium-grey">
                    <Coffee className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm">Available for opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Developer Credit Section */}
        <motion.div
          variants={promotionVariants}
          className="border-t border-border/30 py-8"
        >
          <div className="flex flex-col items-center justify-center space-y-6">
            
            {/* Developer Promotion Card */}
            <motion.a
              href="https://achyut-portfolio-2025.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative p-6 rounded-2xl bg-gradient-to-r from-surface/60 to-surface-elevated/60 backdrop-blur-xl border border-accent/20 hover:border-accent/40 transition-all duration-500">
                
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-accent-blue/5 to-accent-green/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative flex items-center justify-center space-x-4">
                  
                  {/* Developer Avatar */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-accent via-accent-blue to-accent-green rounded-2xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <motion.div
                        className="absolute -top-1 -right-1 w-4 h-4 bg-accent-green rounded-full border-2 border-background flex items-center justify-center"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="text-center space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-medium-grey font-medium">
                        Website crafted by
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-accent-yellow fill-current" />
                        <Star className="w-3 h-3 text-accent-yellow fill-current" />
                        <Star className="w-3 h-3 text-accent-yellow fill-current" />
                        <Star className="w-3 h-3 text-accent-yellow fill-current" />
                        <Star className="w-3 h-3 text-accent-yellow fill-current" />
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <h5 className="text-white font-semibold text-lg font-space-grotesk group-hover:text-accent transition-colors duration-300">
                        Achyut Pandey
                      </h5>
                      <ExternalLink className="w-4 h-4 text-medium-grey group-hover:text-accent transition-colors duration-300" />
                    </div>
                    
                    <p className="text-xs text-medium-grey max-w-xs">
                      AI-Powered Web Developer • Premium Portfolio Websites from ₹499
                    </p>
                  </div>

                  {/* CTA Badge */}
                  <div className="flex-shrink-0">
                    <motion.div
                      className="px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full group-hover:bg-accent/20 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-xs font-semibold text-accent">
                        Need a Website?
                      </span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          className="border-t border-border/30 py-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-medium-grey text-sm">
              <span>© 2025 Antriksh Mahato</span>
              <span className="text-border">•</span>
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-400 fill-current" />
                <span>& lots of</span>
                <Coffee className="w-4 h-4 text-accent-yellow" />
              </span>
            </div>

            {/* Tech Stack Badge */}
            <motion.div
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-surface/50 border border-border/50 text-xs text-medium-grey"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="w-3 h-3 text-accent" />
              <span>Built with Next.js • TypeScript • Tailwind CSS</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className={`
          fixed bottom-8 right-8 p-4 bg-surface/90 backdrop-blur-xl 
          border border-border/50 rounded-2xl text-white shadow-2xl
          hover:bg-surface-elevated transition-all duration-300 z-50
          ${showScrollTop ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        variants={scrollTopVariants}
        initial="hidden"
        animate={showScrollTop ? "visible" : "hidden"}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp className="w-5 h-5" />
        <span className="sr-only">Scroll to top</span>
      </motion.button>
    </motion.footer>
  );
};

export default Footer;
