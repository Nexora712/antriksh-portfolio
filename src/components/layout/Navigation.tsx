'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, User, Briefcase, Code2, Mail, ExternalLink, LucideIcon } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: 'Home', href: 'hero', icon: Home },
  { label: 'About', href: 'about', icon: User },
  { label: 'Projects', href: 'projects', icon: Briefcase },
  { label: 'Skills', href: 'skills', icon: Code2 },
  { label: 'Contact', href: 'contact', icon: Mail },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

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
    closeMenu();
  };

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      // Track active section
      const sections = ['hero', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  if (!mounted) return null;

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-black/80 backdrop-blur-md border-b border-white/10' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-clamp(24px, 6vw, 80px)">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Fixed Alignment */}
            <motion.button
              onClick={() => scrollToSection('hero')}
              className="flex items-center space-x-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              suppressHydrationWarning
            >
              <div className="w-12 h-12 bg-gradient-to-br from-accent-blue to-accent-purple rounded-xl flex items-center justify-center text-black font-bold text-xl shadow-lg">
                <img src="/images/profile/antx-profile.jpg" alt="A" />
              </div>
              <div className="hidden sm:flex flex-col justify-center">
                <h1 className="text-xl font-space-grotesk font-bold text-white group-hover:text-accent-blue transition-colors duration-300 leading-tight">
                  Antriksh
                </h1>
                <p className="text-xs text-light-grey group-hover:text-white transition-colors duration-300 leading-tight -mt-0.5">
                  Engineer
                </p>
              </div>
            </motion.button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.href;

                return (
                  <motion.button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`relative flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-white bg-white/10 border border-white/20'
                        : 'text-light-grey hover:text-white hover:bg-white/5'
                    }`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    suppressHydrationWarning
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>

                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      />
                    )}
                  </motion.button>
                );
              })}

              {/* CTA Button */}
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="ml-4 flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl text-black font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                suppressHydrationWarning
              >
                <span>Let's Connect</span>
                <ExternalLink size={16} />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              suppressHydrationWarning
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden"
              onClick={closeMenu}
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 h-full w-80 bg-black/95 backdrop-blur-md border-l border-white/10 z-50 md:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Mobile Header - Fixed Alignment */}
                <div className="flex items-center justify-between">
                  <motion.button
                    onClick={() => scrollToSection('hero')}
                    className="flex items-center space-x-3 group"
                    whileTap={{ scale: 0.95 }}
                    suppressHydrationWarning
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-accent-purple rounded-lg flex items-center justify-center text-black font-bold">
                      A
                    </div>
                    <div className="flex flex-col justify-center">
                      <h2 className="font-space-grotesk font-bold text-white leading-tight">Antriksh</h2>
                      <p className="text-xs text-light-grey leading-tight -mt-0.5">Computer Engineer</p>
                    </div>
                  </motion.button>
                  <button
                    onClick={closeMenu}
                    className="p-2 rounded-lg bg-white/10 text-white"
                    suppressHydrationWarning
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Navigation Items */}
                <div className="space-y-2">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.href;

                    return (
                      <motion.button
                        key={item.href}
                        onClick={() => scrollToSection(item.href)}
                        className={`w-full flex items-center space-x-4 p-4 rounded-xl text-left transition-all duration-300 ${
                          isActive
                            ? 'text-white bg-white/10 border border-white/20'
                            : 'text-light-grey hover:text-white hover:bg-white/5'
                        }`}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                        whileTap={{ scale: 0.98 }}
                        suppressHydrationWarning
                      >
                        <Icon size={20} />
                        <span className="text-lg font-medium">{item.label}</span>

                        {isActive && (
                          <motion.div
                            layoutId="activeMobileTab"
                            className="absolute inset-0 bg-white/10 rounded-xl border border-white/20"
                            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mobile CTA */}
                <motion.button
                  onClick={() => scrollToSection('contact')}
                  className="w-full flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl text-black font-semibold shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                  suppressHydrationWarning
                >
                  <span>Let's Connect</span>
                  <ExternalLink size={20} />
                </motion.button>

                {/* Mobile Footer */}
                <motion.div
                  className="pt-6 border-t border-white/10 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.3 }}
                >
                  <h3 className="font-space-grotesk font-bold text-white mb-2">Antriksh Mahato</h3>
                  <p className="text-sm text-light-grey">Computer Engineer & Game Developer</p>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
export type { NavItem };
