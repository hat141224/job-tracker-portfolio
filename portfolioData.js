// src/data/portfolioData.js
// ─────────────────────────────────────────────
// Central data store — edit this file to update
// all sections of your portfolio at once.
// ─────────────────────────────────────────────

export const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

export const SKILLS = {
  Frontend: [
    { name: 'Angular',       pct: 90 },
    { name: 'React',         pct: 75 },
    { name: 'TypeScript',    pct: 80 },
    { name: 'JavaScript',    pct: 86 },
    { name: 'HTML / CSS',    pct: 93 },
    { name: 'Bootstrap',     pct: 85 },
    { name: 'Tailwind CSS',  pct: 70 },
  ],
  Backend: [
    { name: 'Spring Boot',    pct: 74 },
    { name: 'Java',           pct: 74 },
    { name: 'Node.js',        pct: 62 },
    { name: 'REST API Design',pct: 86 },
  ],
  'Database & Cloud': [
    { name: 'PostgreSQL',      pct: 70 },
    { name: 'MySQL',           pct: 65 },
    { name: 'AWS (EC2/S3/RDS)',pct: 60 },
  ],
  'Tools & DevOps': [
    { name: 'GitLab / GitHub', pct: 88 },
    { name: 'Keycloak (RBAC)', pct: 76 },
    { name: 'Postman',         pct: 82 },
    { name: 'Agile / Scrum',   pct: 82 },
  ],
};

export const ALL_TECH = [
  'Angular','React','TypeScript','JavaScript','Java','Spring Boot',
  'Node.js','Python','PostgreSQL','MySQL','AWS','Keycloak','GitLab',
  'Bootstrap','Tailwind','REST APIs','HTML','CSS','Postman','Agile/Scrum','C#','PHP',
];

export const EXPERIENCE = [
  {
    role:    'Frontend Developer (Angular)',
    company: 'Potent Global Solutions',
    period:  'Feb 2023 – Oct 2025',
    location:'India',
    points: [
      'Developed and maintained Angular apps for multiple enterprise clients with reusable, responsive UI components.',
      'Integrated frontend modules with Spring Boot REST APIs for seamless data exchange.',
      'Implemented Keycloak authentication & role-based access control, enhancing application security.',
      'Collaborated in cross-functional Agile teams using GitLab, ensuring smooth development workflows.',
      'Resolved UI defects, optimised performance, and supported production deployments.',
    ],
    tech: ['Angular', 'Spring Boot', 'Keycloak', 'GitLab', 'Bootstrap', 'PostgreSQL'],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    university: 'Gujarat Technological University',
    years: '2021 – 2023',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'Veer Narmad South Gujarat University',
    years: '2018 – 2021',
  },
];

export const PROJECTS = [
  {
    icon: '🏢',
    color: '#F97316',
    title: 'Enterprise Client Management System',
    desc: 'Angular UI with role-based access control, Spring Boot REST APIs, and PostgreSQL for a scalable enterprise application.',
    tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Keycloak'],
    github: 'https://github.com/henitailor',
    live: '#',
  },
  {
    icon: '💼',
    color: '#3B82F6',
    title: 'Consultancy Services Web Application',
    desc: 'Dynamic Angular forms, dashboards, and data tables. API integration and cross-browser compatibility fixes in Agile sprints.',
    tech: ['Angular', 'Bootstrap', 'REST APIs', 'GitLab'],
    github: 'https://github.com/henitailor',
    live: '#',
  },
  {
    icon: '📊',
    color: '#10B981',
    title: 'Job Tracker Dashboard',
    desc: 'Production-ready React dashboard for tracking job applications — search, bookmarking, status updates, analytics & notes.',
    tech: ['React.js','Javascript','React Hooks','HTML5','CSS3','Responsive Web Design','UI/UX Design'],
    github: 'https://github.com/henitailor',
    live: '#',
  },
];

export const CONTACT_INFO = [
  { icon: '📧', label: 'Email',    value: 'henytailor1@gmail.com',    href: 'mailto:henytailor1@gmail.com' },
  { icon: '📱', label: 'Phone',    value: '+1 (437) 366-7693',        href: 'tel:+14373667693' },
  { icon: '📍', label: 'Location', value: 'Pickering, Ontario, Canada' },
];

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/henitailor' },
  { label: 'GitHub',   href: 'https://github.com/henitailor' },
];
