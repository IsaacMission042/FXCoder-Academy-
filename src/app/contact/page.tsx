"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Phone, Mail, MapPin, Send, ArrowUpRight } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // In production, this would connect to Supabase or an API
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--primary)_0%,_transparent_40%)] opacity-10" />
        <div className="container-lux relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <span className="ux-label">Get In Touch</span>
            <h1 className="ux-headline text-7xl md:text-[10rem] mt-4">
              LET&apos;S<br />
              <span className="gold-gradient-text">CONNECT</span>
            </h1>
            <p className="ux-body max-w-2xl mt-12 text-xl md:text-2xl">
              Have questions about our programs or community? Reach out and we&apos;ll be happy to help.
              We typically respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-20">
        <div className="container-lux">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Phone className="w-7 h-7" />,
                title: "Phone",
                info: "+234 703 332 7515",
                action: "tel:+2347033327515",
                cta: "Call Us",
              },
              {
                icon: <Mail className="w-7 h-7" />,
                title: "Email",
                info: "fxcoderacademy@gmail.com",
                action: "mailto:fxcoderacademy@gmail.com",
                cta: "Send Email",
              },
              {
                icon: <MapPin className="w-7 h-7" />,
                title: "Community",
                info: "WhatsApp Community",
                action: "https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA",
                cta: "Join Now",
              },
            ].map((item, i) => (
              <motion.a
                key={item.title}
                href={item.action}
                target={item.title === "Community" ? "_blank" : undefined}
                rel={item.title === "Community" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-12 space-y-6 group hover:border-primary/20 transition-all duration-500 block"
              >
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                    {item.icon}
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bebas font-bold tracking-wider text-primary">{item.title}</h3>
                  <p className="ux-body text-base">{item.info}</p>
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-white/40 group-hover:text-primary transition-colors">
                  {item.cta} →
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-40 border-y border-white/5">
        <div className="container-lux">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <span className="ux-label">Send A Message</span>
                <h2 className="ux-headline text-6xl md:text-8xl">
                  WE&apos;RE<br />
                  <span className="text-white/60">LISTENING.</span>
                </h2>
              </div>
              <p className="ux-body text-xl leading-[2]">
                Whether you&apos;re curious about our programs, pricing, mentorship opportunities,
                or anything else — our team is ready to answer your questions.
              </p>
              <p className="ux-body text-xl leading-[2]">
                Fill out the form and we&apos;ll get back to you within 24 hours. For urgent inquiries,
                please call or message us directly on WhatsApp.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="glass-card p-12 md:p-16 space-y-10">
                <div className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-[0.3em] text-white/50 font-medium">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 pb-4 text-lg text-white placeholder-white/20 focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-[0.3em] text-white/50 font-medium">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 pb-4 text-lg text-white placeholder-white/20 focus:border-primary focus:outline-none transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-[0.3em] text-white/50 font-medium">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 pb-4 text-lg text-white placeholder-white/20 focus:border-primary focus:outline-none transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase tracking-[0.3em] text-white/50 font-medium">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 pb-4 text-lg text-white placeholder-white/20 focus:border-primary focus:outline-none transition-colors resize-none"
                      placeholder="Tell us more..."
                    />
                  </div>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-primary/10 border border-primary/20 p-8 text-center space-y-3"
                  >
                    <p className="text-primary text-2xl font-bebas tracking-wider">Message Sent!</p>
                    <p className="text-white/60 text-sm">We'll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <Button type="submit" size="xl" className="lux-button w-full flex items-center justify-center gap-4">
                    SEND MESSAGE
                    <Send className="w-5 h-5" />
                  </Button>
                )}
              </form>
            </motion.div>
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
