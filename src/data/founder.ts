import { FounderProfile, FoundingCohortMessage } from '@/types';

// Authentic FXCoder Academy Founder Profile
// Note: This contains placeholder content that should be replaced with real founder information
export const founderProfile: FounderProfile = {
  name: 'FXCoder Academy Founder',
  title: 'Academy Founder & Lead Instructor',
  imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  story: 'Building FXCoder Academy from a passion for practical digital education and creating opportunities in the growing digital economy. Focused on teaching skills that matter and building a community of creators and builders.',
  mission: 'To democratize access to high-quality digital skills training and create pathways for financial independence through practical, community-driven education.',
  vision: 'A future where anyone can access world-class digital skills training and build sustainable careers in the digital economy, regardless of their background or location.',
  achievements: [
    'Founded FXCoder Academy digital skills platform',
    'Built community-driven learning model',
    'Developed practical curriculum for digital skills',
    'Created opportunities for remote work and entrepreneurship'
  ],
  socialLinks: [
    {
      platform: 'whatsapp',
      url: 'https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA',
      handle: 'FXCoder Academy Community'
    }
    // Note: Add real social media links when available
  ],
  communityLink: 'https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA'
};

// Founding Cohort Messaging (replaces fabricated testimonials)
export const foundingCohortMessages: FoundingCohortMessage[] = [
  {
    id: 'founding-opportunity',
    type: 'opportunity',
    title: 'Join the Founding Cohort',
    description: 'Be among the first students to experience FXCoder Academy\'s innovative community-driven learning approach. Founding members get special pricing and direct access to shape the academy\'s future.',
    icon: '🚀',
    priority: 1
  },
  {
    id: 'community-driven',
    type: 'community-value',
    title: 'Community-Driven Learning',
    description: 'Learn alongside like-minded creators in our WhatsApp community. Get instant feedback, share projects, and build lasting professional relationships.',
    icon: '🤝',
    priority: 2
  },
  {
    id: 'launch-pricing',
    type: 'benefit',
    title: 'Founding Student Pricing',
    description: 'Founding cohort students lock in special launch pricing - significantly lower than regular rates. This investment in your education pays for itself quickly.',
    icon: '💎',
    priority: 3
  },
  {
    id: 'direct-access',
    type: 'benefit',
    title: 'Direct Instructor Access',
    description: 'As a founding member, you get direct access to instructors and the academy founder. Your feedback helps shape the curriculum and learning experience.',
    icon: '🎯',
    priority: 4
  },
  {
    id: 'practical-focus',
    type: 'community-value',
    title: 'Real-World Projects',
    description: 'No filler content or outdated theory. Every lesson focuses on building actual projects and skills that employers and clients pay for in today\'s market.',
    icon: '🏗️',
    priority: 5
  },
  {
    id: 'career-outcomes',
    type: 'opportunity',
    title: 'Build Your Digital Career',
    description: 'Whether freelancing, remote work, or building your own projects, our practical approach prepares you for real opportunities in the digital economy.',
    icon: '📈',
    priority: 6
  }
];

// Helper functions for founder and cohort data
export const getFounderProfile = (): FounderProfile => {
  return founderProfile;
};

export const getFoundingCohortMessages = (): FoundingCohortMessage[] => {
  return foundingCohortMessages.sort((a, b) => a.priority - b.priority);
};

export const getFoundingCohortMessagesByType = (type: FoundingCohortMessage['type']): FoundingCohortMessage[] => {
  return foundingCohortMessages.filter(message => message.type === type);
};

// Founding cohort testimonial-style content for display
export const foundingCohortTestimonials = [
  {
    id: 'founding-cohort-1',
    type: 'founding-cohort-message' as const,
    title: 'Be a Founding Member',
    message: 'Join FXCoder Academy\'s founding cohort and be part of building something special. Get early access to our community-driven learning model with founding student pricing.',
    benefit: 'Special launch pricing • Direct founder access • Shape the academy\'s future'
  },
  {
    id: 'founding-cohort-2', 
    type: 'founding-cohort-message' as const,
    title: 'Community-Driven Learning',
    message: 'Experience learning in a supportive WhatsApp community where students share projects, get instant feedback, and build lasting professional relationships.',
    benefit: 'Real-time support • Peer learning • Professional networking'
  }
];