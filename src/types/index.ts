// Enhanced Data Models for FXCoder Academy Website V1.5

// Core Course Model
export interface Course {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
  projects: Project[];
  duration: Duration;
  outcomes: LearningOutcome[];
  pricing: CoursePricing;
  category: CourseCategory;
  difficulty: CourseDifficulty;
  trainingType: TrainingType;
  image?: string;
}

// Course Pricing Model with Launch vs Regular Pricing
export interface CoursePricing {
  launchPrice: number;
  regularPrice: number;
  currency: string;
  isLaunchActive: boolean;
  launchLabel?: string; // e.g., "Founding Student Cohort"
  regularLabel?: string; // e.g., "Regular Price"
}

// Skill Model with Categories and Proficiency
export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'business' | 'creative';
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced';
  description?: string;
}

// Project Model for Course Projects
export interface Project {
  title: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  complexity: 'basic' | 'intermediate' | 'portfolio' | 'capstone';
  estimatedHours?: number;
}

// Course Categories
export type CourseCategory = 
  | 'development' 
  | 'design' 
  | 'marketing' 
  | 'trading' 
  | 'content-creation';

// Course Difficulty Levels
export type CourseDifficulty = 
  | 'Beginner Friendly' 
  | 'Intermediate' 
  | 'Advanced' 
  | 'All Levels';

// Training Types
export type TrainingType = 
  | 'Live Training' 
  | 'Project-Based' 
  | 'Live Implementation' 
  | 'Hands-on Workshop' 
  | 'Daily Live Sessions';

// Duration Model
export interface Duration {
  weeks: number;
  hoursPerWeek?: number;
  totalHours?: number;
  displayText: string; // e.g., "8 Weeks"
}

// Learning Outcome Model
export interface LearningOutcome {
  description: string;
  category: 'skill' | 'project' | 'career' | 'income';
  priority: 'primary' | 'secondary';
}

// Project Showcase Model (for Projects Section)
export interface ProjectShowcase {
  id: string;
  title: string;
  category: string;
  description: string;
  projectType: ProjectType;
  attribution: string; // "Academy Showcase" | "Instructor Project" | student name
  image: string;
  technologies: string[];
  learningOutcomes: string[];
  courseConnection?: string; // Which course this relates to
  projectUrl?: string;
  badge: ProjectBadge;
}

// Project Types for Authentic Content Strategy
export type ProjectType = 
  | 'academy-showcase'    // Academy's own projects
  | 'instructor-project'  // Instructor demonstrations
  | 'student-project';    // Real student work (when available)

// Project Badges
export type ProjectBadge = 
  | 'Academy Showcase Project'
  | 'Instructor Project' 
  | 'Built During Training'
  | 'Student Success Project';

// Founder Profile Model
export interface FounderProfile {
  name: string;
  title: string;
  imageUrl: string;
  story: string;
  mission: string;
  vision: string;
  achievements: string[];
  socialLinks: SocialLink[];
  communityLink: string;
}

// Social Link Model
export interface SocialLink {
  platform: 'instagram' | 'twitter' | 'linkedin' | 'youtube' | 'whatsapp';
  url: string;
  handle?: string;
}

// Founding Cohort Messaging Model
export interface FoundingCohortMessage {
  id: string;
  type: 'benefit' | 'opportunity' | 'community-value';
  title: string;
  description: string;
  icon?: string;
  priority: number;
}

// Testimonial Model (Enhanced)
export interface Testimonial {
  id: string;
  type: 'testimonial' | 'founding-cohort-message';
  quote?: string; // For testimonials
  author?: string; // For testimonials
  role?: string; // For testimonials
  program?: string; // For testimonials
  transformation?: string; // For testimonials
  image?: string; // For testimonials
  
  // For founding cohort messages
  title?: string;
  message?: string;
  benefit?: string;
}

// CTA (Call-to-Action) Model
export interface CTA {
  id: string;
  type: CTAType;
  text: string;
  action: CTAAction;
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg' | 'xl';
  destination?: string; // URL for community CTAs
  modalContent?: ModalContent; // Content for informational CTAs
}

// CTA Types for Strategy Differentiation
export type CTAType = 
  | 'community-cta'      // Redirects to WhatsApp
  | 'informational-cta'  // Opens modal/expandable content
  | 'project-action';    // Shows project details

// CTA Actions
export type CTAAction = 
  | 'redirect-whatsapp'
  | 'open-modal'
  | 'expand-content'
  | 'show-project-details';

// Modal Content Model
export interface ModalContent {
  title: string;
  content: ModalSection[];
  footer?: {
    primaryCTA: CTA;
    secondaryCTA?: CTA;
  };
}

// Modal Section Model
export interface ModalSection {
  type: 'text' | 'list' | 'grid' | 'image' | 'video';
  title?: string;
  content: any; // Flexible content type
  className?: string;
}

// Mobile Optimization Model
export interface MobileBreakpoint {
  name: string;
  width: number;
  requirements: MobileRequirement[];
}

// Mobile Requirements
export interface MobileRequirement {
  type: 'functionality' | 'layout' | 'typography' | 'interaction';
  description: string;
  testable: boolean;
}

// Error Handling Model
export interface ErrorState {
  type: 'cta-failure' | 'content-loading' | 'modal-failure' | 'mobile-overflow';
  message: string;
  fallback?: string;
  retryable: boolean;
}