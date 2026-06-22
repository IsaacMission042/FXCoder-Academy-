"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code, Target, ArrowUpRight } from "lucide-react";
import { ProjectShowcase } from "@/types";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";

interface ProjectDetailModalProps {
  project: ProjectShowcase;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  // Handle ESC key press and body scroll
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

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleLearnMore = () => {
    // This is an informational modal - no WhatsApp redirection per requirements 1.3, 3.3
    // Instead, we can show additional course information or close the modal
    onClose();
  };

  const getBadgeColor = () => {
    switch (project.projectType) {
      case 'academy-showcase':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'instructor-project':
        return 'bg-blue-400/20 text-blue-400 border-blue-400/30';
      case 'student-project':
        return 'bg-green-400/20 text-green-400 border-green-400/30';
      default:
        return 'bg-white/10 text-white/70 border-white/20';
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
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full border font-bold uppercase tracking-wider ${getBadgeColor()}`}>
                      {project.badge}
                    </span>
                    {project.courseConnection && (
                      <span className="text-xs px-3 py-1 bg-white/5 text-white/60 rounded-full border border-white/10 uppercase tracking-wider">
                        {project.courseConnection}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold font-bebas text-white tracking-wider">
                    {project.title}
                  </h2>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">
                    {project.category}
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
            <div className="overflow-y-auto max-h-[calc(90vh-140px)] mobile-contained"
                 style={{ WebkitOverflowScrolling: 'touch' }}>
              
              {/* Hero Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                {/* Attribution Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="space-y-2">
                    <p className="text-xs text-white/60 uppercase tracking-wider">Created by</p>
                    <p className="text-lg font-semibold text-primary">{project.attribution}</p>
                  </div>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:border-primary hover:bg-primary/10 transition-all group"
                    >
                      <ExternalLink className="w-5 h-5 text-white group-hover:text-primary" />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-8">
                
                {/* Project Description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Project Overview</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed text-base">
                    {project.description}
                  </p>
                </div>

                {/* Technologies Used */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Technologies & Tools</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech) => (
                      <div key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white/80 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all">
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Learning Outcomes */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold font-bebas text-white tracking-wide">What Students Learn</h3>
                  </div>
                  <div className="space-y-3">
                    {project.learningOutcomes.map((outcome, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                        <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                        <p className="text-white/80 leading-relaxed">{outcome}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Course Connection (if applicable) */}
                {project.courseConnection && (
                  <div className="p-6 bg-primary/5 border border-primary/20 rounded-xl space-y-3">
                    <h3 className="text-lg font-bold font-bebas text-primary tracking-wide">
                      Part of {project.courseConnection} Course
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      This project demonstrates the kind of real-world applications students build in the {project.courseConnection} program. 
                      Students work on similar projects to develop practical skills and build a professional portfolio.
                    </p>
                  </div>
                )}

                {/* Educational Value */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold font-bebas text-white tracking-wide">Educational Value</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                      <h4 className="text-primary font-semibold mb-2">Skill Development</h4>
                      <p className="text-white/70 text-sm">
                        Students learn by building similar projects, gaining hands-on experience with real-world development challenges.
                      </p>
                    </div>
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                      <h4 className="text-primary font-semibold mb-2">Portfolio Building</h4>
                      <p className="text-white/70 text-sm">
                        Projects like this become part of students' professional portfolios, demonstrating their capabilities to potential clients and employers.
                      </p>
                    </div>
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                      <h4 className="text-primary font-semibold mb-2">Industry Standards</h4>
                      <p className="text-white/70 text-sm">
                        All projects follow current industry best practices and use technologies that are in demand in today's job market.
                      </p>
                    </div>
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                      <h4 className="text-primary font-semibold mb-2">Practical Application</h4>
                      <p className="text-white/70 text-sm">
                        Students don't just learn concepts - they apply them in projects that solve real problems and create tangible value.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer - Call to Action */}
            <div className="sticky bottom-0 bg-black/95 backdrop-blur-xl border-t border-white/5 p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h3 className="text-lg font-bold text-white mb-2">Interested in Learning These Skills?</h3>
                  <p className="text-white/60 text-sm">
                    This project showcases the practical skills and technologies taught in our courses. Explore related courses to start building projects like this.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    onClick={onClose}
                    className="border-white/20 text-white/70 hover:bg-white/5"
                  >
                    Close Project
                  </Button>
                  {project.courseConnection && (
                    <Button 
                      size="lg" 
                      onClick={onClose}
                      className="lux-button flex items-center gap-3 px-8"
                    >
                      Explore {project.courseConnection} Course
                      <ArrowUpRight className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};