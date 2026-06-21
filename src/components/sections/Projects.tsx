"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "VILLA ROYALE",
    category: "Luxury Real Estate Platform",
    student: "Alex Rivera",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
    features: ["Property Listings", "Agent Dashboard", "Interactive Maps"],
  },
  {
    title: "QUANTUM TRADE",
    category: "FinTech Trading Dashboard",
    student: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=1200",
    features: ["Trading Analytics", "Market Data", "Portfolio Tracking"],
  },
  {
    title: "MAISON LUXE",
    category: "Premium E-Commerce Platform",
    student: "Marcus Thorne",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
    features: ["Product Catalog", "Shopping Cart", "Checkout UX"],
  },
  {
    title: "LUMINA SOCIAL",
    category: "Influencer Brand Platform",
    student: "Elena Vance",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200",
    features: ["Content Hub", "Storefront Sync", "Analytics"],
  },
  {
    title: "FLOW OS",
    category: "SaaS Startup Website",
    student: "David Park",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    features: ["Dashboard Preview", "Pricing Engine", "Lead Gen"],
  },
];

export const Projects = () => {
  return (
    <section className="py-24 md:py-60 bg-black overflow-hidden">
      <div className="container-lux">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-40 gap-12">
          <div className="space-y-6">
            <span className="ux-label">Hall of Fame</span>
            <h2 className="ux-headline text-5xl md:text-9xl">STUDENT<br /><span className="gold-gradient-text">LEGACY</span></h2>
          </div>
          <p className="ux-body max-w-md border-l border-primary/20 pl-8">
            Experience the caliber of work produced by our elite graduates. These aren't just projects; they are market-ready solutions.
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
              className="group relative h-[700px] bg-[#0A0A0A] border border-white/5 overflow-hidden"
            >
              {/* Massive Preview Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-0 opacity-60 md:grayscale md:opacity-30 transition-all duration-1000 md:group-hover:grayscale-0 md:group-hover:opacity-60 md:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Functional Overlay */}
              <div className="absolute inset-0 z-10 p-12 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="bg-primary/10 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest text-primary font-bold border border-primary/20">
                    Live Preview
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-white">↗</span>
                  </div>
                </div>

                <div className="space-y-8 transform transition-all duration-700 group-hover:translate-y-[-20px]">
                  <div className="space-y-3">
                    <p className="text-primary font-bebas tracking-[0.3em] text-sm">{project.category}</p>
                    <h3 className="text-4xl md:text-6xl font-bold font-bebas leading-[1.1]">{project.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {project.features.map(feature => (
                      <span key={feature} className="text-[9px] uppercase tracking-[0.3em] bg-white/5 border border-white/10 px-4 py-2 hover:bg-primary/20 transition-colors">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="pt-8 flex justify-between items-center border-t border-white/5">
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">
                         {project.student.charAt(0)}
                       </div>
                       <p className="text-[10px] uppercase tracking-[0.2em] text-muted">{project.student}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Depth Layer */}
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
