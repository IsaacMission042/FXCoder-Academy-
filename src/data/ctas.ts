import { CTA, ModalContent } from '@/types';

// WhatsApp Community Link
export const WHATSAPP_COMMUNITY = 'https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA';

// Community CTAs - All redirect to WhatsApp
export const communityCTAs: Record<string, CTA> = {
  'get-started': {
    id: 'get-started',
    type: 'community-cta',
    text: 'Get Started',
    action: 'redirect-whatsapp',
    variant: 'primary',
    size: 'xl',
    destination: WHATSAPP_COMMUNITY
  },
  'join-community': {
    id: 'join-community',
    type: 'community-cta',
    text: 'Join Community',
    action: 'redirect-whatsapp',
    variant: 'primary',
    size: 'lg',
    destination: WHATSAPP_COMMUNITY
  },
  'start-learning': {
    id: 'start-learning',
    type: 'community-cta',
    text: 'Start Learning',
    action: 'redirect-whatsapp',
    variant: 'primary',
    size: 'lg',
    destination: WHATSAPP_COMMUNITY
  },
  'enroll-now': {
    id: 'enroll-now',
    type: 'community-cta',
    text: 'Enroll Now',
    action: 'redirect-whatsapp',
    variant: 'primary',
    size: 'lg',
    destination: WHATSAPP_COMMUNITY
  },
  'start-your-journey': {
    id: 'start-your-journey',
    type: 'community-cta',
    text: 'Start Your Journey',
    action: 'redirect-whatsapp',
    variant: 'primary',
    size: 'lg',
    destination: WHATSAPP_COMMUNITY
  }
};

// Informational CTAs - Open modals or expandable content
export const informationalCTAs: Record<string, CTA> = {
  'learn-more': {
    id: 'learn-more',
    type: 'informational-cta',
    text: 'Learn More',
    action: 'open-modal',
    variant: 'outline',
    size: 'lg'
  }
};

// Project Action CTAs - Show project details without WhatsApp redirect
export const projectActionCTAs: Record<string, CTA> = {
  'view-project': {
    id: 'view-project',
    type: 'project-action',
    text: 'View Project',
    action: 'show-project-details',
    variant: 'ghost',
    size: 'sm'
  },
  'explore-project': {
    id: 'explore-project',
    type: 'project-action',
    text: 'Explore Project',
    action: 'show-project-details',
    variant: 'ghost',
    size: 'sm'
  },
  'see-what-youll-build': {
    id: 'see-what-youll-build',
    type: 'project-action',
    text: 'See What You\'ll Build',
    action: 'show-project-details',
    variant: 'ghost',
    size: 'sm'
  }
};

// Modal Content for Course "Learn More" CTAs
export const courseModalContent: Record<string, ModalContent> = {
  'web-development': {
    title: 'Web Development Program Details',
    content: [
      {
        type: 'text',
        title: 'Program Overview',
        content: 'Master modern web development with hands-on projects and real-world experience. This 8-week intensive program takes you from beginner to job-ready developer.'
      },
      {
        type: 'list',
        title: 'Skills You\'ll Master',
        content: [
          'HTML & CSS for semantic, responsive layouts',
          'JavaScript ES6+ for interactive functionality',
          'React.js for component-based applications',
          'Next.js for full-stack development',
          'Git & GitHub for version control',
          'Problem-solving and debugging techniques'
        ]
      },
      {
        type: 'list',
        title: 'Projects You\'ll Build',
        content: [
          'Personal developer portfolio website',
          'Professional business website with multiple pages',
          'Conversion-focused landing page with animations',
          'Interactive dashboard application with data visualization'
        ]
      },
      {
        type: 'list',
        title: 'Career Opportunities',
        content: [
          'Frontend Developer positions',
          'Freelance web development projects',
          'Remote development opportunities',
          'Full-stack development roles',
          'Technical consulting and project work'
        ]
      },
      {
        type: 'text',
        title: 'Community Learning Model',
        content: 'Join our WhatsApp community for live training sessions, instant feedback on your projects, and networking with fellow developers. Our community-driven approach ensures you\'re never learning alone.'
      }
    ],
    footer: {
      primaryCTA: communityCTAs['enroll-now'],
      secondaryCTA: {
        id: 'close-modal',
        type: 'informational-cta',
        text: 'Close',
        action: 'open-modal',
        variant: 'ghost',
        size: 'md'
      }
    }
  },

  'ui-ux-design': {
    title: 'UI/UX Design Program Details',
    content: [
      {
        type: 'text',
        title: 'Program Overview',
        content: 'Learn to design beautiful, user-centered digital products. This 8-week program covers everything from user research to high-fidelity prototypes.'
      },
      {
        type: 'list',
        title: 'Skills You\'ll Master',
        content: [
          'Figma for professional design work',
          'User research and testing methodologies',
          'Wireframing and information architecture',
          'Interactive prototyping and user flows',
          'Design systems and component libraries',
          'Visual design principles and best practices'
        ]
      },
      {
        type: 'list',
        title: 'Projects You\'ll Build',
        content: [
          'Complete mobile app design from concept to prototype',
          'High-conversion landing page with A/B test variants',
          'Complex data dashboard for multiple user roles',
          'Comprehensive design system with documentation'
        ]
      },
      {
        type: 'list',
        title: 'Career Opportunities',
        content: [
          'UI/UX Designer positions',
          'Product Designer roles',
          'Freelance design projects',
          'Remote design opportunities',
          'Design consultancy work'
        ]
      }
    ],
    footer: {
      primaryCTA: communityCTAs['enroll-now']
    }
  },

  'affiliate-marketing': {
    title: 'Affiliate Marketing Program Details',
    content: [
      {
        type: 'text',
        title: 'Program Overview',
        content: 'Build profitable affiliate marketing funnels and create passive income streams. This 6-week intensive focuses on practical implementation and real results.'
      },
      {
        type: 'list',
        title: 'Skills You\'ll Master',
        content: [
          'High-converting sales funnel creation',
          'Strategic product promotion techniques',
          'Content marketing that converts',
          'Lead generation and audience building',
          'Email marketing automation',
          'Analytics and performance optimization'
        ]
      },
      {
        type: 'list',
        title: 'Projects You\'ll Build',
        content: [
          'Complete affiliate marketing funnel with landing page',
          'Automated email sequence for conversions',
          'Multi-channel campaign across platforms',
          'Performance tracking and optimization system'
        ]
      },
      {
        type: 'list',
        title: 'Income Opportunities',
        content: [
          'Affiliate commission income',
          'Digital product promotion',
          'Email marketing campaigns',
          'Content monetization strategies',
          'Passive income stream creation'
        ]
      }
    ],
    footer: {
      primaryCTA: communityCTAs['enroll-now']
    }
  },

  'amazon-influencer': {
    title: 'Amazon Influencer Program Details',
    content: [
      {
        type: 'text',
        title: 'Program Overview',
        content: 'Create shoppable product videos and monetize Amazon traffic through your storefront. This 4-week program focuses on quick implementation and consistent revenue.'
      },
      {
        type: 'list',
        title: 'Skills You\'ll Master',
        content: [
          'Engaging product review video creation',
          'Video production and editing techniques',
          'Amazon storefront optimization',
          'Amazon SEO and algorithm understanding',
          'Brand partnership negotiations',
          'Content calendar planning'
        ]
      },
      {
        type: 'list',
        title: 'Projects You\'ll Build',
        content: [
          'Portfolio of high-quality product review videos',
          'Optimized Amazon Influencer storefront',
          'Content creation workflow and calendar',
          'Brand outreach and partnership system'
        ]
      },
      {
        type: 'list',
        title: 'Revenue Streams',
        content: [
          'Amazon affiliate commissions',
          'Sponsored product reviews',
          'Brand partnership deals',
          'Storefront traffic monetization',
          'Long-term passive income from content'
        ]
      }
    ],
    footer: {
      primaryCTA: communityCTAs['enroll-now']
    }
  },

  'forex-trading': {
    title: 'Forex Trading Program Details',
    content: [
      {
        type: 'text',
        title: 'Program Overview',
        content: 'Develop professional trading discipline and master market analysis. This comprehensive 12-week program prepares you for funded trading opportunities.'
      },
      {
        type: 'list',
        title: 'Skills You\'ll Master',
        content: [
          'Advanced technical analysis and chart reading',
          'Market structure and institutional concepts',
          'Risk management and capital preservation',
          'Trading psychology and emotional control',
          'Liquidity analysis and smart money concepts',
          'Strategy backtesting and optimization'
        ]
      },
      {
        type: 'list',
        title: 'Projects You\'ll Build',
        content: [
          'Comprehensive trading journal with analysis',
          'Complete trading plan with rules and parameters',
          'Strategy backtesting and validation system',
          'Risk management calculator and tools'
        ]
      },
      {
        type: 'list',
        title: 'Trading Opportunities',
        content: [
          'Funded trading account qualification',
          'Professional prop trading careers',
          'Independent trading income',
          'Trading education and mentorship',
          'Risk management consulting'
        ]
      }
    ],
    footer: {
      primaryCTA: communityCTAs['enroll-now']
    }
  }
};

// Helper functions
export const getCommunityoCTA = (id: string): CTA | undefined => {
  return communityCTAs[id];
};

export const getInformationalCTA = (id: string): CTA | undefined => {
  return informationalCTAs[id];
};

export const getProjectActionCTA = (id: string): CTA | undefined => {
  return projectActionCTAs[id];
};

export const getCourseModalContent = (courseId: string): ModalContent | undefined => {
  return courseModalContent[courseId];
};