"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ArrowUpRight, Info, Eye, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CTA, CTAType } from "@/types";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";

interface CTAButtonProps extends Omit<HTMLMotionProps<"button">, 'onClick'> {
  cta: CTA;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export const CTAButton = ({ 
  cta, 
  onClick, 
  className, 
  children, 
  ...props 
}: CTAButtonProps) => {
  
  // Get visual styling based on CTA type
  const getTypeStyles = (type: CTAType, variant: string) => {
    const baseStyles = "font-bold uppercase tracking-widest transition-all duration-300 relative overflow-hidden group";
    
    switch (type) {
      case 'community-cta':
        // Community CTAs have prominent, action-oriented styling with external link indication
        switch (variant) {
          case 'primary':
            return `${baseStyles} bg-primary text-black hover:bg-white border-2 border-primary hover:border-white shadow-lg hover:shadow-xl hover:shadow-primary/20`;
          case 'secondary':
            return `${baseStyles} bg-white/10 text-white hover:bg-primary hover:text-black border-2 border-white/20 hover:border-primary shadow-lg hover:shadow-primary/10`;
          default:
            return `${baseStyles} bg-primary text-black hover:bg-white border-2 border-primary hover:border-white shadow-lg hover:shadow-primary/20`;
        }
        
      case 'informational-cta':
        // Informational CTAs have subtle, curiosity-driven styling with modal indication
        switch (variant) {
          case 'outline':
            return `${baseStyles} border-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60 backdrop-blur-sm`;
          case 'ghost':
            return `${baseStyles} bg-transparent text-white/70 hover:bg-white/5 hover:text-white border-2 border-transparent hover:border-white/10 backdrop-blur-sm`;
          default:
            return `${baseStyles} border-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary/60 backdrop-blur-sm`;
        }
        
      case 'project-action':
        // Project actions have minimal, exploratory styling with local action indication
        switch (variant) {
          case 'ghost':
            return `${baseStyles} bg-transparent text-white/60 hover:bg-white/5 hover:text-white/80 border border-transparent hover:border-white/10`;
          case 'outline':
            return `${baseStyles} border border-white/20 text-white/70 hover:bg-white/5 hover:text-white hover:border-white/30`;
          default:
            return `${baseStyles} bg-transparent text-white/60 hover:bg-white/5 hover:text-white/80`;
        }
        
      default:
        return baseStyles;
    }
  };

  // Get size styling
  const getSizeStyles = (size: string) => {
    switch (size) {
      case 'sm':
        return "px-4 py-2 text-xs";
      case 'md':
        return "px-6 py-3 text-sm";
      case 'lg':
        return "px-8 py-4 text-base";
      case 'xl':
        return "px-12 py-6 text-xl";
      default:
        return "px-6 py-3 text-sm";
    }
  };

  // Get appropriate icon based on CTA type and action
  const getIcon = () => {
    const iconClass = "w-4 h-4 transition-transform duration-300 group-hover:scale-110";
    
    switch (cta.type) {
      case 'community-cta':
        return <ArrowUpRight className={cn(iconClass, "group-hover:rotate-45")} />;
      case 'informational-cta':
        return <Info className={iconClass} />;
      case 'project-action':
        return <Eye className={iconClass} />;
      default:
        return null;
    }
  };

  // Get action indicator text and accessibility hints
  const getActionIndicator = () => {
    switch (cta.action) {
      case 'redirect-whatsapp':
        return {
          text: "Join Community",
          description: "Opens WhatsApp in a new tab",
          ariaLabel: `${cta.text} - Opens WhatsApp community in new tab`
        };
      case 'open-modal':
        return {
          text: "Learn More", 
          description: "Opens detailed information",
          ariaLabel: `${cta.text} - Opens detailed information modal`
        };
      case 'show-project-details':
        return {
          text: "View Details",
          description: "Shows project details",
          ariaLabel: `${cta.text} - Shows project details on this page`
        };
      case 'expand-content':
        return {
          text: "See More",
          description: "Expands content section", 
          ariaLabel: `${cta.text} - Expands content section`
        };
      default:
        return {
          text: cta.text,
          description: cta.text,
          ariaLabel: cta.text
        };
    }
  };

  const actionInfo = getActionIndicator();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        getTypeStyles(cta.type, cta.variant),
        getSizeStyles(cta.size),
        className
      )}
      onClick={onClick}
      type="button"
      aria-label={actionInfo.ariaLabel}
      title={actionInfo.description}
      {...props}
    >
      {/* Background animation for community CTAs */}
      {cta.type === 'community-cta' && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      )}
      
      {/* Subtle pulse for informational CTAs */}
      {cta.type === 'informational-cta' && (
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
      
      {/* Content */}
      <div className="relative z-10 flex items-center justify-center gap-2">
        {children || (
          <>
            {/* Icon positioning varies by CTA type */}
            {cta.type === 'informational-cta' && getIcon()}
            <span>{cta.text}</span>
            {cta.type !== 'informational-cta' && getIcon()}
          </>
        )}
        
        {/* Action indicator for external links */}
        {cta.type === 'community-cta' && (
          <span className="text-xs opacity-60 ml-1">↗</span>
        )}
      </div>
      
      {/* Screen reader info */}
      <span className="sr-only">{actionInfo.description}</span>
    </motion.button>
  );
};

// Specialized CTA component variations for common use cases
export const CommunityoCTA = ({ 
  text = "Join Community", 
  size = "lg", 
  variant = "primary",
  onRedirect,
  destination,
  fallbackContact,
  className,
  ctaId,
  component,
  ...props 
}: {
  text?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary';
  onRedirect?: () => void;
  destination?: string;
  fallbackContact?: string;
  className?: string;
  ctaId?: string;
  component?: string;
} & Omit<HTMLMotionProps<"button">, 'onClick'>) => {
  const cta: CTA = {
    id: ctaId || 'community-cta',
    type: 'community-cta',
    text,
    action: 'redirect-whatsapp',
    variant,
    size,
    destination: destination
  };

  const handleClick = () => {
    if (onRedirect) {
      onRedirect();
    } else {
      // Default behavior: redirect to WhatsApp with error handling and context
      handleCommunityRedirect(destination, fallbackContact, {
        ctaId: ctaId || cta.id,
        component: component
      });
    }
  };

  return (
    <CTAButton 
      cta={cta} 
      onClick={handleClick}
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <span>{text}</span>
      <MessageCircle className="w-4 h-4" />
      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
    </CTAButton>
  );
};

export const InformationalCTA = ({ 
  text = "Learn More", 
  size = "lg", 
  variant = "outline",
  onShowInfo,
  className,
  ...props 
}: {
  text?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'outline' | 'ghost';
  onShowInfo?: () => void;
  className?: string;
} & Omit<HTMLMotionProps<"button">, 'onClick'>) => {
  const cta: CTA = {
    id: 'informational-cta',
    type: 'informational-cta',
    text,
    action: 'open-modal',
    variant,
    size
  };

  return (
    <CTAButton 
      cta={cta} 
      onClick={onShowInfo}
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <Info className="w-4 h-4" />
      <span>{text}</span>
    </CTAButton>
  );
};

export const ProjectActionCTA = ({ 
  text = "View Project", 
  size = "sm", 
  variant = "ghost",
  onShowDetails,
  className,
  ...props 
}: {
  text?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'ghost' | 'outline';
  onShowDetails?: () => void;
  className?: string;
} & Omit<HTMLMotionProps<"button">, 'onClick'>) => {
  const cta: CTA = {
    id: 'project-action-cta',
    type: 'project-action',
    text,
    action: 'show-project-details',
    variant,
    size
  };

  return (
    <CTAButton 
      cta={cta} 
      onClick={onShowDetails}
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <Eye className="w-4 h-4" />
      <span>{text}</span>
    </CTAButton>
  );
};