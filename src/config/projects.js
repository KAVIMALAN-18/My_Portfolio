// src/config/projects.js
// Centralized project data store for all project cards, filters & detail modals

export const categories = ['All', 'Full Stack', 'AI / ML', 'Web App', 'Finance'];

export const projects = [
  // ─────────────────────────────────────────────────────────────
  // PROJECT 1: UCMS (Unified Citizen Management System)
  // ─────────────────────────────────────────────────────────────
  {
    id: 'ucms',
    title: 'Unified Citizen Management System (UCMS)',
    shortTitle: 'UCMS Portal',
    subtitle: 'Centralized e-Governance Platform with AI/ML Explainability',
    category: 'AI / ML',
    featured: true,
    live: 'https://ucms-portal.vercel.app/',
    github: 'https://github.com/KAVIMALAN-18/UCMS-Portal',
    tech: [
      'React',
      'Spring Boot',
      'Java',
      'PostgreSQL',
      'Machine Learning',
      'Random Forest',
      'SHAP',
      'REST APIs'
    ],
    badges: ['e-Governance', 'AI/ML', 'Featured Platform'],
    description: [
      'Developed a centralized e-Governance platform using React, Spring Boot, and PostgreSQL to digitize citizen services, scheme applications, grievance management, and certificate verification for Gram Panchayats.',
      'Integrated AI-powered scheme recommendations and fraud detection using Machine Learning (Random Forest) and SHAP explainability to identify suspicious applications and support transparent, data-driven officer decisions.'
    ],
    features: [
      'Citizen Services Portal (Gram Panchayat digitization)',
      'Automated Scheme Application & Verification',
      'Real-time Grievance Tracking & Escalation',
      'Tamper-proof Certificate Verification',
      'AI-Powered Scheme Recommendation Engine',
      'Fraud Detection using Random Forest + SHAP Analysis'
    ],
    architecture: [
      { name: 'React Frontend', color: 'blue' },
      { name: 'Spring Boot REST API', color: 'violet' },
      { name: 'PostgreSQL Database', color: 'cyan' },
      { name: 'ML Service (RF + SHAP)', color: 'green' }
    ],
    image: '/ucms_logo.png',
    screenshots: ['/ucms_logo.png'],
    accent: '#2563eb'
  },

  // ─────────────────────────────────────────────────────────────
  // PROJECT 2: Hostel Management System
  // ─────────────────────────────────────────────────────────────
  {
    id: 'hostel-mgmt',
    title: 'Hostel Management System',
    shortTitle: 'Hostel System',
    subtitle: 'Full-Stack Resident, Room Allocation & Administration Platform',
    category: 'Full Stack',
    featured: false,
    live: 'https://hostel-management-system-ruby-alpha.vercel.app/login',
    github: 'https://github.com/KAVIMALAN-18/Hostel_Management_System',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Authentication',
      'RESTful APIs'
    ],
    badges: ['Web App', 'Role-based Access', 'Management'],
    description: [
      'Built a comprehensive hostel management platform to handle student attendance, dynamic room and bed allocation, leave requests, and daily hostel administration workflows.',
      'Implemented secure role-based access control (RBAC) with dedicated dashboards and granular permission levels for Administrators, Wardens, and Resident Students.'
    ],
    features: [
      'Multi-Role Dashboards (Admin, Warden, Student)',
      'Dynamic Room & Bed Allocation Management',
      'Digital Leave Request & Multi-Level Approval Workflow',
      'Student Profile Verification & Document Vault',
      'Automated Daily Attendance & Shift Logs',
      'Complaint & Maintenance Request Resolution System'
    ],
    architecture: [
      { name: 'React SPA (Vite)', color: 'blue' },
      { name: 'Node.js / Express API', color: 'violet' },
      { name: 'MongoDB Atlas', color: 'green' },
      { name: 'JWT Auth & Role Guard', color: 'cyan' }
    ],
    image: '/hostel_logo.png',
    screenshots: ['/hostel_logo.png'],
    accent: '#7c3aed'
  },

  // ─────────────────────────────────────────────────────────────
  // PROJECT 3: Expense Tracker
  // ─────────────────────────────────────────────────────────────
  {
    id: 'expense-tracker',
    title: 'Expense Tracker & Financial Analytics',
    shortTitle: 'Expense Tracker',
    subtitle: 'Personal Finance Management & Category Spending Dashboard',
    category: 'Finance',
    featured: false,
    live: 'https://expense-tracker-frontend-chi-three.vercel.app/',
    github: 'https://github.com/KAVIMALAN-18/Expense-Tracker-frontend',
    tech: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Auth',
      'Tailwind CSS'
    ],
    badges: ['Finance', 'Analytics Dashboard', 'Full Stack'],
    description: [
      'Developed an intuitive full-stack financial tracking application to record income and expenditures, categorize spending habits, and visualize monthly balance sheets through dynamic charts.',
      'Features secure user authentication, custom budget thresholds with alert notifications, monthly breakdown metrics, and exportable financial summary statements.'
    ],
    features: [
      'Real-Time Income & Expense Logging with Tagging',
      'Interactive Monthly Analytics & Breakdown Charts',
      'Custom Budget Limits with Overspending Alerts',
      'Secure User Authentication & Session Persistence',
      'Category Filtering & Transaction History Search',
      'Exportable Summary Reports & Spending Insights'
    ],
    architecture: [
      { name: 'React Client (Tailwind)', color: 'blue' },
      { name: 'Express REST Backend', color: 'violet' },
      { name: 'MongoDB Database', color: 'green' },
      { name: 'Visual Analytics Engine', color: 'cyan' }
    ],
    image: '/expense_logo.png',
    screenshots: ['/expense_logo.png'],
    accent: '#06b6d4'
  }
];
