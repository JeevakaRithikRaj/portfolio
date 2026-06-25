import { SkillCategory, Education, Project, Certification, Achievement } from './types';

export const PERSONAL_INFO = {
  name: 'Jeevaka Rithik Raj R',
  title: 'Full-stack Developer',
  email: 'jeevakarithikraj321@gmail.com',
  phone: '+91 9677713669',
  location: 'Salem, India',
  githubUrl: 'https://github.com/JeevakaRithikRaj',
  linkedinUrl: 'https://www.linkedin.com/in/jeevaka-rithik-raj-0a8268382',
  avatarUrl: 'https://cdn.imageurlgenerator.com/uploads/717646dd-fb53-48ac-beb8-2d7742804ea9.jpeg',
};

export const TYPEWRITER_PHRASES = [
  'Designing scalable APIs and thoughtful UI...',
  'Crafting elegant, modular code structures...',
  'Building modern web experiences with React...',
  'Solving complex problems, one query at a time...',
];

export const EDUCATION_DATA: Education[] = [
  {
    period: '2024 — 2028',
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Dhirajlal Gandhi College of Technology',
  },
  {
    period: '2023 — 2024',
    degree: '12th Standard',
    institution: 'Jairam Public School, Salem 636008',
  },
  {
    period: '2021 — 2022',
    degree: '10th Standard',
    institution: 'Sri Seshaas International Public School',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'FRONTEND',
    skills: [
      { name: 'HTML5', percentage: 91 },
      { name: 'CSS3', percentage: 83 },
      { name: 'JavaScript', percentage: 92 },
      { name: 'React', percentage: 85 },
    ],
  },
  {
    title: 'BACKEND',
    skills: [
      { name: 'Node.js', percentage: 84 },
      { name: 'Express.js', percentage: 82 },
      { name: 'MongoDB', percentage: 80 },
      { name: 'MySQL', percentage: 72 },
    ],
  },
  {
    title: 'TOOLS & APIS',
    skills: [
      { name: 'Git', percentage: 90 },
      { name: 'GitHub', percentage: 88 },
      { name: 'CI/CD', percentage: 74 },
      { name: 'REST APIs', percentage: 94 },
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    title: 'Retail storefront with checkout experience',
    description: 'Responsive marketplace with product filtering, interactive cart flows, and secure Stripe payment portal simulation.',
    category: 'fullstack',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/JeevakaRithikRaj/retail-storefront',
    demoUrl: '#',
  },
  {
    title: 'Real-time weather dashboard',
    description: 'Live weather lookup with location search, detailed forecast charts, and dynamic weather condition animations.',
    category: 'web',
    techStack: ['JavaScript', 'OpenWeatherMap', 'CSS Animations'],
    githubUrl: 'https://github.com/JeevakaRithikRaj/weather-dashboard',
    demoUrl: '#',
  },
  {
    title: 'Modern responsive portfolio',
    description: 'Stylish personal portfolio with high-performance animations, mobile-first layouts, and smooth section transitions.',
    category: 'web',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Motion'],
    githubUrl: 'https://github.com/JeevakaRithikRaj/portfolio',
    demoUrl: '#',
  },
  {
    title: 'Employee attendance & reporting portal',
    description: 'Full-featured admin panel with automated check-in tracking, roles authorization, and CSV report exports.',
    category: 'fullstack',
    techStack: ['React', 'Node.js', 'Express', 'MySQL'],
    githubUrl: 'https://github.com/JeevakaRithikRaj/attendance-portal',
    demoUrl: '#',
  },
  {
    title: 'Realtime messaging app',
    description: 'Instant chat app with WebSocket synchronization, typing indicators, user badges, and message archives.',
    category: 'fullstack',
    techStack: ['Node.js', 'Express', 'Socket.io', 'MongoDB'],
    githubUrl: 'https://github.com/JeevakaRithikRaj/chat-app',
    demoUrl: '#',
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    title: 'Web Development',
    description: 'Responsive web architecture, modern frontend principles, and user-first interactive component design.',
  },
  {
    title: 'JavaScript Development',
    description: 'Advanced client-side scripting, asynchronous control-flow workflows, ES6/ESNext conventions, and mobile optimization.',
  },
  {
    title: 'React ecosystem',
    description: 'Component-driven UI, declarative state design, custom hooks, and performance analysis.',
  },
  {
    title: 'Database Management',
    description: 'Relational & Document-based database design, query optimizations, schema migrations, and indexing.',
  },
];

export const RESUME_EXPERIENCE = [
  {
    role: 'Senior Full Stack Developer',
    duration: '2022 — Present',
    organization: 'TechOps Solutions, Bangalore',
    points: [
      'Architected highly responsive React dashboard portals and integrated performance-centric Node.js REST services.',
      'Reduced database query latency by over 32% by restructuring indices and database schema designs.',
      'Mentored a cross-functional squad of 5 frontend developers, increasing release speed by 25%.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    duration: '2020 — 2022',
    organization: 'Fintech Spark, Bangalore',
    points: [
      'Built custom micro-finance platforms using Express.js and MySQL, serving over 10,000 active daily transactions.',
      'Developed pixel-perfect dynamic React components with unified state synchronization across multiple client devices.',
      'Configured CI/CD automated test pipelines that reduced production deployment disruptions to near-zero.',
    ],
  },
  {
    role: 'Software Engineer',
    duration: '2018 — 2020',
    organization: 'Core Systems, Chennai',
    points: [
      'Drafted microservice APIs, structured secure authentication hooks, and oversaw automated testing suites.',
      'Designed visual assets and user navigation paths that led to a 15% increase in weekly user engagement.',
    ],
  },
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: 'Hackathon Winner',
    description: 'First place in a national hackathon for building a data-driven collaborative productivity suite.',
  },
  {
    title: 'Top Coder',
    description: 'Ranked in the top 5% on premier competitive coding portals for efficient algorithm execution.',
  },
  {
    title: 'Cloud Certification',
    description: 'Certified in AWS Solutions Architect/DevOps core competencies for scalable cloud-native deployments.',
  },
  {
    title: 'Academic Excellence',
    description: 'Honored with a merit-based academic scholarship during university studies in Computer Engineering.',
  },
];
