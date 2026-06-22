"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowUpRight, Clock, Target, Users, Briefcase, Star } from "lucide-react";
import { Course } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatPrice, getSkillsByCategory, calculateValueProposition } from "@/lib/utils";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";

interface LearnMoreModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

export const LearnMoreModal = ({ course, isOpen, onClose }: LearnMoreModalProps) => {
  const pricing = formatPrice(course.pricing);
  const valueProps = calculateValueProposition(course);
  const skillsByCategory = getSkillsByCategory(course.skills);
  
  // Handle ESC key press
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleEnrollNow = () => {
    handleCommunityRedirect(WHATSAPP_COMMUNITY, 'fxcoderacademy@gmail.com', {
      ctaId: `learn-more-modal-enroll-${course.id}`,
      component: 'LearnMoreModal'
    });
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="mobile-modal-container bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="mobile-modal-content bg-black border border-white/10 glass-card"
          >
            {/* Header */}
            <div className="sticky top-0 bg-black/95 backdrop-blur-xl border-b border-white/5 p-6 md:p-8 z-10">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="text-2xl md:text-3xl font-bold font-bebas text-primary tracking-wider">
                    {course.title} Program
                  </h2>
                  <p className="text-sm text-white/60 font-light">
                    Complete curriculum details and learning outcomes
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8 mobile-contained"
                 style={{ WebkitOverflowScrolling: 'touch' }}>
              
              {/* Program Overview */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Program Overview</h3>
                </div>
                <p className="text-white/70 leading-relaxed">
                  {course.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-xl mobile-contained"
                     style={{ minHeight: '44px' }}>
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-xs text-white/40 uppercase tracking-wider">Duration</p>
                    <p className="text-sm font-medium text-white">{course.duration.displayText}</p>
                  </div>
                  <div className="text-center">
                    <Users className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-xs text-white/40 uppercase tracking-wider">Projects</p>
                    <p className="text-sm font-medium text-white">{course.projects.length} Projects</p>
                  </div>
                  <div className="text-center">
                    <Target className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-xs text-white/40 uppercase tracking-wider">Skills</p>
                    <p className="text-sm font-medium text-white">{course.skills.length} Skills</p>
                  </div>
                  <div className="text-center">
                    <Star className="w-5 h-5 text-primary mx-auto mb-1" />
                    <p className="text-xs text-white/40 uppercase tracking-wider">Level</p>
                    <p className="text-sm font-medium text-white">{course.difficulty}</p>
                  </div>
                </div>
              </div>

              {/* Skills You'll Master */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Skills You'll Master</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                    <div key={category} className="space-y-3">
                      <h4 className="text-sm font-semibold text-primary uppercase tracking-wider capitalize">
                        {category.replace('-', ' ')} Skills
                      </h4>
                      <div className="space-y-2">
                        {categorySkills.map((skill) => (
                          <div key={skill.name} className="flex items-start gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-white">{skill.name}</p>
                              {skill.description && (
                                <p className="text-xs text-white/50 mt-1">{skill.description}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects You'll Build */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Projects You'll Build</h3>
                </div>
                <div className="grid gap-4">
                  {course.projects.map((project, index) => (
                    <div key={project.title} className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-wider font-bold">
                          {project.complexity}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
                      
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="text-xs px-2 py-1 bg-white/5 border border-white/10 text-white/70 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      {/* Learning Outcomes */}
                      <div className="space-y-2">
                        <p className="text-xs text-primary font-semibold uppercase tracking-wider">What You'll Learn</p>
                        <div className="grid gap-1">
                          {project.outcomes.map((outcome, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-white/70">
                              <span className="w-1 h-1 bg-primary rounded-full" />
                              {outcome}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Opportunities */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Career Opportunities</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {course.outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                      <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                      <div>
                        <p className="text-sm font-medium text-white">{outcome.description}</p>
                        <span className="text-xs text-primary uppercase tracking-wider font-semibold">
                          {outcome.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Community Learning Model */}
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-xl space-y-3">
                <h3 className="text-xl font-bold font-bebas text-primary tracking-wide">Community Learning Model</h3>
                <p className="text-white/80 leading-relaxed">
                  Join our WhatsApp community for {course.trainingType.toLowerCase()} sessions, instant feedback on your projects, 
                  and networking with fellow students. Our community-driven approach ensures you're never learning alone, 
                  with direct access to instructors and peer support throughout your journey.
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  {[
                    'Live Training Sessions',
                    'Instant Project Feedback',
                    'Peer Learning Network',
                    'Direct Instructor Access',
                    'Career Guidance'
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">
                      <Check className="w-3 h-3" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer - Pricing and CTA */}
            <div className="sticky bottom-0 bg-black/95 backdrop-blur-xl border-t border-white/5 p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Pricing */}
                <div className="text-center md:text-left">
                  <p className="text-xs uppercase tracking-wider text-white/40 mb-2">
                    {course.pricing.isLaunchActive ? course.pricing.launchLabel : 'Program Investment'}
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold font-bebas gold-gradient-text">
                      {pricing.launch}
                    </span>
                    {course.pricing.isLaunchActive && (
                      <span className="text-xl text-white/40 line-through font-bebas">
                        {pricing.regular}
                      </span>
                    )}
                  </div>
                  {course.pricing.isLaunchActive && (
                    <p className="text-sm text-green-400 font-medium mt-1">
                      Save {valueProps.formattedSavings} • Limited Time Offer
                    </p>
                  )}
                </div>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    onClick={onClose}
                    className="border-white/20 text-white/70 hover:bg-white/5"
                  >
                    Close Details
                  </Button>
                  <Button 
                    size="lg" 
                    onClick={handleEnrollNow}
                    className="lux-button flex items-center gap-3 px-8"
                  >
                    Enroll Now in Community
                    <ArrowUpRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};