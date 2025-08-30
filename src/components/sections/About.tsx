'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Code2, 
  Cpu, 
  Gamepad2, 
  Trophy, 
  BookOpen, 
  Users,
  MapPin,
  Calendar,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: React.ReactNode;
  delay: number;
  color: string;
}

interface StatsCardProps {
  number: string;
  label: string;
  delay: number;
}

interface TimelineItemProps {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'education' | 'project';
  delay: number;
}

const SkillCard: React.FC<SkillCardProps> = ({ title, skills, icon, delay, color }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={inView ? { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        transition: { type: 'spring', stiffness: 300 }
      }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-surface to-surface-elevated rounded-2xl 
                    opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 rounded-2xl" />
      
      <div className="relative p-8 border border-border rounded-2xl backdrop-blur-sm 
                    group-hover:border-border-strong transition-colors duration-300">
        <div className={`inline-flex p-3 rounded-xl mb-6 ${color}`}>
          {icon}
        </div>
        
        <h3 className="font-space-grotesk font-semibold text-xl text-white mb-4">
          {title}
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? {
                opacity: 1,
                scale: 1,
                transition: {
                  delay: delay + (index * 0.1),
                  duration: 0.4
                }
              } : {}}
              className="px-3 py-1.5 text-sm font-inter font-medium text-light-grey 
                       bg-black/40 border border-border rounded-lg
                       hover:border-accent-blue hover:text-accent-blue 
                       transition-colors duration-200 cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const StatsCard: React.FC<StatsCardProps> = ({ number, label, delay }) => {
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? {
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.6,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      className="text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: delay + 0.2, duration: 0.8, type: 'spring', stiffness: 200 }}
        className="font-space-grotesk font-black text-4xl lg:text-5xl bg-gradient-to-r 
                 from-accent-blue via-accent-green to-accent-purple bg-clip-text text-transparent mb-2"
      >
        {number}
      </motion.div>
      <p className="font-inter text-light-grey text-sm font-medium tracking-wide uppercase">
        {label}
      </p>
    </motion.div>
  );
};

const TimelineItem: React.FC<TimelineItemProps> = ({ 
  title, 
  organization, 
  period, 
  description, 
  type, 
  delay 
}) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -60 }}
      animate={inView ? {
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.16, 1, 0.3, 1]
        }
      } : {}}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-3 top-6 bottom-0 w-px bg-gradient-to-b from-accent-blue to-transparent" />
      
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={inView ? { 
          scale: 1, 
          rotate: 0,
          transition: { delay: delay + 0.3, duration: 0.6 }
        } : {}}
        className={`absolute left-0 top-6 w-6 h-6 rounded-full border-2 
                  ${type === 'education' 
                    ? 'bg-accent-blue border-accent-blue' 
                    : 'bg-accent-green border-accent-green'}`}
      />
      
      <div className="bg-surface/50 border border-border rounded-xl p-6 backdrop-blur-sm
                    hover:border-border-strong transition-colors duration-300">
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-space-grotesk font-semibold text-lg text-white">
            {title}
          </h4>
          <span className="text-xs font-inter font-medium text-medium-grey px-2 py-1 
                         bg-black/40 rounded-md whitespace-nowrap ml-4">
            {period}
          </span>
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <MapPin size={14} className="text-accent-blue" />
          <p className="font-inter text-sm font-medium text-accent-blue">
            {organization}
          </p>
        </div>
        
        <p className="font-inter text-sm text-light-grey leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const About: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const skills = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python", "Java", "Verilog"],
      icon: <Code2 size={24} className="text-accent-blue" />,
      color: "bg-accent-blue/10"
    },
    {
      title: "Development Tools",
      skills: ["LibGDX", "Swing", "JavaFX", "Unreal Engine", "Git & GitHub"],
      icon: <Cpu size={24} className="text-accent-green" />,
      color: "bg-accent-green/10"
    },
    {
      title: "Game Development",
      skills: ["Box2D", "Physics Systems", "Game Design", "Interactive Systems"],
      icon: <Gamepad2 size={24} className="text-accent-purple" />,
      color: "bg-accent-purple/10"
    },
    {
      title: "Design & Planning",
      skills: ["Figma", "Miro", "System Design", "Algorithm Design"],
      icon: <Sparkles size={24} className="text-accent-yellow" />,
      color: "bg-accent-yellow/10"
    }
  ];

  const stats = [
    { number: "10+", label: "Projects Completed" },
    { number: "4+", label: "Programming Languages" },
    { number: "2+", label: "Years Experience" },
    { number: "85%", label: "Academic Score" }
  ];

  const timeline = [
    {
      title: "B.Tech in Electronics & Communication Engineering",
      organization: "IIIT Delhi",
      period: "2023 - Present",
      description: "Currently pursuing Bachelor's degree with focus on Computer Organization, Algorithm Design, and Digital Circuits. Active member of CyFuse - Tech Club.",
      type: "education" as const
    },
    {
      title: "Time Rush Racing Game",
      organization: "Personal Project",
      period: "June 2025 - Present",
      description: "Developing a fast-paced racing game with time laps, dynamic obstacles, pickups, themed tracks, and adaptive AI opponents in a team of 4.",
      type: "project" as const
    },
    {
      title: "Angry Birds Game Clone",
      organization: "Academic Project",
      period: "Sep - Nov 2024",
      description: "Built a 2D physics-based game using Box2D and LibGDX, featuring realistic physics, slingshot mechanics, and multiple engaging levels.",
      type: "project" as const
    },
    {
      title: "RISC-V Assembler & Simulator",
      organization: "Team Project",
      period: "Feb - Dec 2024",
      description: "Developed an end-to-end assembler and simulator for RISC-V ISA subset using Python, working in a collaborative team environment.",
      type: "project" as const
    }
  ];

  return (
    <section ref={ref} className="relative py-32 bg-black overflow-hidden">
      {/* Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-green/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent-purple/5 rounded-full blur-[100px]" />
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
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-blue/10 border border-accent-blue/20 
                     rounded-full mb-6"
          >
            <Users size={16} className="text-accent-blue" />
            <span className="text-xs font-inter font-medium text-accent-blue tracking-wide uppercase">
              About Me
            </span>
          </motion.div>
          
          <h2 className="font-space-grotesk font-bold text-clamp-heading text-white mb-6">
            Engineering Solutions,{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-green to-accent-purple 
                           bg-clip-text text-transparent">
              Creating Impact
            </span>
          </h2>
          
          <p className="font-inter text-clamp-body text-light-grey max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Electrical and Communications Engineering student at IIIT Delhi, specializing in algorithm 
            optimization, game development, and interactive systems. With a strong foundation in 
            multiple programming languages and a love for problem-solving.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? {
            opacity: 1,
            y: 0,
            transition: { delay: 0.4, duration: 0.8 }
          } : {}}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
        >
          {stats.map((stat, index) => (
            <StatsCard
              key={stat.label}
              number={stat.number}
              label={stat.label}
              delay={0.6 + (index * 0.1)}
            />
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="mb-24">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? {
              opacity: 1,
              x: 0,
              transition: { delay: 0.8, duration: 0.6 }
            } : {}}
            className="font-space-grotesk font-semibold text-2xl text-white mb-12 flex items-center gap-3"
          >
            <Trophy size={24} className="text-accent-yellow" />
            Technical Expertise
          </motion.h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <SkillCard
                key={skill.title}
                title={skill.title}
                skills={skill.skills}
                icon={skill.icon}
                delay={1 + (index * 0.15)}
                color={skill.color}
              />
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education & Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? {
                opacity: 1,
                x: 0,
                transition: { delay: 1.6, duration: 0.6 }
              } : {}}
              className="font-space-grotesk font-semibold text-2xl text-white mb-8 flex items-center gap-3"
            >
              <BookOpen size={24} className="text-accent-green" />
              Journey & Projects
            </motion.h3>
            
            <div className="relative">
              {timeline.map((item, index) => (
                <TimelineItem
                  key={`${item.title}-${index}`}
                  title={item.title}
                  organization={item.organization}
                  period={item.period}
                  description={item.description}
                  type={item.type}
                  delay={1.8 + (index * 0.2)}
                />
              ))}
            </div>
          </div>

          {/* Personal Information */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? {
                opacity: 1,
                x: 0,
                transition: { delay: 2.4, duration: 0.6 }
              } : {}}
              className="font-space-grotesk font-semibold text-2xl text-white mb-8 flex items-center gap-3"
            >
              <Calendar size={24} className="text-accent-purple" />
              Beyond Code
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? {
                opacity: 1,
                y: 0,
                transition: { delay: 2.6, duration: 0.8 }
              } : {}}
              className="bg-surface/30 border border-border rounded-2xl p-8 backdrop-blur-sm"
            >
              <div className="space-y-6">
                <div>
                  <h4 className="font-space-grotesk font-semibold text-white mb-3">
                    Interests & Hobbies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Algorithms & Data Structures", "Chess", "Cricket"].map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1.5 text-sm font-inter text-light-grey bg-black/40 
                                 border border-border rounded-lg"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-space-grotesk font-semibold text-white mb-3">
                    Leadership & Community
                  </h4>
                  <div className="flex items-center gap-3 p-4 bg-black/20 rounded-xl border border-border">
                    <div className="w-2 h-2 bg-accent-blue rounded-full" />
                    <div>
                      <p className="font-inter text-white font-medium">Content Team Member</p>
                      <p className="font-inter text-sm text-light-grey">CyFuse - Tech Club of IIITD</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-space-grotesk font-semibold text-white mb-3">
                    Academic Excellence
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-inter text-light-grey">Class XII (2022-23)</span>
                      <span className="font-inter font-semibold text-accent-green">84.8%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-inter text-light-grey">Class X (2020-21)</span>
                      <span className="font-inter font-semibold text-accent-green">93.0%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
