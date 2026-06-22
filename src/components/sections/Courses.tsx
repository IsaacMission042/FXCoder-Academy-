"use client";

import { motion } from "framer-motion";
import { Code, Palette, Megaphone, Zap, TrendingUp, Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

import React from "react";

const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA";

interface Program {
  title: string;
  icon: React.ReactNode;
  desc: string;
  skills: string[];
  projects: string[];
  outcome: string;
  duration: string;
  difficulty: string;
  trainingType: string;
  price: string;
  priceValue: string;
  color: string;
  image: string;
  mockup: string;
  enrollMessage: string;
}

const programs: Program[] = [
  {
    title: "Web Development",
    icon: <Code className="w-8 h-8 md:w-10 md:h-10" />,
    desc: "Learn how to build modern websites and web applications using industry-standard technologies. Master the full front-end stack from HTML to React and Next.js.",
    skills: ["HTML & CSS", "JavaScript ES6+", "React.js", "Next.js", "Tailwind CSS", "Git & GitHub"],
    projects: ["Portfolio Website", "Business Website", "Responsive Landing Page", "Modern Dashboard"],
    outcome: "Build real-world projects and prepare for freelancing, internships, and remote opportunities.",
    duration: "8 Weeks",
    difficulty: "Beginner Friendly",
    trainingType: "Live Training",
    price: "₦25,000",
    priceValue: "25000",
    color: "from-blue-500/20 to-cyan-500/20",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    mockup: "Laptop Dashboard",
    enrollMessage: "Hello FXCoder Academy,\n\nI would like to enroll in the Web Development Program (₦25,000).\n\nPlease provide the next steps.",
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="w-8 h-8 md:w-10 md:h-10" />,
    desc: "Design beautiful, user-centered digital interfaces. Learn to create professional wireframes, interactive prototypes, and design systems that clients love.",
    skills: ["Figma", "User Research", "Wireframing", "Prototyping", "Information Architecture", "Design Systems"],
    projects: ["Mobile App Design", "SaaS Dashboard", "Design System", "Brand Identity"],
    outcome: "Create a high-end design portfolio and start remote freelancing.",
    duration: "8 Weeks",
    difficulty: "Beginner Friendly",
    trainingType: "Project-Based",
    price: "₦20,000",
    priceValue: "20000",
    color: "from-purple-500/20 to-pink-500/20",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200",
    mockup: "Mobile App Wireframe",
    enrollMessage: "Hello FXCoder Academy,\n\nI would like to enroll in the UI/UX Design Program (₦20,000).\n\nPlease provide the next steps.",
  },
  {
    title: "Affiliate Marketing",
    icon: <Megaphone className="w-8 h-8 md:w-10 md:h-10" />,
    desc: "Learn how to build highly profitable digital marketing funnels, generate traffic, optimize conversions, and create passive income streams.",
    skills: ["Niche Research", "SEO & Blogging", "Email Marketing", "Sales Funnels", "Copywriting", "Paid Ads"],
    projects: ["Marketing Funnel", "Landing Page", "Email Sequence", "Content Strategy"],
    outcome: "Build scalable digital assets that generate automated affiliate income.",
    duration: "6 Weeks",
    difficulty: "Beginner Friendly",
    trainingType: "Live Implementation",
    price: "₦20,000",
    priceValue: "20000",
    color: "from-orange-500/20 to-red-500/20",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1200",
    mockup: "Analytics Funnel",
    enrollMessage: "Hello FXCoder Academy,\n\nI would like to enroll in the Affiliate Marketing Program (₦20,000).\n\nPlease provide the next steps.",
  },
  {
    title: "Amazon Influencer Program",
    icon: <Zap className="w-8 h-8 md:w-10 md:h-10" />,
    desc: "Unlock a consistent stream of passive revenue by creating simple shoppable product videos and optimizing Amazon's traffic to your storefront.",
    skills: ["Video Production", "Product Research", "Amazon SEO", "Content Optimization", "Conversion Triggers", "Brand Deals"],
    projects: ["Product Review Videos", "Creator Storefront", "Content Calendar", "Brand Kit"],
    outcome: "Monetize daily review videos and build a stable creator storefront.",
    duration: "4 Weeks",
    difficulty: "Beginner Friendly",
    trainingType: "Hands-on Workshop",
    price: "₦15,000",
    priceValue: "15000",
    color: "from-yellow-500/20 to-amber-500/20",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    mockup: "Creator Storefront",
    enrollMessage: "Hello FXCoder Academy,\n\nI would like to enroll in the Amazon Influencer Program (₦15,000).\n\nPlease provide the next steps.",
  },
  {
    title: "Forex Trading",
    icon: <TrendingUp className="w-8 h-8 md:w-10 md:h-10" />,
    desc: "Develop a professional trading mind. Master market structure, liquidity concepts, risk management, and trading psychology for funded accounts.",
    skills: ["Market Structure", "Risk Management", "Technical Analysis", "Liquidity Concepts", "Trading Psychology", "Backtesting"],
    projects: ["Trading Journal", "Strategy Backtest", "Risk Calculator", "Market Analysis"],
    outcome: "Acquire funded trading accounts and trade with professional discipline.",
    duration: "12 Weeks",
    difficulty: "All Levels",
    trainingType: "Daily Live Sessions",
    price: "₦30,000",
    priceValue: "30000",
    color: "from-green-500/20 to-emerald-500/20",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1200",
    mockup: "Trading Charts",
    enrollMessage: "Hello FXCoder Academy,\n\nI would like to enroll in the Forex Trading Program (₦30,000).\n\nPlease provide the next steps.",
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

        <div className="space-y-12 md:space-y-20">
          {programs.map((program, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
                className="glass-card rounded-[2rem] p-6 md:p-12 border border-white/5 relative overflow-hidden group flex flex-col lg:flex-row gap-8 lg:gap-16 items-stretch"
              >
                {/* Content Details Column */}
                <div className={`flex-1 flex flex-col justify-between space-y-6 order-2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  
                  {/* Top: Metadata tags, Icon & Title */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[9px] tracking-[0.2em] font-bold text-primary uppercase border border-primary/20 bg-primary/5 px-2.5 py-1 rounded-full">
                        {program.duration}
                      </span>
                      <span className="text-[9px] tracking-[0.2em] font-bold text-white/60 uppercase border border-white/10 bg-white/5 px-2.5 py-1 rounded-full">
                        {program.difficulty}
                      </span>
                      <span className="text-[9px] tracking-[0.2em] font-bold text-white/60 uppercase border border-white/10 bg-white/5 px-2.5 py-1 rounded-full">
                        {program.trainingType}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                      <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0">
                        {program.icon}
                      </div>
                      <h3 className="ux-headline text-2xl md:text-4xl lg:text-5xl text-white leading-tight">
                        {program.title}
                      </h3>
                    </div>
                  </div>

                  {/* Middle: Course Description & Skills Covered */}
                  <div className="space-y-6 flex-grow flex flex-col justify-center">
                    <p className="ux-body text-sm md:text-base text-white/60 font-light leading-relaxed">
                      {program.desc}
                    </p>

                    <div className="space-y-3">
                      <p className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-bold">Skills Covered</p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                        {program.skills.map((skill) => (
                          <div key={skill} className="flex items-center gap-2 text-white/80">
                            <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="font-poppins text-xs font-light tracking-wide">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Projects You'll Build */}
                    <div className="space-y-3">
                      <p className="text-[9px] uppercase tracking-[0.25em] text-white/40 font-bold">Projects You&apos;ll Build</p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                        {program.projects.map((project) => (
                          <div key={project} className="flex items-center gap-2 text-white/70">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                            <span className="font-poppins text-xs font-light tracking-wide">{project}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: The Promise (Outcome), Pricing & Enroll Button */}
                  <div className="space-y-6 pt-4 border-t border-white/5">
                    <div className="p-5 glass-card border-primary/25 w-full relative overflow-hidden group/promise rounded-xl">
                      <div className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover/promise:translate-x-0 transition-transform duration-700" />
                      <p className="relative z-10 text-[9px] uppercase tracking-[0.5em] text-primary italic font-bold">The Promise</p>
                      <p className="relative z-10 text-sm md:text-base font-medium leading-snug mt-1 text-white/95">{program.outcome}</p>
                    </div>

                    {/* Pricing & Enrollment */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                      <div className="flex-shrink-0">
                        <p className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold">Program Fee</p>
                        <p className="text-3xl md:text-4xl font-bebas font-bold gold-gradient-text tracking-wide mt-1">{program.price}</p>
                      </div>
                      <a
                        href={WHATSAPP_COMMUNITY}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:flex-1"
                      >
                        <Button size="lg" className="lux-button w-full lg:w-fit flex items-center justify-center gap-3">
                          Enroll Now
                          <ArrowUpRight className="w-5 h-5" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Mockup Image Column */}
                <div className={`flex-1 relative group w-full lg:w-[45%] shrink-0 flex items-center justify-center order-1 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  
                  {/* Decorative background glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${program.color} blur-[80px] md:blur-[120px] opacity-20 group-hover:opacity-40 transition-all duration-1000 scale-105 pointer-events-none`} />
                  
                  {/* The "Device" Mockup Frame */}
                  <div className="relative w-full glass-card overflow-hidden rounded-[2rem] aspect-[16/10] transform transition-all duration-1000 group-hover:scale-[1.02] group-hover:rotate-1">
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover grayscale-0 opacity-100 scale-100 md:grayscale md:opacity-40 md:group-hover:grayscale-0 md:group-hover:opacity-100 md:group-hover:scale-105 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    
                    {/* Badge Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                       <span className="bg-primary px-4 py-2 text-black text-[9px] uppercase tracking-[0.4em] font-bold shadow-2xl">
                          {program.mockup}
                       </span>
                       <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-xl group-hover:border-primary transition-colors shrink-0">
                          <span className="text-white group-hover:text-primary transition-colors text-sm">↗</span>
                       </div>
                    </div>
                  </div>

                  {/* Extra visual layer: Floating element */}
                  <div className="absolute -top-6 -right-6 w-32 h-32 border border-primary/10 rounded-full animate-pulse-slow hidden lg:block pointer-events-none" />
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
