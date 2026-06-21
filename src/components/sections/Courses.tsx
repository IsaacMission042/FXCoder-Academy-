"use client";

import { motion } from "framer-motion";
import { Code, Palette, Megaphone, Zap, Globe, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";

import React from "react";

interface Program {
  title: string;
  icon: React.ReactNode;
  desc: string;
  outcome: string;
  color: string;
  image: string;
  mockup: string;
}

const programs: Program[] = [
  {
    title: "Front-End Web Development",
    icon: <Code className="w-10 h-10" />,
    desc: "React, Next.js, and Modern Deployment.",
    outcome: "Build professional web applications.",
    color: "from-blue-500/20 to-cyan-500/20",
    image: "https://images.unsplash.com/phnomoto-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    mockup: "Laptop Dashboard",
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="w-10 h-10" />,
    desc: "Figma, Design Systems, and Prototyping.",
    outcome: "Create beautiful digital experiences.",
    color: "from-purple-500/20 to-pink-500/20",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200",
    mockup: "Mobile App Wireframe",
  },
  {
    title: "Affiliate Marketing",
    icon: <Megaphone className="w-10 h-10" />,
    desc: "Traffic, Content, and Conversion Optimization.",
    outcome: "Build scalable digital income channels.",
    color: "from-orange-500/20 to-red-500/20",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1200",
    mockup: "Analytics Funnel",
  },
  {
    title: "Amazon Influencer Program",
    icon: <Zap className="w-10 h-10" />,
    desc: "Content Creation and Audience Building.",
    outcome: "Monetize content and recommendations.",
    color: "from-yellow-500/20 to-amber-500/20",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    mockup: "Creator Storefront",
  },
  {
    title: "Forex Trading",
    icon: <TrendingUp className="w-10 h-10" />,
    desc: "Market Structure and Risk Management.",
    outcome: "Master analysis and discipline.",
    color: "from-green-500/20 to-emerald-500/20",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1200",
    mockup: "Trading Charts",
  },
];

export const Courses = () => {
  return (
    <section className="py-24 md:py-60 relative bg-black overflow-hidden">
      <div className="container-lux">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-32 space-y-6"
        >
          <span className="ux-label">The Programs</span>
          <h2 className="ux-headline text-4xl md:text-8xl">
            MASTER THE <br />
            <span className="gold-gradient-text">DIGITAL FRONTIER</span>
          </h2>
        </motion.div>

        <div className="space-y-24 md:space-y-48">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 md:gap-24 items-center`}
            >
              <div className="flex-1 space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-primary/10 text-primary rounded-2xl">{program.icon}</div>
                    <h3 className="ux-headline text-4xl md:text-7xl">{program.title}</h3>
                  </div>
                  <p className="ux-body">
                    {program.desc}
                  </p>
                </div>

                <div className="p-8 glass-card border-primary/20 max-w-sm space-y-4 relative overflow-hidden group">
                   <div className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700" />
                   <p className="relative z-10 text-[10px] uppercase tracking-[0.5em] text-primary italic font-bold">The Promise</p>
                   <p className="relative z-10 text-xl font-medium leading-tight">{program.outcome}</p>
                </div>

                <Button size="xl" className="lux-button">Apply for Pathway</Button>
              </div>

              <div className="flex-1 relative group">
                 {/* Decorative background glow */}
                 <div className={`absolute inset-0 bg-gradient-to-br ${program.color} blur-[120px] opacity-20 group-hover:opacity-40 transition-all duration-1000 scale-110`} />
                 
                 {/* The "Device" Mockup Frame */}
                 <div className="relative glass-card overflow-hidden rounded-[2rem] aspect-video transform transition-all duration-1000 group-hover:scale-[1.05] group-hover:rotate-1">
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover grayscale-0 opacity-100 scale-100 md:grayscale md:opacity-40 md:group-hover:grayscale-0 md:group-hover:opacity-100 md:group-hover:scale-110 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    
                    {/* Badge Overlay */}
                    <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                       <span className="bg-primary px-6 py-3 text-black text-[10px] uppercase tracking-[0.4em] font-bold shadow-2xl">
                          {program.mockup}
                       </span>
                       <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-xl group-hover:border-primary transition-colors">
                          <span className="text-white group-hover:text-primary transition-colors">↗</span>
                       </div>
                    </div>
                 </div>

                 {/* Extra visual layer: Floating element */}
                 <div className="absolute -top-10 -right-10 w-40 h-40 border border-primary/10 rounded-full animate-pulse-slow hidden lg:block" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
