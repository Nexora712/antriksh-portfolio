'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Code2, 
  Cpu, 
  Wrench, 
  Gamepad2,
  Brain,
  Star,
  TrendingUp,
  Zap,
  Filter,
  CheckCircle,
  Trophy,
  Award
} from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  category: string;
  experience: string;
  projects: number;
  icon?: React.ReactNode;
  color: string;
}

interface SkillCategoryProps {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
  delay: number;
}

interface SkillBarProps {
  skill: Skill;
  delay: number;
  index: number;
}

interface FloatingSkillProps {
  skill: string;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

const FloatingSkill: React.FC<FloatingSkillProps> = ({ skill, x, y, delay, duration }) => (
  <motion.div
    className="absolute pointer-events-none select-none hidden lg:block"
    style={{ left: `${x}%`, top: `${y}%` }}
    initial={{ opacity: 0, scale: 0, rotate: -180 }}
    animate={{
      opacity: [0, 0.6, 0.8, 0.6, 0],
      scale: [0, 1, 1.1, 1, 0],
      rotate: [0, 180, 360],
      y: [0, -30, -60, -30, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      repeatDelay: 8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }}
  >
    <div className="px-3 py-1.5 bg-surface/80 border border-border rounded-lg backdrop-blur-sm">
      <span className="text-xs font-inter font-medium text-accent-blue">
        {skill}
      </span>
    </div>
  </motion.div>
);

const SkillBar: React.FC<SkillBarProps> = ({ skill, delay, index }) => {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setAnimatedLevel(skill.level);
      }, delay);
      return () => clearTimeout(timer);
    }
    // FIX: Add explicit return for when inView is false
    return undefined;
  }, [inView, skill.level, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? {
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.8,
          delay: delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      whileHover={{
        x: 8,
        transition: { type: 'spring', stiffness: 300 }
      }}
      className="group relative"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {skill.icon && (
            <div className={`p-2 rounded-lg ${skill.color}`}>
              {skill.icon}
            </div>
          )}
          <div>
            <h4 className="font-inter font-semibold text-white group-hover:text-accent-blue transition-colors">
              {skill.name}
            </h4>
            <div className="flex items-center gap-4 text-xs text-medium-grey">
              <span>{skill.experience} experience</span>
              <span>•</span>
              <span>{skill.projects} projects</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className="font-space-grotesk font-bold text-lg text-white">
            {skill.level}%
          </span>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={`${
                  i < Math.floor(skill.level / 20) 
                    ? 'text-accent-yellow fill-accent-yellow' 
                    : 'text-medium-grey'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-2 bg-surface rounded-full overflow-hidden">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${
            skill.level >= 90 ? 'from-accent-green to-accent-blue' :
            skill.level >= 70 ? 'from-accent-blue to-accent-purple' :
            'from-accent-yellow to-accent-blue'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${animatedLevel}%` }}
          transition={{
            duration: 1.5,
            delay: delay + 0.3,
            ease: [0.16, 1, 0.3, 1]
          }}
        />
        
        {/* Animated Glow */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-white/30 to-transparent"
          initial={{ width: 0, x: 0 }}
          animate={inView ? {
            width: `${animatedLevel}%`,
            x: [0, 20, 0],
          } : {}}
          transition={{
            width: { duration: 1.5, delay: delay + 0.3 },
            x: { duration: 2, delay: delay + 1.8, repeat: Infinity }
          }}
        />
      </div>
    </motion.div>
  );
};

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, icon, skills, color, delay }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, rotateX: -15 }}
      animate={inView ? {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
          duration: 1,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      className="group"
      style={{ perspective: '1000px' }}
    >
      <div className="relative p-8 bg-gradient-to-br from-surface/50 to-surface-elevated/30 
                    border border-border rounded-2xl backdrop-blur-sm
                    group-hover:border-border-strong group-hover:shadow-2xl
                    transition-all duration-500 transform-gpu">
        
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent rounded-2xl" />
        
        {/* Category Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={inView ? {
            scale: 1,
            opacity: 1,
            transition: { delay: delay + 0.2, duration: 0.6 }
          } : {}}
          className="relative flex items-center gap-4 mb-8"
        >
          <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
          <div>
            <h3 className="font-space-grotesk font-bold text-xl text-white group-hover:text-accent-blue transition-colors">
              {title}
            </h3>
            <p className="font-inter text-sm text-medium-grey">
              {skills.length} skills • {Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)}% avg proficiency
            </p>
          </div>
        </motion.div>

        {/* Skills List */}
        <div className="relative space-y-6">
          {skills.map((skill, index) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              delay={delay + 0.4 + (index * 0.1)}
              index={index}
            />
          ))}
        </div>

        {/* Category Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? {
            opacity: 1,
            y: 0,
            transition: { delay: delay + 1, duration: 0.6 }
          } : {}}
          className="relative mt-6 pt-6 border-t border-border/50 flex items-center justify-between"
        >
          <div className="flex items-center gap-2 text-sm text-medium-grey">
            <TrendingUp size={16} className="text-accent-green" />
            <span>Growth trajectory: Strong</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-medium-grey">
            <CheckCircle size={16} className="text-accent-blue" />
            <span>Production ready</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Skills: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const skillsData: Skill[] = [
    // Programming Languages
    { name: 'C++', level: 90, category: 'programming', experience: '3+ years', projects: 8, color: 'bg-accent-blue/10', icon: <Code2 size={16} className="text-accent-blue" /> },
    { name: 'Python', level: 85, category: 'programming', experience: '2+ years', projects: 6, color: 'bg-accent-green/10', icon: <Code2 size={16} className="text-accent-green" /> },
    { name: 'Java', level: 88, category: 'programming', experience: '2+ years', projects: 5, color: 'bg-accent-yellow/10', icon: <Code2 size={16} className="text-accent-yellow" /> },
    { name: 'C', level: 82, category: 'programming', experience: '2+ years', projects: 4, color: 'bg-accent-purple/10', icon: <Code2 size={16} className="text-accent-purple" /> },
    { name: 'Verilog', level: 75, category: 'programming', experience: '1+ year', projects: 3, color: 'bg-accent-blue/10', icon: <Cpu size={16} className="text-accent-blue" /> },

    // Development Tools
    { name: 'Git & GitHub', level: 85, category: 'tools', experience: '2+ years', projects: 10, color: 'bg-accent-green/10', icon: <Wrench size={16} className="text-accent-green" /> },
    { name: 'LibGDX', level: 80, category: 'tools', experience: '1+ year', projects: 2, color: 'bg-accent-purple/10', icon: <Gamepad2 size={16} className="text-accent-purple" /> },
    { name: 'JavaFX', level: 75, category: 'tools', experience: '1+ year', projects: 2, color: 'bg-accent-yellow/10', icon: <Wrench size={16} className="text-accent-yellow" /> },
    { name: 'Swing', level: 78, category: 'tools', experience: '1+ year', projects: 2, color: 'bg-accent-blue/10', icon: <Wrench size={16} className="text-accent-blue" /> },
    { name: 'Vivado', level: 70, category: 'tools', experience: '1+ year', projects: 2, color: 'bg-accent-green/10', icon: <Cpu size={16} className="text-accent-green" /> },

    // Game Development
    { name: 'Box2D Physics', level: 82, category: 'gamedev', experience: '1+ year', projects: 2, color: 'bg-accent-purple/10', icon: <Gamepad2 size={16} className="text-accent-purple" /> },
    { name: 'Unreal Engine', level: 68, category: 'gamedev', experience: '6+ months', projects: 1, color: 'bg-accent-blue/10', icon: <Gamepad2 size={16} className="text-accent-blue" /> },
    { name: 'Game Design', level: 75, category: 'gamedev', experience: '1+ year', projects: 3, color: 'bg-accent-yellow/10', icon: <Brain size={16} className="text-accent-yellow" /> },

    // Design & Planning
    { name: 'Figma', level: 72, category: 'design', experience: '1+ year', projects: 4, color: 'bg-accent-green/10', icon: <Wrench size={16} className="text-accent-green" /> },
    { name: 'Miro', level: 70, category: 'design', experience: '1+ year', projects: 3, color: 'bg-accent-purple/10', icon: <Brain size={16} className="text-accent-purple" /> },
    { name: 'System Design', level: 78, category: 'design', experience: '2+ years', projects: 6, color: 'bg-accent-blue/10', icon: <Brain size={16} className="text-accent-blue" /> }
  ];

  const categories = [
    { 
      id: 'programming', 
      title: 'Programming Languages', 
      icon: <Code2 size={24} className="text-accent-blue" />, 
      color: 'bg-accent-blue/10',
      skills: skillsData.filter(skill => skill.category === 'programming')
    },
    { 
      id: 'tools', 
      title: 'Development Tools', 
      icon: <Wrench size={24} className="text-accent-green" />, 
      color: 'bg-accent-green/10',
      skills: skillsData.filter(skill => skill.category === 'tools')
    },
    { 
      id: 'gamedev', 
      title: 'Game Development', 
      icon: <Gamepad2 size={24} className="text-accent-purple" />, 
      color: 'bg-accent-purple/10',
      skills: skillsData.filter(skill => skill.category === 'gamedev')
    },
    { 
      id: 'design', 
      title: 'Design & Planning', 
      icon: <Brain size={24} className="text-accent-yellow" />, 
      color: 'bg-accent-yellow/10',
      skills: skillsData.filter(skill => skill.category === 'design')
    }
  ];

  const filters = [
    { id: 'all', label: 'All Skills' },
    { id: 'programming', label: 'Programming' },
    { id: 'tools', label: 'Tools' },
    { id: 'gamedev', label: 'Game Dev' },
    { id: 'design', label: 'Design' }
  ];

  const floatingSkills = [
    { skill: 'Algorithm Design', x: 10, y: 15, delay: 2, duration: 12 },
    { skill: 'Data Structures', x: 85, y: 25, delay: 4, duration: 10 },
    { skill: 'OOP Principles', x: 15, y: 75, delay: 6, duration: 14 },
    { skill: 'Physics Systems', x: 80, y: 65, delay: 8, duration: 11 },
    { skill: 'Problem Solving', x: 50, y: 10, delay: 10, duration: 13 }
  ];

  const filteredCategories = activeFilter === 'all' 
    ? categories 
    : categories.filter(cat => cat.id === activeFilter);

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-br from-black via-dark-grey/20 to-black overflow-hidden">
      {/* Floating Skills */}
      <AnimatePresence>
        {inView && floatingSkills.map((item, index) => (
          <FloatingSkill key={index} {...item} />
        ))}
      </AnimatePresence>

      {/* Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-purple/5 rounded-full blur-[100px]" />
      </motion.div>

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          } : {}}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { 
              scale: 1,
              transition: { delay: 0.2, duration: 0.6, type: 'spring' }
            } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-purple/10 border border-accent-purple/20 
                     rounded-full mb-6"
          >
            <Zap size={16} className="text-accent-purple" />
            <span className="text-xs font-inter font-medium text-accent-purple tracking-wide uppercase">
              Technical Skills
            </span>
          </motion.div>

          <h2 className="font-space-grotesk font-bold text-clamp-heading text-white mb-6">
            Engineering{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-green to-accent-purple 
                           bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>

          <p className="font-inter text-clamp-body text-light-grey max-w-3xl mx-auto leading-relaxed mb-12">
            A comprehensive showcase of my technical expertise, from low-level programming 
            languages to advanced development frameworks and design tools.
          </p>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? {
              opacity: 1,
              y: 0,
              transition: { delay: 0.6, duration: 0.6 }
            } : {}}
            className="flex flex-wrap justify-center gap-3"
          >
            {filters.map((filter, index) => (
              <motion.button
                key={filter.id}
                initial={{ scale: 0 }}
                animate={inView ? {
                  scale: 1,
                  transition: { delay: 0.8 + (index * 0.1), duration: 0.4 }
                } : {}}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-inter font-medium text-sm border transition-all duration-300
                  ${activeFilter === filter.id
                    ? 'bg-accent-blue text-black border-accent-blue shadow-lg shadow-accent-blue/30'
                    : 'bg-surface/30 text-light-grey border-border hover:border-accent-blue hover:text-accent-blue'
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter size={14} className="inline mr-2" />
                {filter.label}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills Categories */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-2 gap-8"
          >
            {filteredCategories.map((category, index) => (
              <SkillCategory
                key={category.id}
                title={category.title}
                icon={category.icon}
                skills={category.skills}
                color={category.color}
                delay={index * 0.2}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? {
            opacity: 1,
            y: 0,
            transition: { delay: 1.5, duration: 0.8 }
          } : {}}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-blue to-accent-green bg-clip-text text-transparent mb-2">
                16+
              </div>
              <p className="font-inter text-sm text-medium-grey">Total Skills</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-green to-accent-purple bg-clip-text text-transparent mb-2">
                80%
              </div>
              <p className="font-inter text-sm text-medium-grey">Avg Proficiency</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-purple to-accent-yellow bg-clip-text text-transparent mb-2">
                5+
              </div>
              <p className="font-inter text-sm text-medium-grey">Languages</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-yellow to-accent-blue bg-clip-text text-transparent mb-2">
                10+
              </div>
              <p className="font-inter text-sm text-medium-grey">Frameworks</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
