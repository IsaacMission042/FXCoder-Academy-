"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Users, MessageCircle, Lightbulb, Bell, Handshake, ArrowUpRight } from "lucide-react";

const benefits = [
  { title: "Learning Support", desc: "Get instant help when you're stuck. Ask questions, get answers, and move forward faster.", icon: <Lightbulb className="w-7 h-7" /> },
  { title: "Networking", desc: "Connect with freelancers, developers, designers, marketers, and entrepreneurs across Africa.", icon: <Handshake className="w-7 h-7" /> },
  { title: "Mentorship", desc: "Access guidance from experienced professionals who have walked the path before you.", icon: <Users className="w-7 h-7" /> },
  { title: "Class Updates", desc: "Stay informed about new courses, live sessions, workshops, and academy announcements.", icon: <Bell className="w-7 h-7" /> },
  { title: "Collaboration", desc: "Find project partners, form teams, and build real products together as a community.", icon: <MessageCircle className="w-7 h-7" /> },
];

const stats = [
  { number: "500+", label: "Active Members" },
  { number: "24/7", label: "Community Access" },
  { number: "5", label: "Program Tracks" },
  { number: "∞", label: "Growth Potential" },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--primary)_0%,_transparent_40%)] opacity-10" />
        <div className="container-lux relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl"
          >
            <span className="ux-label">The Network</span>
            <h1 className="ux-headline text-7xl md:text-[10rem] mt-4">
              JOIN THE<br />
              <span className="gold-gradient-text">FXCODER</span><br />
              COMMUNITY
            </h1>
            <p className="ux-body max-w-2xl mt-12 text-xl md:text-2xl">
              Connect with fellow learners, ask questions, share your progress, receive updates,
              and grow together with a community that actually cares about your success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/5">
        <div className="container-lux">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="py-16 text-center border-b md:border-b-0 border-r border-white/5 last:border-r-0"
              >
                <div className="text-5xl md:text-6xl font-bebas font-bold gold-gradient-text">{stat.number}</div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mt-3">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Vibe */}
      <section className="py-40">
        <div className="container-lux">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <span className="ux-label">Why Join</span>
              <h2 className="ux-headline text-6xl md:text-8xl">
                MORE THAN A<br />
                <span className="text-white/60">GROUP CHAT.</span>
              </h2>
              <p className="ux-body text-xl leading-[2]">
                The FXCoder Community is where learning comes alive. It&apos;s not a passive
                forum — it&apos;s an active network of builders who share wins, troubleshoot together,
                and push each other to deliver their best work.
              </p>
              <p className="ux-body text-xl leading-[2]">
                Whether you&apos;re a day-one beginner or an advanced developer looking for peers,
                you&apos;ll find your place here. No judgement, no gatekeeping, just growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass-card p-16 space-y-10 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-[80px]" />
                <div className="relative z-10 space-y-8">
                  {/* Simulated Chat Bubbles */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400 shrink-0">AK</div>
                    <div className="glass-card p-5 max-w-xs">
                      <p className="text-sm text-white/80">Just finished my first Next.js project! Thanks for the feedback yesterday 🚀</p>
                      <span className="text-[10px] text-white/30 mt-2 block">Today at 2:34 PM</span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start justify-end">
                    <div className="glass-card p-5 max-w-xs border-primary/20">
                      <p className="text-sm text-white/80">Amazing progress! 💪 That hero section looks really clean. Ship it!</p>
                      <span className="text-[10px] text-white/30 mt-2 block">Today at 2:36 PM</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0">FX</div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs font-bold text-emerald-400 shrink-0">OM</div>
                    <div className="glass-card p-5 max-w-xs">
                      <p className="text-sm text-white/80">Can someone review my Figma prototype? Just joined the UI/UX track 🎨</p>
                      <span className="text-[10px] text-white/30 mt-2 block">Today at 2:41 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-40 border-y border-white/5">
        <div className="container-lux">
          <div className="text-center mb-24 space-y-6">
            <span className="ux-label">What You Get</span>
            <h2 className="ux-headline text-6xl md:text-8xl">COMMUNITY BENEFITS</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {benefits.map((item, i) => (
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

      {/* Join CTA */}
      <section className="py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_25%)] opacity-10" />
        <div className="container-lux text-center relative z-10 space-y-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="ux-headline text-7xl md:text-[10rem]">
              READY TO<br />
              <span className="gold-gradient-text">JOIN?</span>
            </h2>
            <p className="ux-body max-w-xl mx-auto text-xl">
              Tap the button below to join our WhatsApp community instantly. It&apos;s free, it&apos;s active, and it&apos;s waiting for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <a
              href="https://chat.whatsapp.com/KVLJEb6LlJW31ckGJ3DwGZ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="xl" className="lux-button text-lg px-16 py-8 flex items-center gap-4 mx-auto">
                JOIN WHATSAPP COMMUNITY
                <ArrowUpRight className="w-6 h-6" />
              </Button>
            </a>
          </motion.div>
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
