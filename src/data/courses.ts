import { Course } from '@/types';

// Authentic FXCoder Academy Course Data
// Based on specification requirements with correct pricing structure
export const courses: Course[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Learn how to build modern websites and web applications using industry-standard technologies. Master the full front-end stack from HTML to React and Next.js with real-world project experience.',
    skills: [
      {
        name: 'HTML & CSS',
        category: 'technical',
        proficiencyLevel: 'beginner',
        description: 'Semantic markup and modern CSS techniques'
      },
      {
        name: 'JavaScript ES6+',
        category: 'technical', 
        proficiencyLevel: 'intermediate',
        description: 'Modern JavaScript features and best practices'
      },
      {
        name: 'React.js',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Component-based UI development'
      },
      {
        name: 'Next.js',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Full-stack React framework for production'
      },
      {
        name: 'Git & GitHub',
        category: 'technical',
        proficiencyLevel: 'beginner',
        description: 'Version control and collaborative development'
      },
      {
        name: 'Problem Solving',
        category: 'soft',
        proficiencyLevel: 'intermediate',
        description: 'Debugging and logical thinking skills'
      }
    ],
    projects: [
      {
        title: 'Portfolio Website',
        description: 'Personal developer portfolio with modern design',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        outcomes: ['Responsive design mastery', 'Personal branding', 'Deployment skills'],
        complexity: 'basic'
      },
      {
        title: 'Business Website',
        description: 'Professional business site with multiple pages',
        technologies: ['React', 'CSS', 'JavaScript'],
        outcomes: ['Component architecture', 'Multi-page navigation', 'SEO basics'],
        complexity: 'intermediate'
      },
      {
        title: 'Landing Page',
        description: 'Conversion-focused landing page with animations',
        technologies: ['React', 'Framer Motion', 'Tailwind CSS'],
        outcomes: ['Animation implementation', 'Conversion optimization', 'Performance'],
        complexity: 'intermediate'
      },
      {
        title: 'Dashboard Application',
        description: 'Interactive dashboard with data visualization',
        technologies: ['Next.js', 'React', 'API Integration'],
        outcomes: ['Data handling', 'State management', 'API consumption'],
        complexity: 'portfolio'
      }
    ],
    duration: {
      weeks: 8,
      hoursPerWeek: 10,
      totalHours: 80,
      displayText: '8 Weeks'
    },
    outcomes: [
      {
        description: 'Build modern websites and web applications',
        category: 'skill',
        priority: 'primary'
      },
      {
        description: 'Start freelancing and remote opportunities',
        category: 'career',
        priority: 'primary'
      },
      {
        description: 'Create portfolio of professional projects',
        category: 'project',
        priority: 'primary'
      },
      {
        description: 'Understand full development workflow',
        category: 'skill',
        priority: 'secondary'
      }
    ],
    pricing: {
      launchPrice: 5000,
      regularPrice: 15000,
      currency: '₦',
      isLaunchActive: true,
      launchLabel: 'Founding Student Cohort',
      regularLabel: 'Regular Price'
    },
    category: 'development',
    difficulty: 'Beginner Friendly',
    trainingType: 'Live Training',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  },

  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Design beautiful, user-centered digital interfaces. Learn to create professional wireframes, interactive prototypes, and design systems that clients love.',
    skills: [
      {
        name: 'Figma',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Professional design tool mastery'
      },
      {
        name: 'User Research',
        category: 'business',
        proficiencyLevel: 'beginner',
        description: 'Understanding user needs and behaviors'
      },
      {
        name: 'Wireframing',
        category: 'creative',
        proficiencyLevel: 'intermediate',
        description: 'Information architecture and layout planning'
      },
      {
        name: 'Prototyping',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Interactive design demonstrations'
      },
      {
        name: 'Design Systems',
        category: 'technical',
        proficiencyLevel: 'advanced',
        description: 'Scalable design component libraries'
      },
      {
        name: 'Visual Design',
        category: 'creative',
        proficiencyLevel: 'intermediate',
        description: 'Color theory, typography, and composition'
      }
    ],
    projects: [
      {
        title: 'Mobile App Design',
        description: 'Complete mobile app interface from concept to prototype',
        technologies: ['Figma', 'User Research', 'Prototyping'],
        outcomes: ['Mobile design patterns', 'User flow creation', 'Prototype testing'],
        complexity: 'intermediate'
      },
      {
        title: 'Landing Page Design',
        description: 'High-conversion landing page with A/B test variants',
        technologies: ['Figma', 'Design Systems', 'User Research'],
        outcomes: ['Conversion optimization', 'Visual hierarchy', 'Brand application'],
        complexity: 'basic'
      },
      {
        title: 'Dashboard Design',
        description: 'Complex data dashboard with multiple user roles',
        technologies: ['Figma', 'Design Systems', 'Information Architecture'],
        outcomes: ['Data visualization', 'Complex UX flows', 'Accessibility'],
        complexity: 'portfolio'
      }
    ],
    duration: {
      weeks: 8,
      hoursPerWeek: 8,
      totalHours: 64,
      displayText: '8 Weeks'
    },
    outcomes: [
      {
        description: 'Design professional digital products',
        category: 'skill',
        priority: 'primary'
      },
      {
        description: 'Create high-end design portfolio',
        category: 'project',
        priority: 'primary'
      },
      {
        description: 'Start remote freelancing career',
        category: 'career',
        priority: 'primary'
      },
      {
        description: 'Master industry-standard tools',
        category: 'skill',
        priority: 'secondary'
      }
    ],
    pricing: {
      launchPrice: 5000,
      regularPrice: 15000,
      currency: '₦',
      isLaunchActive: true,
      launchLabel: 'Founding Student Cohort',
      regularLabel: 'Regular Price'
    },
    category: 'design',
    difficulty: 'Beginner Friendly',
    trainingType: 'Project-Based',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800'
  },

  {
    id: 'affiliate-marketing',
    title: 'Affiliate Marketing',
    description: 'Learn how to build highly profitable digital marketing funnels, generate traffic, optimize conversions, and create passive income streams through strategic affiliate marketing.',
    skills: [
      {
        name: 'Funnel Creation',
        category: 'business',
        proficiencyLevel: 'intermediate',
        description: 'Building conversion-optimized sales funnels'
      },
      {
        name: 'Product Promotion',
        category: 'business',
        proficiencyLevel: 'intermediate',
        description: 'Strategic product positioning and promotion'
      },
      {
        name: 'Content Marketing',
        category: 'creative',
        proficiencyLevel: 'intermediate',
        description: 'Creating valuable content that converts'
      },
      {
        name: 'Lead Generation',
        category: 'business',
        proficiencyLevel: 'intermediate',
        description: 'Attracting and capturing potential customers'
      },
      {
        name: 'Email Marketing',
        category: 'technical',
        proficiencyLevel: 'beginner',
        description: 'Automated email sequences and campaigns'
      },
      {
        name: 'Analytics & Optimization',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Measuring and improving campaign performance'
      }
    ],
    projects: [
      {
        title: 'Marketing Funnel',
        description: 'Complete affiliate marketing funnel with landing page and email sequence',
        technologies: ['Funnel Builder', 'Email Automation', 'Analytics'],
        outcomes: ['Conversion optimization', 'Automation setup', 'Performance tracking'],
        complexity: 'portfolio'
      },
      {
        title: 'Campaign Setup',
        description: 'Multi-channel affiliate campaign across different platforms',
        technologies: ['Content Creation', 'Social Media', 'Paid Advertising'],
        outcomes: ['Multi-channel strategy', 'Content planning', 'Budget management'],
        complexity: 'intermediate'
      }
    ],
    duration: {
      weeks: 6,
      hoursPerWeek: 8,
      totalHours: 48,
      displayText: '6 Weeks'
    },
    outcomes: [
      {
        description: 'Generate revenue through affiliate programs',
        category: 'income',
        priority: 'primary'
      },
      {
        description: 'Build scalable digital assets',
        category: 'project',
        priority: 'primary'
      },
      {
        description: 'Create automated income streams',
        category: 'income',
        priority: 'primary'
      },
      {
        description: 'Master digital marketing principles',
        category: 'skill',
        priority: 'secondary'
      }
    ],
    pricing: {
      launchPrice: 5000,
      regularPrice: 15000,
      currency: '₦',
      isLaunchActive: true,
      launchLabel: 'Founding Student Cohort',
      regularLabel: 'Regular Price'
    },
    category: 'marketing',
    difficulty: 'Beginner Friendly',
    trainingType: 'Live Implementation',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=800'
  },

  {
    id: 'amazon-influencer',
    title: 'Amazon Influencer Program',
    description: 'Unlock a consistent stream of passive revenue by creating simple shoppable product videos and optimizing Amazon\'s traffic to your storefront.',
    skills: [
      {
        name: 'Product Reviews',
        category: 'creative',
        proficiencyLevel: 'beginner',
        description: 'Creating engaging product review content'
      },
      {
        name: 'Content Creation',
        category: 'creative',
        proficiencyLevel: 'intermediate',
        description: 'Video production and editing skills'
      },
      {
        name: 'Storefront Optimization',
        category: 'business',
        proficiencyLevel: 'intermediate',
        description: 'Maximizing Amazon storefront performance'
      },
      {
        name: 'Amazon SEO',
        category: 'technical',
        proficiencyLevel: 'beginner',
        description: 'Optimizing for Amazon\'s search algorithm'
      },
      {
        name: 'Brand Partnerships',
        category: 'business',
        proficiencyLevel: 'intermediate',
        description: 'Collaborating with brands for sponsored content'
      }
    ],
    projects: [
      {
        title: 'Review Portfolio',
        description: 'Portfolio of high-quality product review videos',
        technologies: ['Video Production', 'Content Planning', 'SEO Optimization'],
        outcomes: ['Video creation skills', 'Content strategy', 'Performance optimization'],
        complexity: 'basic'
      },
      {
        title: 'Influencer Setup',
        description: 'Complete Amazon Influencer storefront with optimized content',
        technologies: ['Amazon Platform', 'Storefront Design', 'Analytics'],
        outcomes: ['Platform mastery', 'Conversion optimization', 'Revenue tracking'],
        complexity: 'intermediate'
      }
    ],
    duration: {
      weeks: 4,
      hoursPerWeek: 6,
      totalHours: 24,
      displayText: '4 Weeks'
    },
    outcomes: [
      {
        description: 'Monetize daily review videos',
        category: 'income',
        priority: 'primary'
      },
      {
        description: 'Build stable creator storefront',
        category: 'project',
        priority: 'primary'
      },
      {
        description: 'Understand influencer monetization strategies',
        category: 'skill',
        priority: 'primary'
      },
      {
        description: 'Create passive income streams',
        category: 'income',
        priority: 'secondary'
      }
    ],
    pricing: {
      launchPrice: 5000,
      regularPrice: 15000,
      currency: '₦',
      isLaunchActive: true,
      launchLabel: 'Founding Student Cohort',
      regularLabel: 'Regular Price'
    },
    category: 'content-creation',
    difficulty: 'Beginner Friendly',
    trainingType: 'Hands-on Workshop',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800'
  },

  {
    id: 'forex-trading',
    title: 'Forex Trading',
    description: 'Develop a professional trading mindset. Master market structure, liquidity concepts, risk management, and trading psychology for funded accounts.',
    skills: [
      {
        name: 'Technical Analysis',
        category: 'technical',
        proficiencyLevel: 'advanced',
        description: 'Chart analysis and pattern recognition'
      },
      {
        name: 'Market Structure',
        category: 'technical',
        proficiencyLevel: 'advanced',
        description: 'Understanding market dynamics and price action'
      },
      {
        name: 'Risk Management',
        category: 'business',
        proficiencyLevel: 'advanced',
        description: 'Capital preservation and position sizing'
      },
      {
        name: 'Trading Psychology',
        category: 'soft',
        proficiencyLevel: 'advanced',
        description: 'Emotional control and disciplined execution'
      },
      {
        name: 'Liquidity Concepts',
        category: 'technical',
        proficiencyLevel: 'advanced',
        description: 'Understanding institutional trading patterns'
      },
      {
        name: 'Backtesting',
        category: 'technical',
        proficiencyLevel: 'intermediate',
        description: 'Strategy validation and optimization'
      }
    ],
    projects: [
      {
        title: 'Trading Journal',
        description: 'Comprehensive trading journal with performance analysis',
        technologies: ['Spreadsheet Analysis', 'Data Tracking', 'Performance Metrics'],
        outcomes: ['Self-analysis skills', 'Performance tracking', 'Continuous improvement'],
        complexity: 'basic'
      },
      {
        title: 'Trading Plan',
        description: 'Complete trading plan with entry/exit rules and risk parameters',
        technologies: ['Strategy Development', 'Risk Calculation', 'Market Analysis'],
        outcomes: ['Strategy formulation', 'Risk management', 'Systematic approach'],
        complexity: 'portfolio'
      }
    ],
    duration: {
      weeks: 12,
      hoursPerWeek: 12,
      totalHours: 144,
      displayText: '12 Weeks'
    },
    outcomes: [
      {
        description: 'Learn structured trading principles',
        category: 'skill',
        priority: 'primary'
      },
      {
        description: 'Acquire funded trading accounts',
        category: 'career',
        priority: 'primary'
      },
      {
        description: 'Trade with professional discipline',
        category: 'skill',
        priority: 'primary'
      },
      {
        description: 'Master risk management principles',
        category: 'skill',
        priority: 'secondary'
      }
    ],
    pricing: {
      launchPrice: 7500,
      regularPrice: 20000,
      currency: '₦',
      isLaunchActive: true,
      launchLabel: 'Founding Student Cohort',
      regularLabel: 'Regular Price'
    },
    category: 'trading',
    difficulty: 'All Levels',
    trainingType: 'Daily Live Sessions',
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800'
  }
];

// Helper function to get course by ID
export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.id === id);
};

// Helper function to get courses by category
export const getCoursesByCategory = (category: Course['category']): Course[] => {
  return courses.filter(course => course.category === category);
};

// Helper function to get launch pricing courses
export const getLaunchPricingCourses = (): Course[] => {
  return courses.filter(course => course.pricing.isLaunchActive);
};