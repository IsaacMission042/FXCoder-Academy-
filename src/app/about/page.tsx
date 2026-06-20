"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Code, Palette, Megaphone, Zap, TrendingUp, Users, BookOpen, Target, Lightbulb, Heart, Award } from "lucide-react";
import Link from "next/link";

const programs = [
  { name: "Front-End Web Development", icon: <Code className="w-6 h-6" />, desc: "React, Next.js, and modern deployment pipelines." },
  { name: "UI/UX Design", icon: <Palette className="w-6 h-6" />, desc: "Figma, design systems, and user-centered prototyping." },
  { name: "Affiliate Marketing", icon: <Megaphone className="w-6 h-6" />, desc: "Traffic generation, content strategy, and conversion optimization." },
  { name: "Amazon Influencer Program", icon: <Zap className="w-6 h-6" />, desc: "Content creation, storefront setup, and audience monetization." },
  { name: "Forex Trading", icon: <TrendingUp className="w-6 h-6" />, desc: "Market structure, technical analysis, and disciplined risk management." },
];

const advantages = [
  { title: "Practical Learning", icon: <BookOpen className="w-7 h-7" />, desc: "Every lesson leads to something you can build, show, or sell. No theory without execution." },
  { title: "Real Projects", icon: <Target className="w-7 h-7" />, desc: "You graduate with a portfolio of production-ready work — not certificates that collect dust." },
  { title: "Community Support", icon: <Users className="w-7 h-7" />, desc: "Join 500+ active builders who support, challenge, and accelerate each other daily." },
  { title: "Expert Mentorship", icon: <Lightbulb className="w-7 h-7" />, desc: "Direct access to industry professionals who have built real careers and businesses." },
  { title: "Industry-Relevant Skills", icon: <Award className="w-7 h-7" />, desc: "We teach what the market is paying for right now — not outdated syllabi from 5 years ago." },
  { title: "Beginner Friendly", icon: <Heart className="w-7 h-7" />, desc: "No prerequisites, no gatekeeping. If you can commit, we can help you transform." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-48 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--primary)_0%,_transparent_40%)] opacity-10" />
        <div className="container-lux relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <span className="ux-label">Who We Are</span>
            <h1 className="ux-headline text-7xl md:text-[10rem] mt-4">
              <span className="text-white">FXCODER</span><br />
              <span className="gold-gradient-text">ACADEMY</span>
            </h1>
            <p className="ux-body max-w-2xl mt-12 text-xl md:text-2xl">
              A modern digital skills academy dedicated to helping individuals learn practical skills
              that can create opportunities in today's digital economy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-40 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_30%)] opacity-5" />
        <div className="container-lux relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <span className="ux-label">Our Mission</span>
              <div className="space-y-2">
                {["LEARN.", "BUILD.", "EARN."].map((word, i) => (
                  <motion.div
                    key={word}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: i * 0.15 }}
                    viewport={{ once: true }}
                    className={`ux-headline text-7xl md:text-9xl ${i === 2 ? "gold-gradient-text" : "text-white"}`}
                  >
                    {word}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <p className="ux-body text-xl leading-[2]">
                We believe that the best way to learn technology is by building with it.
                FXCoder Academy focuses on practical education, hands-on learning,
                mentorship, and real-world application.
              </p>
              <p className="ux-body text-xl leading-[2]">
                We don&apos;t just hand you resources and wish you luck.
                We guide you through structured programs, connect you with mentors who
                have done the work, and surround you with a community that holds you accountable.
              </p>
              <div className="pt-4">
                <div className="h-px w-32 bg-gradient-to-r from-primary to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-40">
        <div className="container-lux">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-10"
          >
            <span className="ux-label">Our Vision</span>
            <h2 className="ux-headline text-5xl md:text-7xl">
              TO BUILD A COMMUNITY OF SKILLED DIGITAL PROFESSIONALS CAPABLE OF CREATING
              <span className="gold-gradient-text"> OPPORTUNITIES</span> FOR THEMSELVES AND OTHERS.
            </h2>
            <div className="pt-6 flex justify-center">
              <div className="h-px w-48 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Teach */}
      <section className="py-40 border-y border-white/5">
        <div className="container-lux">
          <div className="text-center mb-24 space-y-6">
            <span className="ux-label">What We Teach</span>
            <h2 className="ux-headline text-6xl md:text-8xl">OUR PROGRAMS</h2>
          </div>

          <div className="space-y-6">
            {programs.map((program, i) => (
              <motion.div
                key={program.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="glass-card p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center gap-8 group hover:border-primary/20 transition-all duration-500"
              >
                <div className="p-4 bg-primary/10 text-primary rounded-2xl shrink-0 group-hover:bg-primary/20 transition-all">
                  {program.icon}
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-3xl md:text-4xl font-bebas font-bold tracking-wide">{program.name}</h3>
                  <p className="ux-body">{program.desc}</p>
                </div>
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shrink-0">
                  <span className="text-primary">→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-40">
        <div className="container-lux">
          <div className="text-center mb-24 space-y-6">
            <span className="ux-label">The Advantage</span>
            <h2 className="ux-headline text-6xl md:text-8xl">
              WHY <span className="gold-gradient-text">FXCODER?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {advantages.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="glass-card p-12 space-y-8 group relative overflow-hidden"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold font-bebas text-primary tracking-wider">{item.title}</h4>
                  <p className="ux-body text-base">{item.desc}</p>
                </div>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-primary/0 group-hover:w-full transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 border-t border-white/5">
        <div className="container-lux text-center space-y-12">
          <h2 className="ux-headline text-6xl md:text-8xl">READY TO START?</h2>
          <p className="ux-body max-w-2xl mx-auto">
            Whether you&apos;re a complete beginner or looking to level up, FXCoder Academy has a pathway designed for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-4">
            <Link href="/courses">
              <Button size="xl" className="lux-button">Explore Programs</Button>
            </Link>
            <Link href="/community">
              <Button variant="outline" size="xl" className="border-white/20 hover:border-primary">Join Community</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/5">
        <div className="container-lux text-center">
          <span className="text-2xl font-bold font-bebas tracking-tighter">
            FXCODER<span className="text-primary italic">ACADEMY</span>
          </span>
          <p className="text-[9px] text-muted-foreground uppercase tracking-[0.5em] mt-6">
            &copy; 2026 FXCODER ACADEMY. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
