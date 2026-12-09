// src/config/portfolio.ts
// Central site configuration for personal details, education, achievements, and skills

export { projects, categories } from './projects.js';

export const personal = {
  name: 'Kavimalan K',
  firstName: 'Kavimalan K',
  initials: 'K',
  role: 'Full Stack Developer',
  typewriterRoles: ['Full Stack Developer'],
  tagline: 'Crafting responsive, high-performance web applications and AI-driven platforms with clean architecture.',
  bio1:
    'I am a passionate Software Developer with hands-on experience building scalable full-stack applications — from responsive React interfaces to robust Spring Boot and Node.js microservices, backed by machine learning models.',
  bio2:
    'Currently pursuing B.E. Computer Science and Engineering at Bannari Amman Institute of Technology (2023 – 2027), I specialize in React, Java, Spring Boot, PostgreSQL, and Machine Learning, with a strong focus on e-Governance and civic-tech solutions.',
  email: 'kavimalan06@gmail.com',
  phone: '+91-6383003551',
  location: 'Coimbatore, Tamil Nadu, India',
  github: 'https://github.com/KAVIMALAN-18',
  linkedin: 'https://www.linkedin.com/in/kavimalan-k-5a0bab2a1/',
  resume: '/Kavimalan_K_Resume.pdf',
  resumeFileName: 'Kavimalan_K_Resume.pdf',
  availableFor: 'Open to work'
};

export const stats = [
  { label: 'Projects Built', value: 8, suffix: '+' },
  { label: 'Technologies', value: 16, suffix: '+' },
  { label: 'Years Coding', value: 3, suffix: '+' },
  { label: 'Academic CGPA', value: 7.6, suffix: '' }
];

export const skillsCategories = [
  {
    title: 'Frontend',
    icon: 'Globe',
    color: 'blue',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'TypeScript', level: 82 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'HTML5 / CSS3', level: 95 }
    ]
  },
  {
    title: 'Backend & APIs',
    icon: 'Server',
    color: 'violet',
    skills: [
      { name: 'Spring Boot', level: 85 },
      { name: 'Java', level: 88 },
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 84 },
      { name: 'REST APIs', level: 90 }
    ]
  },
  {
    title: 'AI / Machine Learning',
    icon: 'Brain',
    color: 'green',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Machine Learning', level: 80 },
      { name: 'Random Forest', level: 82 },
      { name: 'SHAP Explainability', level: 78 },
      { name: 'scikit-learn', level: 80 }
    ]
  },
  {
    title: 'Databases',
    icon: 'Database',
    color: 'cyan',
    skills: [
      { name: 'PostgreSQL', level: 84 },
      { name: 'MongoDB', level: 85 },
      { name: 'MySQL', level: 82 }
    ]
  },
  {
    title: 'Tools & DevOps',
    icon: 'Wrench',
    color: 'pink',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 90 },
      { name: 'Postman', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Vercel', level: 85 }
    ]
  }
];

export const marqueeRow1 = [
  'React', 'Spring Boot', 'Java', 'PostgreSQL', 'Python', 'Machine Learning',
  'Random Forest', 'SHAP', 'REST APIs', 'Node.js', 'Express.js', 'TypeScript'
];

export const marqueeRow2 = [
  'MongoDB', 'MySQL', 'Tailwind CSS', 'Git', 'GitHub', 'Postman',
  'Vercel', 'JWT', 'HTML5', 'CSS3', 'JavaScript', 'e-Governance'
];

export const education = [
  {
    degree: 'B.E Computer Science and Engineering',
    institution: 'Bannari Amman Institute of Technology',
    period: '2023 – 2027',
    score: 'CGPA: 7.6',
    type: 'college',
    description: 'Coursework in Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management (PostgreSQL, MySQL), Web Development, Machine Learning, and Software Engineering principles.'
  },
  {
    degree: 'Higher Secondary Education (12th Grade)',
    institution: 'State Board, Tamil Nadu',
    period: 'Completed',
    score: '86%',
    type: 'school',
    description: 'Completed Higher Secondary with focus on Mathematics, Physics, Chemistry, and Computer Science.'
  }
];

export const achievements = [
  {
    title: 'NSS Volunteer',
    description: 'Active contribution to National Service Scheme initiatives, rural outreach, and community welfare camps.',
    icon: 'Users',
    badge: 'Social Service'
  },
  {
    title: 'IEEE Member',
    description: 'Engaged member of IEEE, participating in technical workshops, seminars, and knowledge-sharing symposiums.',
    icon: 'Trophy',
    badge: 'Professional'
  },
  {
    title: 'Event Coordinator',
    description: 'Lead coordinator for flagship technical symposiums Lumino 2K24 and ElFuturix 2K25 at college.',
    icon: 'TrendingUp',
    badge: 'Leadership'
  },
  {
    title: 'IEEE Congress Participant',
    description: 'Participated in the IEEE Congress 2024, interacting with industry professionals and research scholars.',
    icon: 'Award',
    badge: 'Symposium'
  }
];

export const services = [
  {
    title: 'Full-Stack Web Development',
    description: 'End-to-end development of modern web apps with React frontends, robust Spring Boot / Express APIs, and scalable databases.',
    icon: 'Layers'
  },
  {
    title: 'e-Governance & Enterprise Apps',
    description: 'Digitizing public administration, scheme verification, grievance management, and citizen workflows with security and transparency.',
    icon: 'Building2'
  },
  {
    title: 'AI/ML Integration & Explainability',
    description: 'Implementing predictive ML models (Random Forest) with SHAP explainability for transparent, data-driven decisions.',
    icon: 'Sparkles'
  },
  {
    title: 'API Design & Integration',
    description: 'Architecting secure RESTful APIs with authentication (JWT), third-party services, and optimized database queries.',
    icon: 'Cpu'
  }
];
