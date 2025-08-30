// Portfolio Data Layer - Complete content structure with TypeScript interfaces

// ===== TYPE DEFINITIONS =====
export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone?: string;
  location: string;
  bio: string;
  tagline: string;
  avatar?: string;
  resumeUrl?: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  username: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  startDate: string;
  endDate?: string;
  teamSize?: number;
  role: string;
  repository?: string;
  liveUrl?: string;
  images?: string[];
  highlights: string[];
  challenges: string[];
  learnings: string[];
  metrics?: ProjectMetrics;
}

export interface ProjectMetrics {
  linesOfCode?: number;
  performanceImprovement?: string;
  userImpact?: string;
  technicalComplexity?: string;
}

export type ProjectCategory = 
  | 'Game Development'
  | 'System Programming' 
  | 'Web Development'
  | 'Mobile Development'
  | 'Machine Learning'
  | 'Computer Graphics'
  | 'Embedded Systems';

export type ProjectStatus = 
  | 'completed'
  | 'in-progress'
  | 'paused'
  | 'planning';

export interface Skill {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description?: string;
  icon?: string;
  projects: string[]; // Project IDs where this skill was used
}

export type SkillCategory = 
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Tools & Technologies'
  | 'Concepts & Methodologies'
  | 'Design & Creative';

export type SkillLevel = 
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

export interface Experience {
  id: string;
  title: string;
  organization: string;
  type: 'work' | 'internship' | 'volunteer' | 'leadership';
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  gpa?: string;
  percentage?: string;
  coursework: string[];
  achievements: string[];
  projects?: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'academic' | 'professional' | 'personal' | 'competition';
  organization?: string;
  link?: string;
}

// ===== PERSONAL INFORMATION =====
export const personalInfo: PersonalInfo = {
  name: "Antriksh Mahato",
  title: "Computer Engineering & Game Development",
  subtitle: "B.Tech ECE Student at IIIT Delhi",
  email: "antriksh23107@iiitd.ac.in",
  location: "New Delhi, India",
  bio: "Passionate computer engineering student specializing in game development and system programming. I love creating immersive gaming experiences while building robust, scalable software solutions. My journey combines technical expertise with creative problem-solving to bring innovative ideas to life.",
  tagline: "Building the future through code, one algorithm at a time.",
  resumeUrl: "/resume.pdf",
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/antriksh-mahato",
      icon: "github",
      username: "antriksh-mahato"
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/antriksh-mahato",
      icon: "linkedin",
      username: "antriksh-mahato"
    },
    {
      platform: "Email",
      url: "mailto:antriksh23107@iiitd.ac.in",
      icon: "mail",
      username: "antriksh23107@iiitd.ac.in"
    }
  ]
};

// ===== PROJECTS DATA =====
export const projects: Project[] = [
  {
    id: "time-rush-racing",
    title: "Time Rush Racing Game",
    subtitle: "Fast-paced 3D Racing Experience",
    description: "Developing a high-performance racing game with time manipulation mechanics, dynamic environments, and adaptive AI opponents.",
    longDescription: "Time Rush is an innovative racing game that combines traditional racing mechanics with time manipulation features. Players race through themed tracks while collecting power-ups and navigating dynamic obstacles. The game features adaptive AI that learns from player behavior, creating increasingly challenging and personalized racing experiences.",
    technologies: ["Unreal Engine", "C++", "Blueprint", "AI/ML", "3D Graphics", "Physics Simulation"],
    category: "Game Development",
    status: "in-progress",
    featured: true,
    startDate: "2025-06",
    teamSize: 4,
    role: "Lead Developer & Game Designer",
    highlights: [
      "Implementing real-time physics simulation for realistic vehicle behavior",
      "Developing adaptive AI system that learns player patterns",
      "Creating dynamic track generation system",
      "Building multiplayer networking architecture"
    ],
    challenges: [
      "Optimizing performance for complex physics calculations",
      "Balancing realistic physics with engaging gameplay",
      "Implementing efficient networking for multiplayer races"
    ],
    learnings: [
      "Advanced Unreal Engine development techniques",
      "Real-time multiplayer game architecture",
      "AI behavior trees and machine learning integration"
    ]
  },
  {
    id: "angry-birds-clone",
    title: "Angry Birds Game Clone",
    subtitle: "2D Physics-Based Game",
    description: "Built a complete 2D physics-based game using LibGDX and Box2D, featuring realistic slingshot mechanics and multi-level progression.",
    longDescription: "A faithful recreation of the popular Angry Birds game, built from scratch using LibGDX framework and Box2D physics engine. The game features multiple levels, various bird types with unique abilities, destructible environments, and a comprehensive scoring system.",
    technologies: ["LibGDX", "Box2D", "Java", "Physics Simulation", "Game Design"],
    category: "Game Development",
    status: "completed",
    featured: true,
    startDate: "2024-09",
    endDate: "2024-11",
    teamSize: 2,
    role: "Co-Developer",
    repository: "https://github.com/antriksh-mahato/angry-birds-clone",
    highlights: [
      "Implemented realistic physics simulation using Box2D engine",
      "Created intuitive slingshot mechanics with trajectory prediction",
      "Designed multiple levels with increasing difficulty",
      "Built comprehensive game state management system"
    ],
    challenges: [
      "Fine-tuning physics parameters for realistic gameplay",
      "Optimizing collision detection for smooth performance",
      "Balancing level difficulty progression"
    ],
    learnings: [
      "Game physics programming with Box2D",
      "LibGDX framework architecture and best practices",
      "Game design principles and level balancing"
    ],
    metrics: {
      linesOfCode: 5000,
      technicalComplexity: "High - Complex physics simulation and game state management"
    }
  },
  {
    id: "inventory-management-system",
    title: "Inventory Management System",
    subtitle: "Enterprise-Grade Solution",
    description: "Developed a comprehensive inventory management system with both CLI and GUI interfaces, implementing OOP principles and user role management.",
    longDescription: "A full-featured inventory management system designed for small to medium businesses. The application provides both command-line and graphical interfaces, supporting multiple user roles, order processing, stock tracking, and comprehensive reporting features.",
    technologies: ["Java", "Swing", "Object-Oriented Programming", "Database Design", "GUI Development"],
    category: "System Programming",
    status: "completed",
    featured: true,
    startDate: "2024-09",
    endDate: "2024-10",
    teamSize: 1,
    role: "Full-Stack Developer",
    repository: "https://github.com/antriksh-mahato/inventory-management",
    highlights: [
      "Implemented dual interface system (CLI + GUI) for different user preferences",
      "Built comprehensive user role management with authentication",
      "Created efficient order processing and tracking system",
      "Designed scalable database schema for inventory data"
    ],
    challenges: [
      "Designing consistent data models across CLI and GUI interfaces",
      "Implementing secure user authentication without external libraries",
      "Creating intuitive GUI layouts for complex operations"
    ],
    learnings: [
      "Advanced Java Swing development techniques",
      "Object-oriented design patterns implementation",
      "Database design and optimization strategies"
    ],
    metrics: {
      linesOfCode: 3500,
      technicalComplexity: "Medium - Complex OOP architecture with dual interfaces"
    }
  },
  {
    id: "riscv-assembler-simulator",
    title: "RISC-V Assembler & Simulator",
    subtitle: "Complete ISA Implementation",
    description: "Built an end-to-end assembler and simulator for RISC-V instruction set architecture, supporting full instruction pipeline and debugging features.",
    longDescription: "A comprehensive RISC-V processor simulator that includes a two-pass assembler, instruction pipeline simulation, and debugging tools. The project implements a substantial subset of the RISC-V ISA with support for various instruction formats, memory management, and performance analysis.",
    technologies: ["Python", "Computer Architecture", "Assembly Language", "System Programming", "Algorithm Design"],
    category: "System Programming",
    status: "completed",
    featured: true,
    startDate: "2024-02",
    endDate: "2024-12",
    teamSize: 4,
    role: "Core Developer",
    repository: "https://github.com/antriksh-mahato/riscv-simulator",
    highlights: [
      "Implemented complete two-pass assembler with label resolution",
      "Built instruction pipeline with hazard detection and resolution",
      "Created comprehensive debugging interface with step-through execution",
      "Developed performance analysis tools for code optimization"
    ],
    challenges: [
      "Implementing complex instruction pipeline with proper hazard handling",
      "Designing efficient memory management for large programs",
      "Creating user-friendly debugging interface for assembly code"
    ],
    learnings: [
      "Computer architecture and processor design principles",
      "Assembly language programming and optimization",
      "System-level programming and debugging techniques"
    ],
    metrics: {
      linesOfCode: 8000,
      technicalComplexity: "Very High - Complete processor architecture implementation"
    }
  }
];

// ===== SKILLS DATA =====
export const skills: Skill[] = [
  // Programming Languages
  {
    name: "C++",
    category: "Programming Languages",
    level: "advanced",
    yearsOfExperience: 3,
    description: "System programming, game development, and performance-critical applications",
    projects: ["time-rush-racing", "angry-birds-clone"]
  },
  {
    name: "Python",
    category: "Programming Languages",
    level: "advanced",
    yearsOfExperience: 3,
    description: "System programming, automation, and algorithm implementation",
    projects: ["riscv-assembler-simulator"]
  },
  {
    name: "Java",
    category: "Programming Languages",
    level: "advanced",
    yearsOfExperience: 2,
    description: "Object-oriented programming and enterprise applications",
    projects: ["inventory-management-system", "angry-birds-clone"]
  },
  {
    name: "C",
    category: "Programming Languages",
    level: "intermediate",
    yearsOfExperience: 2,
    description: "Low-level programming and embedded systems",
    projects: []
  },
  {
    name: "Verilog",
    category: "Programming Languages",
    level: "beginner",
    yearsOfExperience: 1,
    description: "Hardware description and digital circuit design",
    projects: []
  },
  
  // Frameworks & Libraries
  {
    name: "Unreal Engine",
    category: "Frameworks & Libraries",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "3D game development and interactive applications",
    projects: ["time-rush-racing"]
  },
  {
    name: "LibGDX",
    category: "Frameworks & Libraries",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "Cross-platform game development framework",
    projects: ["angry-birds-clone"]
  },
  {
    name: "Box2D",
    category: "Frameworks & Libraries",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "2D physics simulation for games",
    projects: ["angry-birds-clone"]
  },
  {
    name: "Swing",
    category: "Frameworks & Libraries",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "Java GUI development",
    projects: ["inventory-management-system"]
  },
  {
    name: "JavaFX",
    category: "Frameworks & Libraries",
    level: "beginner",
    yearsOfExperience: 1,
    description: "Modern Java GUI applications",
    projects: []
  },
  
  // Tools & Technologies
  {
    name: "Git & GitHub",
    category: "Tools & Technologies",
    level: "advanced",
    yearsOfExperience: 3,
    description: "Version control and collaborative development",
    projects: []
  },
  {
    name: "Figma",
    category: "Tools & Technologies",
    level: "intermediate",
    yearsOfExperience: 2,
    description: "UI/UX design and prototyping",
    projects: []
  },
  {
    name: "Vivado",
    category: "Tools & Technologies",
    level: "beginner",
    yearsOfExperience: 1,
    description: "FPGA development and synthesis",
    projects: []
  },
  {
    name: "Miro",
    category: "Tools & Technologies",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "Collaborative design and brainstorming",
    projects: []
  },
  
  // Concepts & Methodologies
  {
    name: "Data Structures & Algorithms",
    category: "Concepts & Methodologies",
    level: "advanced",
    yearsOfExperience: 3,
    description: "Algorithm design, optimization, and complexity analysis",
    projects: ["riscv-assembler-simulator"]
  },
  {
    name: "Object-Oriented Programming",
    category: "Concepts & Methodologies",
    level: "advanced",
    yearsOfExperience: 3,
    description: "Design patterns, SOLID principles, and clean code architecture",
    projects: ["inventory-management-system"]
  },
  {
    name: "Computer Organization",
    category: "Concepts & Methodologies",
    level: "advanced",
    yearsOfExperience: 2,
    description: "Processor architecture, memory systems, and performance optimization",
    projects: ["riscv-assembler-simulator"]
  },
  {
    name: "Algorithm Optimization",
    category: "Concepts & Methodologies",
    level: "intermediate",
    yearsOfExperience: 2,
    description: "Performance analysis and optimization techniques",
    projects: []
  },
  {
    name: "Game Design",
    category: "Concepts & Methodologies",
    level: "intermediate",
    yearsOfExperience: 1,
    description: "Gameplay mechanics, level design, and user experience",
    projects: ["time-rush-racing", "angry-birds-clone"]
  }
];

// ===== EDUCATION DATA =====
export const education: Education[] = [
  {
    id: "iiitd-btech",
    degree: "B.Tech",
    field: "Electronics and Communication Engineering",
    institution: "Indraprastha Institute of Information Technology, Delhi",
    startDate: "2023",
    current: true,
    coursework: [
      "Algorithm Design and Analysis",
      "Data Structures and Algorithms", 
      "Object Oriented Programming",
      "Introduction to Programming",
      "Computer Organisation",
      "Linear Algebra",
      "Embedded Logic Design",
      "Digital Circuits"
    ],
    achievements: [
      "Active member of CyFuse - Tech Club of IIITD",
      "Consistent academic performance with focus on practical applications"
    ],
    projects: ["time-rush-racing", "angry-birds-clone", "inventory-management-system", "riscv-assembler-simulator"]
  },
  {
    id: "afs-12th",
    degree: "Class XII",
    field: "Science Stream",
    institution: "The Air Force School, New Delhi",
    startDate: "2022",
    endDate: "2023",
    current: false,
    percentage: "84.8%",
    coursework: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English"],
    achievements: [
      "Strong foundation in STEM subjects",
      "Developed early interest in computer programming"
    ]
  },
  {
    id: "afs-10th",
    degree: "Class X", 
    field: "Secondary Education",
    institution: "The Air Force School, New Delhi",
    startDate: "2020",
    endDate: "2021", 
    current: false,
    percentage: "93.0%",
    coursework: ["Mathematics", "Science", "Social Studies", "English", "Hindi"],
    achievements: [
      "Excellent academic performance across all subjects",
      "Foundation for technical education pathway"
    ]
  }
];

// ===== EXPERIENCE DATA =====
export const experience: Experience[] = [
  {
    id: "cyfuse-content-team",
    title: "Content Team Member",
    organization: "CyFuse - Tech Club of IIITD",
    type: "leadership",
    startDate: "2023",
    current: true,
    description: "Contributing to content creation and technical communication for one of IIIT Delhi's premier technology clubs.",
    responsibilities: [
      "Create engaging technical content for club events and workshops",
      "Assist in organizing coding competitions and hackathons",
      "Mentor junior members in programming and project development",
      "Collaborate on club's digital presence and outreach initiatives"
    ],
    achievements: [
      "Successfully organized multiple technical workshops",
      "Contributed to increased club engagement and membership",
      "Helped establish mentorship programs for new members"
    ],
    skills: ["Leadership", "Technical Writing", "Event Management", "Mentoring", "Community Building"]
  }
];

// ===== ACHIEVEMENTS DATA =====
export const achievements: Achievement[] = [
  {
    id: "academic-consistency",
    title: "Consistent Academic Excellence",
    description: "Maintained strong academic performance throughout high school and continuing in university",
    date: "2023",
    category: "academic",
    organization: "Academic Institutions"
  },
  {
    id: "tech-club-leadership", 
    title: "Tech Club Leadership",
    description: "Active leadership role in CyFuse, contributing to technical community building",
    date: "2023",
    category: "professional",
    organization: "CyFuse - IIITD"
  },
  {
    id: "project-portfolio",
    title: "Diverse Project Portfolio",
    description: "Successfully completed multiple complex projects spanning game development to system programming",
    date: "2024",
    category: "professional"
  }
];

// ===== INTERESTS & HOBBIES =====
export const interests = [
  {
    category: "Technical",
    items: [
      "Algorithms and Data Structures",
      "Game Development",
      "System Programming", 
      "Computer Architecture",
      "Artificial Intelligence",
      "Machine Learning"
    ]
  },
  {
    category: "Creative",
    items: [
      "Game Design",
      "UI/UX Design",
      "Digital Art",
      "Creative Writing",
      "Music Production"
    ]
  },
  {
    category: "Sports & Recreation", 
    items: [
      "Chess",
      "Cricket",
      "Table Tennis",
      "Badminton",
      "Hiking",
      "Photography"
    ]
  },
  {
    category: "Learning",
    items: [
      "Technology Trends",
      "Open Source Contribution",
      "Competitive Programming",
      "Technical Blogging",
      "Workshop Participation"
    ]
  }
];

// ===== NAVIGATION DATA =====
export const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" }
];

// ===== EXPORT ALL DATA =====
export const portfolioData = {
  personalInfo,
  projects,
  skills,
  education,
  experience,
  achievements,
  interests,
  navigation
};

export default portfolioData;
