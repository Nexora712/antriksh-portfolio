'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  MapPin, 
  Award,
  BookOpen,
  Target,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Star
} from 'lucide-react';

interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  type: 'education' | 'leadership';
  status: 'current' | 'completed';
  score?: string;
  color: string;
}

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
  delay: number;
}

interface FloatingElementProps {
  icon: React.ReactNode;
  delay: number;
  x: string;
  y: string;
}

const FloatingElement: React.FC<FloatingElementProps> = ({ icon, delay, x, y }) => (
  <motion.div
    className="absolute text-accent-blue/20 hidden lg:block pointer-events-none"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{
      opacity: [0, 0.6, 0.8, 0.6, 0],
      scale: [0, 1, 1.1, 1, 0],
      rotate: [0, 180, 360],
      y: [0, -40, 0, -20, 0]
    }}
    transition={{
      duration: 12,
      delay,
      repeat: Infinity,
      repeatDelay: 5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }}
  >
    {icon}
  </motion.div>
);

const ExperienceCard: React.FC<ExperienceCardProps> = ({ item, index, delay }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const getTypeIcon = (type: ExperienceItem['type']) => {
    return type === 'education' ? <GraduationCap size={24} /> : <Users size={24} />;
  };

  const getStatusColor = (status: ExperienceItem['status']) => {
    return status === 'current' 
      ? 'text-accent-green bg-accent-green/10 border-accent-green/20' 
      : 'text-accent-blue bg-accent-blue/10 border-accent-blue/20';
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
        rotateX: 2,
        scale: 1.02,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 30
        }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative mb-8"
      style={{ perspective: '1000px' }}
    >
      {/* Card Background */}
      <div className="relative bg-gradient-to-br from-surface/60 to-surface-elevated/40 
                    border border-border rounded-2xl overflow-hidden backdrop-blur-sm
                    group-hover:border-border-strong group-hover:shadow-2xl group-hover:shadow-black/40
                    transition-all duration-500 transform-gpu">
        
        {/* Background Gradient */}
        <motion.div 
          className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${item.color}`}
          animate={{
            background: isHovered 
              ? `linear-gradient(135deg, rgba(96, 165, 250, 0.1), transparent)` 
              : 'transparent'
          }}
        />

        {/* Header */}
        <div className="relative p-6 pb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <motion.div
                className={`p-3 rounded-xl ${item.color} group-hover:scale-110 transition-transform duration-300`}
                animate={{
                  rotate: isHovered ? 12 : 0
                }}
              >
                {getTypeIcon(item.type)}
              </motion.div>
              
              <div>
                <h3 className="font-space-grotesk font-bold text-xl text-white group-hover:text-accent-blue transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin size={14} className="text-accent-blue" />
                  <p className="font-inter text-sm font-medium text-accent-blue">
                    {item.organization}
                  </p>
                </div>
                <p className="font-inter text-xs text-medium-grey mt-1">
                  {item.location}
                </p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex flex-col items-end gap-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: delay + 0.3, type: 'spring' }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${getStatusColor(item.status)}`}
              >
                <div className={`w-2 h-2 rounded-full ${item.status === 'current' ? 'bg-accent-green' : 'bg-accent-blue'}`} />
                <span className="capitalize">{item.status}</span>
              </motion.div>
              
              {item.score && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: delay + 0.5 }}
                  className="flex items-center gap-1 px-2 py-1 bg-accent-yellow/10 border border-accent-yellow/20 rounded-lg"
                >
                  <Star size={12} className="text-accent-yellow fill-accent-yellow" />
                  <span className="text-xs font-semibold text-accent-yellow">{item.score}</span>
                </motion.div>
              )}
            </div>
          </div>

          {/* Period */}
          <div className="flex items-center gap-2 text-xs text-medium-grey mb-4">
            <Calendar size={12} />
            <span>{item.period}</span>
          </div>

          {/* Description */}
          <motion.p
            className="font-inter text-sm text-light-grey leading-relaxed mb-6"
            animate={{
              opacity: isHovered ? 1 : 0.8
            }}
          >
            {item.description}
          </motion.p>

          {/* Achievements */}
          <div>
            <h4 className="font-inter font-semibold text-xs text-white mb-3 uppercase tracking-wide flex items-center gap-2">
              <Award size={12} className="text-accent-green" />
              Key Highlights
            </h4>
            <div className="space-y-2">
              {item.achievements.map((achievement, achievementIndex) => (
                <motion.div
                  key={achievementIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? {
                    opacity: 1,
                    x: 0,
                    transition: {
                      delay: delay + 0.6 + (achievementIndex * 0.1)
                    }
                  } : {}}
                  className="flex items-start gap-2"
                >
                  <ChevronRight size={12} className="text-accent-green mt-1 flex-shrink-0" />
                  <span className="text-xs text-light-grey">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? 'inset 0 0 20px rgba(96, 165, 250, 0.4), 0 0 40px rgba(96, 165, 250, 0.2)'
              : 'none'
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Animated Particles on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-accent-blue/60 rounded-full"
                  style={{
                    left: `${20 + (i * 10)}%`,
                    top: `${30 + (i * 5)}%`
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    y: [0, -30, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Experience: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const experienceData: ExperienceItem[] = [
    {
      id: 'iiit-delhi',
      title: 'B.Tech in Electronics & Communication Engineering',
      organization: 'IIIT Delhi',
      location: 'New Delhi, India',
      period: '2023 - Present',
      description: 'Pursuing Bachelor\'s degree with specialization in Computer Engineering, focusing on Algorithm Design, Data Structures, Computer Organization, and Digital Circuits. Actively engaged in cutting-edge research and practical applications.',
      achievements: [
        'Maintained strong academic performance with consistent growth',
        'Completed advanced coursework in Algorithm Design and Analysis',
        'Specialized in Computer Organization and Embedded Systems',
        'Engaged in practical projects spanning multiple programming languages',
        'Built foundation in Linear Algebra and Digital Circuit Design'
      ],
      type: 'education',
      status: 'current',
      score: '85%+',
      color: 'bg-accent-blue/20'
    },
    {
      id: 'cyfuse-leadership',
      title: 'Content Team Member',
      organization: 'CyFuse - Tech Club of IIITD',
      location: 'IIIT Delhi',
      period: '2023 - Present',
      description: 'Leading content creation and technical communication initiatives for the premier technology club. Responsible for developing educational materials, organizing workshops, and fostering community engagement among tech enthusiasts.',
      achievements: [
        'Created technical content for programming workshops and seminars',
        'Collaborated with diverse teams on technology-focused initiatives',
        'Contributed to community building and knowledge sharing activities',
        'Developed communication skills through content creation and presentations',
        'Mentored junior members in technical writing and documentation'
      ],
      type: 'leadership',
      status: 'current',
      color: 'bg-accent-green/20'
    },
    {
      id: 'air-force-school-xii',
      title: 'Higher Secondary Education (Class XII)',
      organization: 'The Air Force School',
      location: 'New Delhi, India',
      period: '2022 - 2023',
      description: 'Completed senior secondary education under Central Board of Secondary Education (CBSE) with strong performance in Science and Mathematics, laying the foundation for engineering studies.',
      achievements: [
        'Achieved 84.8% overall score in CBSE examinations',
        'Excelled in Mathematics, Physics, and Chemistry',
        'Developed strong analytical and problem-solving skills',
        'Participated in various academic and extracurricular activities',
        'Built foundation for advanced technical education'
      ],
      type: 'education',
      status: 'completed',
      score: '84.8%',
      color: 'bg-accent-purple/20'
    },
    {
      id: 'air-force-school-x',
      title: 'Secondary Education (Class X)',
      organization: 'The Air Force School',
      location: 'New Delhi, India',
      period: '2020 - 2021',
      description: 'Completed secondary education with exceptional academic performance, demonstrating consistent excellence and establishing strong fundamentals in core subjects.',
      achievements: [
        'Achieved outstanding 93.0% score in CBSE board examinations',
        'Ranked among top performers in Mathematics and Science',
        'Developed disciplined study habits and time management skills',
        'Actively participated in school competitions and events',
        'Demonstrated leadership potential in group activities'
      ],
      type: 'education',
      status: 'completed',
      score: '93.0%',
      color: 'bg-accent-yellow/20'
    }
  ];

  const floatingElements = [
    { icon: <GraduationCap size={24} />, delay: 2, x: '15%', y: '20%' },
    { icon: <BookOpen size={20} />, delay: 4, x: '85%', y: '15%' },
    { icon: <Target size={22} />, delay: 6, x: '75%', y: '70%' },
    { icon: <TrendingUp size={18} />, delay: 8, x: '10%', y: '75%' }
  ];

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-br from-black via-dark-grey/10 to-black overflow-hidden">
      {/* Floating Elements */}
      <AnimatePresence>
        {inView && floatingElements.map((element, index) => (
          <FloatingElement key={index} {...element} />
        ))}
      </AnimatePresence>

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
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-green/10 border border-accent-green/20 
                     rounded-full mb-6"
          >
            <Sparkles size={16} className="text-accent-green" />
            <span className="text-xs font-inter font-medium text-accent-green tracking-wide uppercase">
              Academic Journey
            </span>
          </motion.div>

          <h2 className="font-space-grotesk font-bold text-clamp-heading text-white mb-6">
            Education &{' '}
            <span className="bg-gradient-to-r from-accent-blue via-accent-green to-accent-purple 
                           bg-clip-text text-transparent">
              Leadership
            </span>
          </h2>

          <p className="font-inter text-clamp-body text-light-grey max-w-3xl mx-auto leading-relaxed">
            My academic journey and leadership experiences that have shaped my technical expertise, 
            problem-solving abilities, and collaborative mindset in the field of ECE and Computer engineering.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto">
          {experienceData.map((item, index) => (
            <ExperienceCard
              key={item.id}
              item={item}
              index={index}
              delay={index * 0.2}
            />
          ))}
        </div>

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
                2+
              </div>
              <p className="font-inter text-sm text-medium-grey">Years in Engineering</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-green to-accent-purple bg-clip-text text-transparent mb-2">
                88%
              </div>
              <p className="font-inter text-sm text-medium-grey">Average Score</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-purple to-accent-yellow bg-clip-text text-transparent mb-2">
                1
              </div>
              <p className="font-inter text-sm text-medium-grey">Leadership Role</p>
            </div>
            <div className="text-center">
              <div className="font-space-grotesk font-black text-3xl bg-gradient-to-r from-accent-yellow to-accent-blue bg-clip-text text-transparent mb-2">
                10+
              </div>
              <p className="font-inter text-sm text-medium-grey">Core Subjects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
