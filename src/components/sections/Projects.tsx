'use client';

import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ExternalLink, 
  Github, 
  Calendar, 
  Users, 
  Code, 
  Play, 
  Star,
  Filter,
  Eye,
  ChevronRight,
  Gamepad2,
  Database,
  Cpu,
  Clock,
  Award
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  status: 'completed' | 'in-progress' | 'archived';
  period: string;
  teamSize: number;
  features: string[];
  challenges: string[];
  outcomes: string[];
  github?: string;
  demo?: string;
  image?: string;
  color: string;
  gradient: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
  delay: number;
}

interface ProjectFiltersProps {
  categories: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, delay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const cardRef = useRef<HTMLDivElement>(null);

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10 border-success/20';
      case 'in-progress': return 'text-warning bg-warning/10 border-warning/20';
      case 'archived': return 'text-error bg-error/10 border-error/20';
      default: return 'text-info bg-info/10 border-info/20';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'completed': return <Award size={12} />;
      case 'in-progress': return <Clock size={12} />;
      default: return <Star size={12} />;
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: 0, 
        y: 100, 
        rotateX: -15,
        scale: 0.9
      }}
      animate={inView ? {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transition: {
          duration: 1,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      whileHover={{
        y: -12,
        rotateX: 5,
        rotateY: isHovered ? 5 : 0,
        scale: 1.02,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 30
        }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
      style={{ perspective: '1000px' }}
    >
      <div 
        ref={cardRef}
        className="relative h-full bg-gradient-to-br from-surface/60 to-surface-elevated/40 
                 border border-border rounded-2xl overflow-hidden backdrop-blur-sm
                 group-hover:border-border-strong group-hover:shadow-2xl group-hover:shadow-black/40
                 transition-all duration-500 transform-gpu"
      >
        {/* Background Gradient */}
        <motion.div 
          className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${project.gradient}`}
          animate={{
            background: isHovered 
              ? `linear-gradient(135deg, ${project.color}20, transparent)` 
              : 'transparent'
          }}
        />

        {/* Header Image/Icon Area */}
        <div className="relative h-48 bg-gradient-to-br from-black/40 to-black/60 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-accent-purple/10 to-accent-green/10"
            animate={{
              scale: isHovered ? 1.1 : 1,
              opacity: isHovered ? 1 : 0.7
            }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Project Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className={`p-6 rounded-2xl ${project.color} backdrop-blur-sm`}
              animate={{
                scale: isHovered ? 1.2 : 1,
                rotate: isHovered ? 12 : 0
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {project.category === 'game' && <Gamepad2 size={32} className="text-white" />}
              {project.category === 'system' && <Database size={32} className="text-white" />}
              {project.category === 'hardware' && <Cpu size={32} className="text-white" />}
              {project.category === 'web' && <Code size={32} className="text-white" />}
            </motion.div>
          </div>

          {/* Status Badge */}
          <div className="absolute top-4 right-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: delay + 0.5, type: 'spring' }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${getStatusColor(project.status)}`}
            >
              {getStatusIcon(project.status)}
              <span className="capitalize">{project.status.replace('-', ' ')}</span>
            </motion.div>
          </div>

          {/* Animated Particles */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: isHovered ? 1 : 0
            }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white/30 rounded-full"
                style={{
                  left: `${20 + (i * 15)}%`,
                  top: `${30 + (i * 8)}%`
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title & Meta */}
          <div className="mb-4">
            <motion.div
              className="flex items-start justify-between mb-2"
              animate={{
                x: isHovered ? 4 : 0
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <h3 className="font-space-grotesk font-bold text-xl text-white group-hover:text-accent-blue transition-colors">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-medium-grey">
                <Users size={12} />
                <span>{project.teamSize}</span>
              </div>
            </motion.div>
            
            <div className="flex items-center gap-3 text-xs text-medium-grey mb-3">
              <div className="flex items-center gap-1">
                <Calendar size={12} />
                <span>{project.period}</span>
              </div>
              <span>•</span>
              <span className="capitalize">{project.category}</span>
            </div>
          </div>

          {/* Description */}
          <motion.p
            className="font-inter text-sm text-light-grey leading-relaxed mb-4"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
          >
            {project.description}
          </motion.p>

          {/* Technologies */}
          <div className="mb-6">
            <h4 className="font-inter font-semibold text-xs text-white mb-2 uppercase tracking-wide">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, techIndex) => (
                <motion.span
                  key={tech}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? {
                    scale: 1,
                    opacity: 1,
                    transition: {
                      delay: delay + 0.6 + (techIndex * 0.1),
                      type: 'spring',
                      stiffness: 200
                    }
                  } : {}}
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: 'rgba(96, 165, 250, 0.2)'
                  }}
                  className="px-2.5 py-1 text-xs font-medium text-accent-blue bg-accent-blue/10 
                           border border-accent-blue/20 rounded-md cursor-default
                           hover:border-accent-blue/40 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="mb-6">
            <h4 className="font-inter font-semibold text-xs text-white mb-2 uppercase tracking-wide">
              Key Features
            </h4>
            <ul className="space-y-1">
              {project.features.slice(0, 3).map((feature, featureIndex) => (
                <motion.li
                  key={featureIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? {
                    opacity: 1,
                    x: 0,
                    transition: {
                      delay: delay + 0.8 + (featureIndex * 0.1)
                    }
                  } : {}}
                  className="flex items-start gap-2 text-xs text-light-grey"
                >
                  <ChevronRight size={12} className="text-accent-green mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {project.github && (
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 
                         border border-border hover:border-accent-blue text-white hover:text-accent-blue
                         rounded-lg text-xs font-medium transition-all duration-200 flex-1"
              >
                <Github size={14} />
                <span>View Code</span>
              </motion.button>
            )}
            
            {project.demo && (
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-accent-blue/10 hover:bg-accent-blue/20 
                         border border-accent-blue/20 hover:border-accent-blue text-accent-blue
                         rounded-lg text-xs font-medium transition-all duration-200 flex-1"
              >
                <Play size={14} />
                <span>Live Demo</span>
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-surface hover:bg-surface-elevated border border-border 
                       hover:border-accent-purple text-accent-purple rounded-lg transition-all duration-200"
            >
              <Eye size={14} />
            </motion.button>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? `inset 0 0 20px ${project.color}40, 0 0 40px ${project.color}20`
              : 'none'
          }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </motion.div>
  );
};

const ProjectFilters: React.FC<ProjectFiltersProps> = ({ categories, activeFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'All Projects', icon: <Filter size={14} /> },
    { id: 'game', label: 'Games', icon: <Gamepad2 size={14} /> },
    { id: 'system', label: 'Systems', icon: <Database size={14} /> },
    { id: 'hardware', label: 'Hardware', icon: <Cpu size={14} /> },
    { id: 'web', label: 'Web', icon: <Code size={14} /> }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {filters.map((filter, index) => (
        <motion.button
          key={filter.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            transition: {
              delay: 0.8 + (index * 0.1),
              type: 'spring',
              stiffness: 200
            }
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilterChange(filter.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-inter font-medium text-sm 
                    border transition-all duration-300 ${
            activeFilter === filter.id
              ? 'bg-accent-blue text-black border-accent-blue shadow-lg shadow-accent-blue/30'
              : 'bg-surface/30 text-light-grey border-border hover:border-accent-blue hover:text-accent-blue'
          }`}
        >
          {filter.icon}
          <span>{filter.label}</span>
        </motion.button>
      ))}
    </div>
  );
};

const Projects: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const projectsData: Project[] = [
    {
      id: 'time-rush',
      title: 'Time Rush Racing Game',
      description: 'A fast-paced racing game featuring time laps, dynamic obstacles, themed tracks, and adaptive AI opponents.',
      longDescription: 'Currently developing an immersive racing experience with advanced physics, multiple game modes, and intelligent AI systems.',
      technologies: ['Unreal Engine', 'C++', 'Blueprint', 'AI Systems', 'Physics'],
      category: 'game',
      status: 'in-progress',
      period: 'June 2025 - Present',
      teamSize: 4,
      features: [
        'Dynamic time-based gameplay mechanics',
        'Adaptive AI opponents with machine learning',
        'Multiple themed racing tracks',
        'Advanced physics simulation',
        'Real-time multiplayer support',
        'Customizable vehicle systems'
      ],
      challenges: [
        'Implementing realistic physics simulation',
        'Optimizing performance for multiple AI opponents',
        'Creating responsive multiplayer architecture'
      ],
      outcomes: [
        'Successfully implemented core racing mechanics',
        'Developed efficient AI behavior system',
        'Created modular track generation system'
      ],
      color: 'bg-accent-blue/20',
      gradient: 'from-accent-blue to-accent-purple'
    },
    {
      id: 'angry-birds',
      title: 'Angry Birds Game Clone',
      description: 'A 2D physics-based game using Box2D and LibGDX, featuring realistic slingshot mechanics and multiple engaging levels.',
      longDescription: 'Built a complete physics-based puzzle game with advanced collision detection, particle effects, and progressive difficulty levels.',
      technologies: ['LibGDX', 'Box2D', 'Java', 'Physics Engine', 'Game Design'],
      category: 'game',
      status: 'completed',
      period: 'Sep - Nov 2024',
      teamSize: 2,
      features: [
        'Realistic physics simulation with Box2D',
        'Trajectory prediction system',
        'Multiple bird types with unique abilities',
        'Progressive level design',
        'Particle effects and animations',
        'Score and achievement system'
      ],
      challenges: [
        'Implementing accurate physics simulation',
        'Balancing gameplay difficulty',
        'Optimizing collision detection performance'
      ],
      outcomes: [
        'Successfully recreated core Angry Birds mechanics',
        'Achieved smooth 60 FPS performance',
        'Implemented 15+ challenging levels'
      ],
      github: 'https://github.com/antriksh/angry-birds-clone',
      demo: 'https://angry-birds-demo.vercel.app',
      color: 'bg-accent-green/20',
      gradient: 'from-accent-green to-accent-yellow'
    },
    {
      id: 'inventory-system',
      title: 'Inventory Management System',
      description: 'A comprehensive inventory management solution with both command-line and GUI interfaces, built using Java and Swing.',
      longDescription: 'Developed a full-featured inventory management system with user authentication, order processing, and real-time inventory tracking.',
      technologies: ['Java', 'Swing', 'JavaFX', 'OOP', 'Database Design'],
      category: 'system',
      status: 'completed',
      period: 'Sep - Oct 2024',
      teamSize: 1,
      features: [
        'Dual interface: CLI and GUI modes',
        'User role management and authentication',
        'Real-time inventory tracking',
        'Order processing and validation',
        'Data persistence and backup',
        'Comprehensive reporting system'
      ],
      challenges: [
        'Designing scalable database architecture',
        'Implementing robust user authentication',
        'Creating responsive GUI components'
      ],
      outcomes: [
        'Built complete inventory management solution',
        'Achieved 99.9% data accuracy',
        'Implemented secure user management'
      ],
      github: 'https://github.com/antriksh/inventory-management',
      color: 'bg-accent-purple/20',
      gradient: 'from-accent-purple to-accent-blue'
    },
    {
      id: 'risc-v-simulator',
      title: 'RISC-V Assembler & Simulator',
      description: 'An end-to-end assembler and simulator for RISC-V ISA subset, providing complete instruction set emulation.',
      longDescription: 'Developed a comprehensive RISC-V processor simulator with assembly language support, debugging features, and performance analysis.',
      technologies: ['Python', 'Computer Architecture', 'ISA Design', 'Assembly Language'],
      category: 'hardware',
      status: 'completed',
      period: 'Feb - Dec 2024',
      teamSize: 4,
      features: [
        'Complete RISC-V ISA subset implementation',
        'Two-pass assembler with symbol resolution',
        'Pipeline simulation with hazard detection',
        'Memory hierarchy simulation',
        'Performance analysis and metrics',
        'Interactive debugging interface'
      ],
      challenges: [
        'Implementing complex pipeline mechanics',
        'Handling various instruction formats',
        'Creating efficient symbol table management'
      ],
      outcomes: [
        'Successfully simulated RISC-V processor behavior',
        'Achieved cycle-accurate simulation',
        'Implemented comprehensive test suite'
      ],
      github: 'https://github.com/antriksh/risc-v-simulator',
      color: 'bg-accent-yellow/20',
      gradient: 'from-accent-yellow to-accent-green'
    }
  ];

  const categories = [...new Set(projectsData.map(p => p.category))];
  const filteredProjects = activeFilter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section ref={ref} className="relative py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent-blue/5 rounded-full blur-[100px]" />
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
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? {
              scale: 1,
              transition: { delay: 0.2, duration: 0.6, type: 'spring' }
            } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-green/10 border border-accent-green/20 
                     rounded-full mb-6"
          >
            <Code size={16} className="text-accent-green" />
            <span className="text-xs font-inter font-medium text-accent-green tracking-wide uppercase">
              Featured Projects
            </span>
          </motion.div>

          <h2 className="font-space-grotesk font-bold text-clamp-heading text-white mb-6">
            Building{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-green to-accent-purple 
                           bg-clip-text text-transparent">
              Innovation
            </span>
          </h2>

          <p className="font-inter text-clamp-body text-light-grey max-w-3xl mx-auto leading-relaxed">
            A showcase of my engineering projects, from game development and system architecture 
            to hardware simulation and algorithm implementation. Each project represents a journey 
            of learning, problem-solving, and technical growth.
          </p>
        </motion.div>

        {/* Project Filters */}
        <ProjectFilters
          categories={categories}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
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
                {projectsData.length}
              </div>
              <p className="font-inter text-sm text-medium-grey">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-green to-accent-purple bg-clip-text text-transparent mb-2">
                {projectsData.reduce((acc, p) => acc + p.teamSize, 0)}
              </div>
              <p className="font-inter text-sm text-medium-grey">Team Members</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-purple to-accent-yellow bg-clip-text text-transparent mb-2">
                {[...new Set(projectsData.flatMap(p => p.technologies))].length}
              </div>
              <p className="font-inter text-sm text-medium-grey">Technologies Used</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-yellow to-accent-blue bg-clip-text text-transparent mb-2">
                2+
              </div>
              <p className="font-inter text-sm text-medium-grey">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
