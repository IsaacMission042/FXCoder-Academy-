import { ProjectShowcase } from '@/types';

// Authentic FXCoder Academy Project Showcase Data
// Using authentic content strategy without fabricated student stories
export const projectShowcases: ProjectShowcase[] = [
  {
    id: 'fxcoder-main-website',
    title: 'FXCoder Academy Platform',
    category: 'Academy Marketing Website',
    description: 'The main FXCoder Academy platform showcasing premium design, smooth animations, and conversion-focused architecture built with Next.js and Framer Motion.',
    projectType: 'academy-showcase',
    attribution: 'Academy Showcase',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    technologies: ['Next.js', 'React', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
    learningOutcomes: [
      'Students learn premium website architecture and design systems',
      'Master modern animation implementation with Framer Motion', 
      'Understand conversion-focused UI/UX principles',
      'Learn responsive design and mobile optimization techniques'
    ],
    courseConnection: 'Web Development',
    badge: 'Academy Showcase Project'
  },

  {
    id: 'trading-dashboard-demo',
    title: 'Trading Analytics Dashboard',
    category: 'FinTech Data Visualization',
    description: 'Professional trading dashboard demonstration with real-time market data visualization, portfolio tracking, and advanced charting components.',
    projectType: 'instructor-project',
    attribution: 'Instructor Project',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200',
    technologies: ['React', 'Chart.js', 'API Integration', 'Real-time Data', 'CSS Grid'],
    learningOutcomes: [
      'Students learn complex data visualization techniques',
      'Master state management for real-time applications',
      'Understand financial data presentation and UX',
      'Learn to integrate third-party APIs and handle live data streams'
    ],
    courseConnection: 'Web Development',
    badge: 'Instructor Project'
  },

  {
    id: 'ecommerce-platform-demo',
    title: 'Premium E-Commerce Platform',
    category: 'E-Commerce Website Demo',
    description: 'High-end e-commerce demonstration showcasing product catalogs, shopping cart functionality, payment integration, and seamless checkout experience.',
    projectType: 'instructor-project',
    attribution: 'Instructor Project', 
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
    technologies: ['Next.js', 'React', 'Stripe Integration', 'Database', 'Authentication'],
    learningOutcomes: [
      'Students learn e-commerce architecture and best practices',
      'Master payment integration and secure transactions',
      'Understand product management and inventory systems',
      'Learn conversion-focused checkout flow design'
    ],
    courseConnection: 'Web Development',
    badge: 'Instructor Project'
  },

  {
    id: 'design-system-showcase',
    title: 'Modern Design System',
    category: 'UI/UX Design System',
    description: 'Comprehensive design system demonstration with reusable components, style guides, and documentation for scalable digital products.',
    projectType: 'instructor-project',
    attribution: 'Instructor Project',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200',
    technologies: ['Figma', 'Design Tokens', 'Component Library', 'Documentation', 'Style Guide'],
    learningOutcomes: [
      'Students learn to create scalable design systems',
      'Master component-based design thinking',
      'Understand design documentation and handoff processes',
      'Learn to maintain consistency across large projects'
    ],
    courseConnection: 'UI/UX Design',
    badge: 'Instructor Project'
  },

  {
    id: 'mobile-app-design-demo',
    title: 'FinTech Mobile App Design',
    category: 'Mobile App UI/UX',
    description: 'Complete mobile app design from user research to interactive prototype, showcasing modern mobile design patterns and user experience principles.',
    projectType: 'instructor-project',
    attribution: 'Instructor Project',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200',
    technologies: ['Figma', 'User Research', 'Prototyping', 'User Testing', 'Mobile Design'],
    learningOutcomes: [
      'Students learn mobile-first design principles',
      'Master user research and testing methodologies', 
      'Understand mobile interaction patterns and gestures',
      'Learn to create high-fidelity interactive prototypes'
    ],
    courseConnection: 'UI/UX Design',
    badge: 'Instructor Project'
  },

  {
    id: 'affiliate-funnel-demo',
    title: 'High-Converting Marketing Funnel',
    category: 'Digital Marketing Funnel',
    description: 'Complete affiliate marketing funnel demonstration with landing pages, email sequences, and conversion tracking for digital product promotion.',
    projectType: 'instructor-project',
    attribution: 'Instructor Project',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1200',
    technologies: ['Funnel Builder', 'Email Marketing', 'Analytics', 'A/B Testing', 'Conversion Optimization'],
    learningOutcomes: [
      'Students learn to build high-converting sales funnels',
      'Master email marketing automation and sequences',
      'Understand conversion rate optimization techniques',
      'Learn to track and analyze marketing performance metrics'
    ],
    courseConnection: 'Affiliate Marketing',
    badge: 'Instructor Project'
  }
];

// Helper functions for project data management
export const getProjectsByType = (type: ProjectShowcase['projectType']): ProjectShowcase[] => {
  return projectShowcases.filter(project => project.projectType === type);
};

export const getProjectsByCourse = (courseConnection: string): ProjectShowcase[] => {
  return projectShowcases.filter(project => project.courseConnection === courseConnection);
};

export const getProjectById = (id: string): ProjectShowcase | undefined => {
  return projectShowcases.find(project => project.id === id);
};

// Get projects for display (prioritize academy and instructor projects)
export const getDisplayProjects = (): ProjectShowcase[] => {
  return projectShowcases.filter(project => 
    project.projectType === 'academy-showcase' || 
    project.projectType === 'instructor-project'
  );
};