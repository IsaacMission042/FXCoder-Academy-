import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Course, CoursePricing } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility functions for FXCoder Academy data

// Format pricing for display
export function formatPrice(pricing: CoursePricing): {
  launch: string;
  regular: string;
  currency: string;
} {
  return {
    launch: `${pricing.currency}${pricing.launchPrice.toLocaleString()}`,
    regular: `${pricing.currency}${pricing.regularPrice.toLocaleString()}`,
    currency: pricing.currency
  };
}

// Get course difficulty color
export function getDifficultyColor(difficulty: Course['difficulty']): string {
  switch (difficulty) {
    case 'Beginner Friendly':
      return 'text-green-400 border-green-400/20 bg-green-400/5';
    case 'Intermediate':
      return 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5';
    case 'Advanced':
      return 'text-red-400 border-red-400/20 bg-red-400/5';
    case 'All Levels':
      return 'text-primary border-primary/20 bg-primary/5';
    default:
      return 'text-white/60 border-white/10 bg-white/5';
  }
}

// Get training type color
export function getTrainingTypeColor(trainingType: Course['trainingType']): string {
  switch (trainingType) {
    case 'Live Training':
      return 'text-blue-400 border-blue-400/20 bg-blue-400/5';
    case 'Project-Based':
      return 'text-purple-400 border-purple-400/20 bg-purple-400/5';
    case 'Live Implementation':
      return 'text-orange-400 border-orange-400/20 bg-orange-400/5';
    case 'Hands-on Workshop':
      return 'text-cyan-400 border-cyan-400/20 bg-cyan-400/5';
    case 'Daily Live Sessions':
      return 'text-pink-400 border-pink-400/20 bg-pink-400/5';
    default:
      return 'text-white/60 border-white/10 bg-white/5';
  }
}

// Truncate text with ellipsis
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

// Get skills by category
export function getSkillsByCategory(skills: Course['skills']) {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Course['skills']>);
}

// Calculate course value proposition
export function calculateValueProposition(course: Course): {
  savings: number;
  savingsPercentage: number;
  formattedSavings: string;
} {
  const savings = course.pricing.regularPrice - course.pricing.launchPrice;
  const savingsPercentage = Math.round((savings / course.pricing.regularPrice) * 100);
  const formattedSavings = `${course.pricing.currency}${savings.toLocaleString()}`;
  
  return {
    savings,
    savingsPercentage,
    formattedSavings
  };
}
