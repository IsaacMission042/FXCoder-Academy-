"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, ArrowUpRight } from "lucide-react";
import { ProjectShowcase as ProjectShowcaseType } from "@/types";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { ProjectActionCTA } from "@/components/ui/CTAButton";
import { handleProjectAction } from "@/lib/ctaHandlers";

interface ProjectShowcaseProps {
  project: ProjectShowcaseType;
  index: number;
}

export const ProjectShowcase = ({ project, index }: ProjectShowcaseProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getBadgeColor = () => {
    switch (project.badge) {
      case 'Academy Showcase Project':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'Instructor Project':
        return 'bg-blue-500/10 text-blue-400 border-blue-400/20';
      case 'Built During Training':
        return 'bg-green-500/10 text-green-400 border-green-400/20';
      case 'Student Success Project':
        return 'bg-purple-500/10 text-purple-400 border-purple-400/20';
      default:
        return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  const handleViewProject = () => {
    handleProjectAction(project.id, () => setIsModalOpen(true));
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl overflow-hidden group cursor-pointer mobile-contained mobile-interaction-zone viewport-safe"
        onClick={handleViewProject}
        style={{ minHeight: '48px' }} // Ensure adequate touch target size
      >
        {/* Project Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-black to-gray-900 mobile-contained viewport-safe">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 mobile-media"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          
          {/* Badge */}
          <div className="absolute top-3 md:top-4 left-3 md:left-4 mobile-safe-padding">
            <span className={`text-xs px-2.5 md:px-3 py-1 rounded-full border font-semibold mobile-interaction-zone ${getBadgeColor()}`}
                  style={{ minHeight: '32px', minWidth: '32px' }}>
              {project.badge}
            </span>
          </div>

          {/* View Button */}
          <div className="absolute top-3 md:top-4 right-3 md:right-4 opacity-0 group-hover:opacity-100 transition-opacity mobile-safe-padding">
            <div className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center mobile-interaction-zone"
                 style={{ minHeight: '48px', minWidth: '48px' }}>
              <Eye className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Technology Stack */}
          <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 right-3 md:right-4 mobile-contained mobile-safe-padding">
            <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 mobile-touch-spacing">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 bg-black/50 backdrop-blur-sm text-white/80 rounded mobile-text-wrap"
                  style={{ minHeight: '28px' }}
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="text-xs px-2 py-1 bg-black/50 backdrop-blur-sm text-white/60 rounded mobile-text-wrap"
                      style={{ minHeight: '28px' }}>
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="p-4 md:p-6 space-y-3 md:space-y-4 mobile-contained viewport-safe">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-primary transition-colors mobile-text-wrap">
                {project.title}
              </h3>
              <p className="text-sm text-primary/60 uppercase tracking-wider font-semibold mobile-text-wrap">
                {project.category}
              </p>
            </div>
            <ProjectActionCTA
              text="View Details"
              size="sm"
              variant="ghost"
              onShowDetails={handleViewProject}
              className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mobile-interaction-zone"
              style={{ minHeight: '48px', minWidth: '48px' }}
            />
          </div>

          <p className="text-white/70 text-sm leading-relaxed mobile-text-wrap">
            {project.description}
          </p>

          {/* Attribution */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-3 border-t border-white/5 gap-2 mobile-touch-spacing">
            <p className="text-xs text-white/50 mobile-text-wrap">
              {project.attribution}
            </p>
            {project.courseConnection && (
              <p className="text-xs text-primary mobile-text-wrap">
                Relates to: {project.courseConnection}
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={project}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};