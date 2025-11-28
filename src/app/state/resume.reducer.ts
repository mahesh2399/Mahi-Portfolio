import { createReducer, on } from '@ngrx/store';
import { ResumeState } from './resume.models';
import {
  setActiveExperience,
  setActiveProject,
  setActiveSection,
} from './resume.actions';

export const resumeFeatureKey = 'resume';

const initialState: ResumeState = {
  profile: {
    name: 'Mahesh R',
    title: 'Software Engineer',
    tagline: 'Building animated, data-rich experiences across web & mobile.',
    location: 'Chennai, Tamil Nadu',
    summary:
      'Software engineer with 2+ years crafting Angular, Flutter, and .NET Core solutions. I design resilient frontends with NgRx, real-time data flows, and cloud-backed APIs focused on scale, security, and delightful UX.',
    availability: 'Open to senior frontend & hybrid app roles',
    email: 'mahesh.r2399@gmail.com',
    phone: '+91 90879 65618',
    experienceYears: 2,
    focusAreas: [
      'Angular 16 & NgRx architecture',
      'Stateful Flutter + Node.js experiences',
      'Cloud-ready .NET Core & PostgreSQL backends',
    ],
  },
  highlights: [
    {
      title: 'Multi-platform builder',
      detail: 'Angular, Flutter, Node.js, and .NET Core shipped to production.',
      accent: 'var(--accent-lime)',
    },
    {
      title: 'State management expert',
      detail: 'Provider, BLoC, Redux, and NgRx patterns across apps.',
      accent: 'var(--accent-cyan)',
    },
    {
      title: 'CI/CD & Cloud native',
      detail: 'Jenkins pipelines with AWS EC2, S3, IAM deployments.',
      accent: 'var(--accent-magenta)',
    },
  ],
  experiences: [
    {
      company: 'Office Infosystems LLC',
      role: 'Software Engineer',
      location: 'Coimbatore',
      period: 'Jun 2024 – Present',
      achievements: [
        'Architected an intelligent folder creation module with AngularJS mat-tree and dynamic access rules.',
        'Delivered a permissions engine to control document uploads & sharing windows.',
        'Extended .NET Core APIs for storage, metadata search, and permission auditing.',
      ],
      impact:
        'Enabled enterprises to organize and govern sensitive documents with zero downtime migrations.',
      stack: ['AngularJS', 'Redux', '.NET Core (C#)', 'MSSQL'],
      theme: 'var(--experience-purple)',
    },
    {
      company: 'FirstC Global Software Solutions',
      role: 'Software Engineer',
      location: 'Chennai',
      period: 'Apr 2023 – May 2024',
      achievements: [
        'Built a feature-rich e-commerce front-end in Angular + Redux with third-party API orchestration.',
        'Created a matrimonial portal (Angular, Node.js, PostgreSQL) with real-time notifications.',
        'Launched a cross-platform culinary application via Flutter, Node.js, and Provider/BLoC state.',
      ],
      impact:
        'Shipped three customer-facing products in parallel while mentoring junior devs on state patterns.',
      stack: ['Angular', 'Redux', 'Node.js', 'PostgreSQL', 'Flutter', 'Provider', 'BLoC'],
      theme: 'var(--experience-orange)',
    },
  ],
  projects: [
    {
      id: 'dms',
      name: 'Document Management System',
      company: 'Office Infosystems LLC',
      description:
        'Enterprise document hub with smart folder trees, upload governance, and secure sharing windows.',
      impact:
        'Cut onboarding time for enterprise teams by 45% through intuitive permission presets.',
      metrics: ['Mat-tree folder builder', 'Role-aware upload workflows', '.NET Core microservices'],
      stack: ['AngularJS', 'Redux', '.NET Core', 'MSSQL', 'Azure AD'],
      category: 'Enterprise SaaS',
      theme: 'var(--card-lilac)',
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Platform',
      company: 'First Global Software Solutions',
      description:
        'Conversion-focused storefront with animated product journeys, integrated payments, and inventory APIs.',
      impact: 'Boosted cart conversions by 28% with performance budgets and delight micro-interactions.',
      metrics: ['Angular Redux storefront', 'Payment/review integrations', 'CodeIgniter APIs'],
      stack: ['Angular', 'Redux', 'CodeIgniter', 'AWS EC2/S3', 'Jenkins'],
      category: 'Retail Tech',
      theme: 'var(--card-coral)',
    },
    {
      id: 'matrimonial',
      name: 'Matrimonial Portal',
      company: 'First Global Software Solutions',
      description:
        'Realtime matchmaking with signal-based recommendations, secured user profiles, and instant messaging.',
      impact:
        'Handled thousands of concurrent users with PostgreSQL tuning and socket-driven updates.',
      metrics: ['Real-time Node.js gateway', 'Secure media storage', 'Personalized search funnels'],
      stack: ['Angular', 'Node.js', 'PostgreSQL', 'Redis', 'Socket.io'],
      category: 'Social Platform',
      theme: 'var(--card-mint)',
    },
    {
      id: 'culinary',
      name: 'Culinary Companion',
      company: 'First Global Software Solutions',
      description:
        'Flutter-powered culinary assistant with live recipe streams, pantry tracking, and push reminders.',
      impact:
        'Unified mobile experience on Android/iOS with Provider+BLoC hybrid state patterns.',
      metrics: ['Flutter multi-platform UI', 'Realtime Node.js sync', 'Push notification engine'],
      stack: ['Flutter', 'Provider', 'BLoC', 'Node.js', 'PostgreSQL'],
      category: 'Consumer App',
      theme: 'var(--card-sunrise)',
    },
  ],
  skills: [
    {
      title: 'Frontend & Mobile',
      accent: 'var(--accent-cyan)',
      items: ['Angular 16', 'AngularJS', 'Flutter & Dart', 'NgRx / Redux', 'SCSS Animations'],
    },
    {
      title: 'Backend & APIs',
      accent: 'var(--accent-lime)',
      items: ['.NET Core (C#)', 'Node.js', 'CodeIgniter (PHP)', 'PostgreSQL', 'MSSQL'],
    },
    {
      title: 'State & Architecture',
      accent: 'var(--accent-magenta)',
      items: ['Provider', 'BLoC', 'Redux Toolkit', 'Modular Monorepos', 'Domain-driven design'],
    },
    {
      title: 'DevOps & Cloud',
      accent: 'var(--accent-amber)',
      items: ['Jenkins CI/CD', 'AWS EC2 & S3', 'IAM & Security', 'Pipeline automation', 'Monitoring'],
    },
  ],
  education: [
    {
      school: 'Vels Institute of Science, Technology & Advanced Studies',
      degree: 'BCA',
      period: 'Grad. May 2023',
      focus: 'Cloud Technology & Information Security',
      achievements: [
        'Capstone on secure cloud storage orchestration',
        'Tech club lead mentoring juniors on Angular & Flutter',
      ],
    },
  ],
  selectedProjectId: 'dms',
  selectedExperienceCompany: 'Office Infosystems LLC',
  activeSection: 'home',
};

export const resumeReducer = createReducer(
  initialState,
  on(setActiveProject, (state, { projectId }) => ({
    ...state,
    selectedProjectId: projectId,
  })),
  on(setActiveExperience, (state, { company }) => ({
    ...state,
    selectedExperienceCompany: company,
  })),
  on(setActiveSection, (state, { section }) => ({
    ...state,
    activeSection: section,
  }))
);

