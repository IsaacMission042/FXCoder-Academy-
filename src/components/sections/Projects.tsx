"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA";

const projects = [
  {
    title: "VILLA ROYALE",
    category: "Luxury Real Estate Platform",
    description: "A fully responsive real estate platform featuring property listings, agent profiles, and interactive property maps with modern UI.",
    student: "Alex Rivera",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
    badge: "Built During Training",
    outcome: "Students learn responsive design, API integration, component architecture, and modern deployment workflows.",
  },
  {
    title: "QUANTUM TRADE",
    category: "FinTech Trading Dashboard",
    description: "A professional trading analytics dashboard with real-time market data visualization, portfolio tracking, and risk management tools.",
    student: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200",
    skills: ["React", "JavaScript", "Tailwind CSS", "Chart.js", "API Integration"],
    badge: "Student Success Project",
    outcome: "Students master data visualization, state management, real-time updates, and professional dashboard design.",
  },
  {
    title: "MAISON LUXE",
    category: "Premium E-Commerce Platform",
    description: "A high-end e-commerce experience with product catalogs, shopping cart functionality, and a seamless checkout user experience.",
    student: "Marcus Thorne",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
    skills: ["Next.js", "React", "CSS", "Stripe Integration", "Vercel"],
    badge: "Academy Showcase Project",
    outcome: "Students learn e-commerce architecture, payment integration, product management, and conversion-focused UX design.",
  },
  {
    title: "LUMINA SOCIAL",
    category: "Influencer Brand Platform",
    description: "A content hub for influencers with storefront synchronization, content scheduling, and performance analytics.",
    student: "Elena Vance",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200",
    skills: ["React", "Content Strategy", "SEO", "Analytics", "Brand Design"],
    badge: "Built During Training",
    outcome: "Students learn content management systems, brand strategy, social media integration, and analytics tracking.",
  },
  {
    title: "FLOW OS",
    category: "SaaS Startup Website",
    description: "A modern SaaS landing page with dashboard previews, pricing engine, and lead generation forms optimized for conversion.",
    student: "David Park",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    skills: ["HTML", "CSS", "JavaScript", "Next.js", "Figma"],
    badge: "Student Success Project",
    outcome: "Students learn SaaS design patterns, conversion optimization, pricing page design, and startup web development.",
  },
];

export const Projects = () => {
  return (
    <section className="py-24 md:py-60 bg-black overflow-hidden">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-40 gap-12">
          <div className="space-y-6">
            <span className="ux-label">Student Outcomes</span>
            <h2 className="ux-headline text-5xl md:text-9xl">STUDENT<br /><span className="gold-gradient-text">LEGACY</span></h2>
          </div>
          <p className="ux-body max-w-md border-l border-primary/20 pl-8">
            These are real projects built by our students during training. Every project demonstrates market-ready skills and professional execution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group relative h-auto min-h-[700px] bg-[#0A0A0A] border border-white/5 overflow-hidden flex flex-col"
            >
              {/* Massive Preview Image */}
              <div className="relative h-[280px] shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-0 opacity-60 md:grayscale md:opacity-30 transition-all duration-1000 md:group-hover:grayscale-0 md:group-hover:opacity-60 md:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-transparent" />
                
                {/* Badge */}
                <div className="absolute top-6 left-6">
                  <span className="bg-primary/10 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest text-primary font-bold border border-primary/20">
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-between gap-6">
                {/* Title & Description */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-primary font-bebas tracking-[0.3em] text-sm">{project.category}</p>
                    <h3 className="text-3xl md:text-4xl font-bold font-bebas leading-[1.1]">{project.title}</h3>
                  </div>
                  <p className="text-white/50 text-sm font-light leading-relaxed">{project.description}</p>
                </div>

                {/* Skills Used */}
                <div className="space-y-3">
                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-bold">Skills Used</p>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map(skill => (
                      <span key={skill} className="text-[9px] uppercase tracking-[0.2em] bg-white/5 border border-white/10 px-3 py-1.5 text-white/60 hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Student Outcome */}
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-lg">
                  <p className="text-[9px] uppercase tracking-[0.25em] text-primary/60 font-bold mb-2">What Students Learn</p>
                  <p className="text-white/50 text-xs font-light leading-relaxed">{project.outcome}</p>
                </div>
                
                {/* Student Credit & CTA */}
                <div className="pt-4 flex justify-between items-center border-t border-white/5">
                  <div className="flex items-center gap-4">
                     <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">
                       {project.student.charAt(0)}
                     </div>
                     <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{project.student}</p>
                  </div>
                  <a
                    href={WHATSAPP_COMMUNITY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-primary transition-colors group/cta"
                  >
                    <span>See What You&apos;ll Build</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 md:mt-32 space-y-8"
        >
          <p className="ux-body max-w-2xl mx-auto">
            Ready to start building projects like these? Join FXCoder Academy and create your own portfolio of professional work.
          </p>
          <a href={WHATSAPP_COMMUNITY} target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="lux-button inline-flex items-center gap-3">
              Start Building Projects Like These
              <ArrowUpRight className="w-5 h-5" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
