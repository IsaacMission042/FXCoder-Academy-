"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { ProjectDetailModal } from "@/components/ui/ProjectDetailModal";
import { projectShowcases } from "@/data/projects";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

export const Projects = () => {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject = projectShowcases.find((p) => p.id === activeProjectId) ?? null;

  return (
    <section className="py-24 md:py-60 bg-black overflow-hidden viewport-safe">
      <div className="container-lux mobile-contained">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-40 gap-12">
          <div className="space-y-6">
            <span className="ux-label">Student Outcomes</span>
            <h2 className="ux-headline text-5xl md:text-9xl mobile-text-wrap">STUDENT<br /><span className="gold-gradient-text">LEGACY</span></h2>
          </div>
          <p className="ux-body max-w-md border-l border-primary/20 pl-8 mobile-text-wrap">
            These are real projects built by our students during training. Every project demonstrates market-ready skills and professional execution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mobile-grid-projects viewport-safe">
          {projectShowcases.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={index}
              onShowDetails={(id) => setActiveProjectId(id)}
            />
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 md:mt-32 space-y-8 mobile-contained"
        >
          <p className="ux-body max-w-2xl mx-auto mobile-text-wrap">
            Ready to start building projects like these? Join FXCoder Academy and create your own portfolio of professional work.
          </p>
          <Button 
            size="lg" 
            className="lux-button inline-flex items-center gap-3 mobile-interaction-zone"
            onClick={() => handleCommunityRedirect(WHATSAPP_COMMUNITY, 'fxcoderacademy@gmail.com', {
              ctaId: 'projects-start-building',
              component: 'ProjectsSection'
            })}
            style={{ minHeight: '48px', minWidth: '48px' }}
          >
            Start Building Projects Like These
              <ArrowUpRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>

      {/* Project Detail Modal — rendered at section root to avoid transform/overflow clipping */}
      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          isOpen={activeProjectId !== null}
          onClose={() => setActiveProjectId(null)}
        />
      )}
    </section>
  );
};
