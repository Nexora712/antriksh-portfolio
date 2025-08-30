import { 
  Code2, 
  Gamepad2, 
  Wrench, 
  Database, 
  Globe, 
  Cpu, 
  Palette, 
  Brain,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
  GraduationCap,
  Trophy,
  Users,
  ExternalLink,
  Play,
  Download
} from 'lucide-react'

// Personal Information Constants (Based on Antriksh's Resume)
export const PERSONAL_INFO = {
  name: 'Antriksh Mahato',
  title: 'Computer Engineering & Game Development',
  subtitle: 'B.Tech ECE Student at IIIT Delhi',
  email: 'antriksh23107@iiitd.ac.in',
  studentId: '2023107',
  dateOfBirth: 'September 23, 2005',
  location: 'New Delhi, India',
  address: 'Flat F2, Street No. 31, Sadhnagar, Palam Colony, New Delhi-110045',
  timezone: 'Asia/Kolkata',
  tagline: 'Building innovative games and systems with algorithmic precision',
  bio: 'Passionate Computer Engineering student specializing in game development, algorithms, and computer systems. Experienced in building physics-based games, system simulators, and management applications with a focus on technical excellence and user experience.',
  availability: 'available' as const,
  preferredContactMethod: 'email' as const,
  responseTime: 'Within 24 hours',
} as const

// Education Data
export const EDUCATION = [
  {
    id: 'iiit-delhi-btech',
    institution: 'Indraprastha Institute of Information Technology, Delhi',
    degree: 'B.Tech',
    field: 'Electronics and Communication Engineering (ECE)',
    startDate: '2023',
    endDate: 'Present',
    location: 'New Delhi, India',
    isCurrently: true,
    description: 'Pursuing Bachelor of Technology with focus on Computer Systems, Algorithms, and Game Development',
    coursework: [
      'Algorithm Design and Analysis',
      'Data Structure and Algorithms',
      'Object Oriented Programming',
      'Computer Organisation',
      'Linear Algebra',
      'Embedded Logic Design',
      'Digital Circuits'
    ]
  },
  {
    id: 'air-force-school-12th',
    institution: 'The Air Force School, New Delhi',
    degree: 'Central Board of Secondary Education',
    field: 'Class XII',
    startDate: '2022',
    endDate: '2023',
    location: 'New Delhi, India',
    percentage: 84.8,
    isCurrently: false
  },
  {
    id: 'air-force-school-10th',
    institution: 'The Air Force School, New Delhi',
    degree: 'Central Board of Secondary Education',
    field: 'Class X',
    startDate: '2020',
    endDate: '2021',
    location: 'New Delhi, India',
    percentage: 93.0,
    isCurrently: false
  }
] as const

// Skills Configuration
export const SKILL_CATEGORIES = {
  'programming-languages': {
    name: 'Programming Languages',
    icon: Code2,
    color: '#60A5FA',
    description: 'Core programming languages and syntax mastery'
  },
  'game-development': {
    name: 'Game Development',
    icon: Gamepad2,
    color: '#34D399',
    description: 'Game engines, physics, and interactive systems'
  },
  'tools-technologies': {
    name: 'Tools & Technologies',
    icon: Wrench,
    color: '#FBBF24',
    description: 'Development tools, IDEs, and productivity software'
  },
  'algorithms-data-structures': {
    name: 'Algorithms & Data Structures',
    icon: Brain,
    color: '#A78BFA',
    description: 'Algorithmic thinking and optimization techniques'
  },
  'computer-systems': {
    name: 'Computer Systems',
    icon: Cpu,
    color: '#F87171',
    description: 'Hardware, embedded systems, and low-level programming'
  },
  'design-ui-ux': {
    name: 'Design & UI/UX',
    icon: Palette,
    color: '#FB7185',
    description: 'User interface design and user experience'
  },
  'databases': {
    name: 'Databases',
    icon: Database,
    color: '#06B6D4',
    description: 'Database design and management systems'
  },
  'web-development': {
    name: 'Web Development',
    icon: Globe,
    color: '#10B981',
    description: 'Web technologies and frameworks'
  }
} as const

// Core Skills Data (Based on Antriksh's actual skills from resume)
export const CORE_SKILLS = [
  // Programming Languages
  {
    name: 'C++',
    category: 'programming-languages',
    proficiency: 'advanced',
    proficiencyScore: 85,
    yearsOfExperience: 3,
    color: '#00599C',
    description: 'Object-oriented programming, data structures, and competitive programming',
    featured: true,
    showOnResume: true
  },
  {
    name: 'C',
    category: 'programming-languages',
    proficiency: 'advanced',
    proficiencyScore: 80,
    yearsOfExperience: 3,
    color: '#A8B9CC',
    description: 'System programming, memory management, and low-level operations',
    featured: true,
    showOnResume: true
  },
  {
    name: 'Python',
    category: 'programming-languages',
    proficiency: 'advanced',
    proficiencyScore: 85,
    yearsOfExperience: 3,
    color: '#3776AB',
    description: 'Scripting, automation, data processing, and system simulation',
    featured: true,
    showOnResume: true
  },
  {
    name: 'Java',
    category: 'programming-languages',
    proficiency: 'intermediate',
    proficiencyScore: 75,
    yearsOfExperience: 2,
    color: '#ED8B00',
    description: 'Object-oriented programming, GUI applications, and enterprise development',
    featured: true,
    showOnResume: true
  },
  {
    name: 'Verilog',
    category: 'computer-systems',
    proficiency: 'intermediate',
    proficiencyScore: 65,
    yearsOfExperience: 1,
    color: '#FF6B6B',
    description: 'Hardware description language for digital circuit design',
    featured: false,
    showOnResume: true
  },
  
  // Game Development
  {
    name: 'LibGDX',
    category: 'game-development',
    proficiency: 'intermediate',
    proficiencyScore: 70,
    yearsOfExperience: 1,
    color: '#FF6B35',
    description: 'Cross-platform game development framework',
    featured: true,
    showOnResume: true
  },
  {
    name: 'Box2D',
    category: 'game-development',
    proficiency: 'intermediate',
    proficiencyScore: 65,
    yearsOfExperience: 1,
    color: '#4ECDC4',
    description: '2D physics engine for realistic game mechanics',
    featured: false,
    showOnResume: true
  },
  {
    name: 'Unreal Engine',
    category: 'game-development',
    proficiency: 'beginner',
    proficiencyScore: 45,
    yearsOfExperience: 0.5,
    color: '#313131',
    description: '3D game engine for high-quality game development',
    featured: false,
    showOnResume: true
  },
  
  // Tools & Technologies
  {
    name: 'Git & GitHub',
    category: 'tools-technologies',
    proficiency: 'advanced',
    proficiencyScore: 80,
    yearsOfExperience: 2.5,
    color: '#F05032',
    description: 'Version control, collaboration, and code management',
    featured: true,
    showOnResume: true
  },
  {
    name: 'Figma',
    category: 'design-ui-ux',
    proficiency: 'intermediate',
    proficiencyScore: 60,
    yearsOfExperience: 1,
    color: '#F24E1E',
    description: 'UI/UX design and prototyping',
    featured: false,
    showOnResume: true
  },
  {
    name: 'Miro',
    category: 'tools-technologies',
    proficiency: 'intermediate',
    proficiencyScore: 55,
    yearsOfExperience: 1,
    color: '#FFD02F',
    description: 'Collaborative whiteboard and brainstorming',
    featured: false,
    showOnResume: false
  },
  {
    name: 'Vivado',
    category: 'computer-systems',
    proficiency: 'beginner',
    proficiencyScore: 40,
    yearsOfExperience: 0.5,
    color: '#EE4B2B',
    description: 'FPGA development and hardware synthesis',
    featured: false,
    showOnResume: true
  },
  {
    name: 'Swing',
    category: 'tools-technologies',
    proficiency: 'intermediate',
    proficiencyScore: 65,
    yearsOfExperience: 1,
    color: '#ED8B00',
    description: 'Java GUI framework for desktop applications',
    featured: false,
    showOnResume: true
  },
  {
    name: 'JavaFX',
    category: 'tools-technologies',
    proficiency: 'beginner',
    proficiencyScore: 50,
    yearsOfExperience: 0.5,
    color: '#ED8B00',
    description: 'Modern Java framework for rich client applications',
    featured: false,
    showOnResume: true
  }
] as const

// Experience Data
export const EXPERIENCE = [
  {
    id: 'cyfuse-content-team',
    title: 'Content Team Member',
    organization: 'CyFuse - Tech Club of IIITD',
    organizationType: 'club' as const,
    startDate: '2023',
    endDate: 'Present',
    location: 'IIIT Delhi, India',
    isCurrentPosition: true,
    description: 'Contributing to technical content creation and knowledge sharing within the college tech community',
    responsibilities: [
      'Create technical content for club activities and events',
      'Collaborate with team members on tech initiatives',
      'Support educational content development',
      'Engage with college tech community'
    ]
  }
] as const

// Social Links
export const SOCIAL_LINKS = [
  {
    platform: 'github' as const,
    url: 'https://github.com/antriksh-mahato',
    username: 'antriksh-mahato',
    icon: Github,
    isActive: true
  },
  {
    platform: 'linkedin' as const,
    url: 'https://linkedin.com/in/antriksh-mahato',
    username: 'antriksh-mahato',
    icon: Linkedin,
    isActive: true
  },
  {
    platform: 'email' as const,
    url: 'mailto:antriksh23107@iiitd.ac.in',
    username: 'antriksh23107@iiitd.ac.in',
    icon: Mail,
    isActive: true
  }
] as const

// Navigation Configuration
export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '/', icon: null },
  { label: 'About', href: '#about', icon: null },
  { label: 'Skills', href: '#skills', icon: null },
  { label: 'Projects', href: '#projects', icon: null },
  { label: 'Experience', href: '#experience', icon: null },
  { label: 'Contact', href: '#contact', icon: null }
] as const

// Animation Configuration
export const ANIMATION_CONFIG = {
  // Duration constants (in seconds)
  durations: {
    instant: 0.1,
    fast: 0.2,
    medium: 0.4,
    slow: 0.6,
    slower: 0.8
  },
  
  // Easing curves
  easings: {
    luxury: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
    in: 'cubic-bezier(0.7, 0, 0.84, 0)',
    back: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    anticipate: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
  },
  
  // Stagger delays
  stagger: {
    children: 0.1,
    cards: 0.15,
    text: 0.05
  },
  
  // Scroll animation thresholds
  scroll: {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  }
} as const

// Theme Configuration
export const THEME_CONFIG = {
  colors: {
    primary: '#60A5FA',
    secondary: '#A78BFA', 
    accent: '#34D399',
    background: '#0C0C0C',
    foreground: '#FFFFFF',
    muted: '#B0B0B0'
  },
  
  fonts: {
    display: 'var(--font-space-grotesk)',
    body: 'var(--font-inter)',
    mono: 'SF Mono, Monaco, Inconsolata, Roboto Mono, monospace'
  },
  
  breakpoints: {
    mobile: 640,
    tablet: 768,
    desktop: 1024,
    largeDesktop: 1280
  }
} as const

// SEO Configuration
export const SEO_CONFIG = {
  title: 'Antriksh Mahato - Computer Engineering & Game Development',
  description: 'Passionate Computer Engineering student at IIIT Delhi specializing in game development, algorithms, and computer systems. Experienced in LibGDX, Box2D, Java, Python, and C++.',
  keywords: [
    'Antriksh Mahato',
    'Computer Engineering',
    'Game Development',
    'IIIT Delhi',
    'LibGDX',
    'Box2D',
    'Java Developer',
    'Python Developer',
    'C++ Developer',
    'Algorithm Expert',
    'Student Portfolio',
    'Software Developer',
    'Game Programmer',
    'Physics-based Games',
    'System Programming'
  ],
  author: 'Antriksh Mahato',
  siteUrl: 'https://antriksh-portfolio.vercel.app',
  ogImage: '/og-image.jpg'
} as const

// Contact Form Configuration
export const CONTACT_CONFIG = {
  subjects: [
    'General Inquiry',
    'Project Collaboration',
    'Internship Opportunity',
    'Freelance Work',
    'Technical Discussion',
    'Academic Partnership',
    'Other'
  ],
  
  projectTypes: [
    'Game Development',
    'Web Development',
    'Mobile App',
    'Desktop Application',
    'System Programming',
    'Academic Project',
    'Research Collaboration'
  ],
  
  budgetRanges: [
    'Under $500',
    '$500 - $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    'Above $10,000',
    'Equity/Partnership',
    'Academic/Non-profit'
  ]
} as const

// Project Link Types Configuration
export const PROJECT_LINK_TYPES = {
  'live-demo': { label: 'Live Demo', icon: ExternalLink, color: '#10B981' },
  'github': { label: 'GitHub', icon: Github, color: '#171515' },
  'download': { label: 'Download', icon: Download, color: '#3B82F6' },
  'play': { label: 'Play Game', icon: Play, color: '#EF4444' },
  'documentation': { label: 'Documentation', icon: ExternalLink, color: '#8B5CF6' }
} as const

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection failed. Please check your internet connection.',
  FORM_VALIDATION: 'Please fill in all required fields correctly.',
  EMAIL_INVALID: 'Please enter a valid email address.',
  GENERIC_ERROR: 'Something went wrong. Please try again later.',
  LOADING_ERROR: 'Failed to load content. Please refresh the page.'
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  FORM_SUBMITTED: 'Your message has been sent successfully! I\'ll get back to you soon.',
  EMAIL_SENT: 'Email sent successfully.',
  COPY_TO_CLIPBOARD: 'Copied to clipboard!'
} as const
