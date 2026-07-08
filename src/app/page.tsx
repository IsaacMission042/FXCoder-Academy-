"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Courses } from "@/components/sections/Courses";
import { Projects } from "@/components/sections/Projects";
import { FounderSection } from "@/components/sections/FounderSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ArrowUpRight, Zap, Building2, Users, Target, Briefcase, BarChart } from "lucide-react";

const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <Navbar />

      <div className="relative z-10">
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        {/* SECTION 3: WHY CHOOSE US */}
        <section
          id="why"
          className="py-24 md:py-60 bg-black border-y border-white/5 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--primary)_0%,_transparent_20%)] opacity-10" />
          <div className="container-lux">
            <div className="text-center mb-32 space-y-6">
              <span className="ux-label">The Advantage</span>
              <h2 className="ux-headline">WHY FXCODER?</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                {
                  title: "Practical Learning",
                  desc: "No fluff. No filler. Just high-impact, project-based training.",
                  icon: <Zap className="w-7 h-7 text-primary" />,
                },
                {
                  title: "Real Projects",
                  desc: "Build platforms that rival Silicon Valley giants.",
                  icon: <Building2 className="w-7 h-7 text-primary" />,
                },
                {
                  title: "Community Support",
                  desc: "The power of 500+ builders at your fingertips.",
                  icon: <Users className="w-7 h-7 text-primary" />,
                },
                {
                  title: "Expert Mentorship",
                  desc: "Direct access to veterans who have built real careers.",
                  icon: <Target className="w-7 h-7 text-primary" />,
                },
                {
                  title: "Industry Relevant",
                  desc: "Skills the market is actually paying for today.",
                  icon: <Briefcase className="w-7 h-7 text-primary" />,
                },
                {
                  title: "Growth Engine",
                  desc: "We don't just teach skills; we build careers.",
                  icon: <BarChart className="w-7 h-7 text-primary" />,
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-12 space-y-8 group relative overflow-hidden hover:border-primary/30 transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                    {item.icon}
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-3xl font-bold font-bebas text-primary group-hover:tracking-widest transition-all duration-500">
                      {item.title}
                    </h4>
                    <p className="text-muted font-light leading-relaxed text-lg">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="h-px w-full bg-gradient-to-r from-primary/50 to-transparent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="courses">
          <Courses />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="founder">
          <FounderSection />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        {/* Community Section */}
        <section
          id="community"
          className="py-24 md:py-60 relative overflow-hidden bg-black"
        >
          <div className="container-lux grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <span className="ux-label">The Network</span>
                <h2 className="ux-headline">
                  JOIN THE <br />
                  <span className="gold-gradient-text">INNER CIRCLE</span>
                </h2>
              </div>
              <p className="ux-body">
                Connect with hundreds of like-minded creators. Share projects,
                get instant feedback, and participate in exclusive live workshop
                sessions.
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  "WhatsApp Community",
                  "Weekly Live Calls",
                  "Mentorship Hub",
                  "Networking Events",
                  "Peer Learning",
                ].map((item) => (
                  <div
                    key={item}
                    className="px-6 py-3 border border-white/10 glass-card text-[10px] uppercase tracking-widest font-bold"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="lux-button flex items-center gap-3 mt-4"
                >
                  Join Community
                  <ArrowUpRight className="w-5 h-5" />
                </Button>
              </a>
            </div>
            <div className="relative aspect-square glass-card rounded-full flex items-center justify-center p-20 animate-pulse-slow">
              <div className="text-center space-y-4">
                <span className="text-8xl md:text-9xl font-bebas gold-gradient-text">
                  <AnimatedCounter value={500} suffix="+" />
                </span>
                <p className="text-xs uppercase tracking-[0.6em] text-muted-foreground break-words">
                  Active Builders
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq">
          <FAQ />
        </section>

        {/* Final CTA */}
        <section className="py-24 md:py-60 relative overflow-hidden text-center bg-primary">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale mix-blend-overlay opacity-30" />
          </div>
          <div className="relative z-10 space-y-12 container mx-auto px-6">
            <h2 className="text-5xl md:text-[10rem] font-bebas leading-[0.85] text-black">
              READY TO <br />
              BUILD?
            </h2>
            <p className="max-w-2xl mx-auto text-xl md:text-3xl font-poppins font-light text-black/60 tracking-widest">
              YOUR FUTURE IN THE DIGITAL ECONOMY STARTS NOW.
            </p>
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="xl"
                className="bg-black text-white hover:bg-black/90 gap-3 hover:shadow-[0_0_40px_rgba(0,0,0,0.5)]"
              >
                JOIN FXCODER ACADEMY
                <ArrowUpRight className="w-6 h-6" />
              </Button>
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 md:py-32 bg-black border-t border-white/5 text-white">
          <div className="container-lux">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
              <span className="text-3xl font-bold font-bebas tracking-tighter">
                FXCODER<span className="text-primary italic">ACADEMY</span>
              </span>
              <div className="flex flex-wrap justify-center space-x-8 md:space-x-12 text-[10px] uppercase tracking-[0.4em] text-muted">
                <a
                  href="#courses"
                  className="hover:text-primary transition-colors"
                >
                  Programs
                </a>
                <a
                  href="#projects"
                  className="hover:text-primary transition-colors"
                >
                  Projects
                </a>
                <a
                  href="#testimonials"
                  className="hover:text-primary transition-colors"
                >
                  Testimonials
                </a>
                <a href="#faq" className="hover:text-primary transition-colors">
                  FAQ
                </a>
                <a
                  href={WHATSAPP_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Community
                </a>
              </div>
            </div>
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[9px] text-muted-foreground uppercase tracking-[0.5em]">
                &copy; 2026 FXCODER ACADEMY. ALL RIGHTS RESERVED.
              </p>
              <div className="flex space-x-8 text-[12px] text-muted uppercase tracking-[0.3em]">
                <a href="#" className="hover:text-white">
                  IG
                </a>
                <a href="#" className="hover:text-white">
                  TW
                </a>
                <a href="#" className="hover:text-white">
                  LI
                </a>
                <a href="#" className="hover:text-white">
                  YT
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
