"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "FXCoder didn't just teach me how to code; they taught me how to think like a founder. Within 4 months, I launched my own SaaS and quit my 9-5.",
    author: "James K.",
    role: "Full-Stack Developer",
    transformation: "Warehouse Worker → Senior Dev",
    image: "https://images.unsplash.com/photo-1531384441138-2336e154f202?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "The mentorship at FXCoder is world-class. They guided me through the UI/UX world with such precision that I landed a Silicon Valley role remotely.",
    author: "Elena M.",
    role: "Product Designer",
    transformation: "Student → UI/UX Lead",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=200",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 md:py-60 relative overflow-hidden bg-black">
      <div className="container-lux">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
          <div className="space-y-12">
            <span className="ux-label">Success Stories</span>
            <h2 className="ux-headline text-5xl md:text-9xl">VOICES OF<br /><span className="gold-gradient-text">TRIUMPH</span></h2>
            <div className="relative aspect-video glass-card overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale opacity-30" 
                alt="Community"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-xl flex items-center justify-center border border-primary/50 animate-pulse">
                     <span className="text-primary">▶</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-12">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-card p-8 md:p-12 space-y-10 group"
              >
                <div className="flex items-center gap-6">
                   <img src={t.image} className="w-20 h-20 rounded-2xl object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-700" alt={t.author} />
                   <div>
                      <h4 className="text-3xl font-bold font-bebas text-primary tracking-wider">{t.author}</h4>
                      <p className="text-[10px] uppercase tracking-widest text-muted">{t.role}</p>
                   </div>
                </div>

                <p className="text-xl md:text-2xl font-light italic leading-relaxed text-white/90 relative ml-4 md:ml-0">
                  <span className="absolute -top-6 -left-4 md:-top-10 md:-left-6 text-5xl md:text-7xl text-primary/10 font-serif">“</span>
                  {t.quote}
                </p>

                <div className="pt-8 border-t border-white/10 flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-primary font-bold">The Shift</p>
                    <p className="text-sm font-medium bg-white/5 px-4 py-1 rounded-full border border-white/10">{t.transformation}</p>
                  </div>
                  <div className="text-right opacity-30 group-hover:opacity-100 transition-opacity">
                     <span className="text-[10px] uppercase tracking-[0.5em]">Verified Success</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
