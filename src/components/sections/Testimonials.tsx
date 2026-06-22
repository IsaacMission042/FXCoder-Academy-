"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Users, TrendingUp, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

const foundingBenefits = [
  {
    icon: <Award className="w-8 h-8" />,
    title: "Pioneer Status",
    description: "Be recognized as a founding member of FXCoder Academy with exclusive lifetime benefits."
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Launch Pricing",
    description: "Lock in founding member pricing: ₦5,000 vs. regular ₦15,000 (67% savings)."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Direct Access",
    description: "Personal mentorship and direct communication with the founder and core team."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Shape the Future",
    description: "Your feedback directly influences academy growth, curriculum, and community culture."
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 md:py-60 relative overflow-hidden bg-black viewport-safe">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_40%)] opacity-5" />
      
      <div className="container-lux mobile-contained">
        <div className="text-center mb-16 md:mb-32 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="ux-label">Join the Foundation</span>
            <h2 className="ux-headline text-4xl md:text-8xl mobile-text-wrap">
              FOUNDING<br />
              <span className="gold-gradient-text">COHORT</span>
            </h2>
            <p className="ux-body max-w-3xl mx-auto mobile-text-wrap">
              You're not just joining a course—you're becoming part of FXCoder Academy's founding story. 
              As a founding member, you'll help shape the future of digital education while enjoying 
              exclusive benefits that future students won't have access to.
            </p>
          </motion.div>

          {/* Founding Member Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-4 glass-card px-8 py-4 border border-primary/20 mobile-contained"
          >
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
            <span className="text-primary font-bebas tracking-[0.3em] text-lg mobile-text-wrap">FOUNDING MEMBER OPPORTUNITY</span>
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
          </motion.div>
        </div>

        {/* Founding Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16 md:mb-24 mobile-grid">
          {foundingBenefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 space-y-6 text-center group hover:border-primary/30 transition-all duration-500 mobile-contained mobile-interaction-zone"
              style={{ minHeight: '200px' }}
            >
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                {benefit.icon}
              </div>
              <div className="space-y-3">
                <h4 className="text-xl font-bold font-bebas text-primary tracking-wider mobile-text-wrap">{benefit.title}</h4>
                <p className="text-white/70 text-sm leading-relaxed mobile-text-wrap">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20 space-y-8 mobile-contained"
        >
          <div className="grid sm:grid-cols-3 gap-8 md:gap-12 mobile-grid">
            <div className="space-y-2">
              <div className="text-5xl md:text-6xl font-bold font-bebas gold-gradient-text">500+</div>
              <div className="text-xs uppercase tracking-widest text-white/60 mobile-text-wrap">Community Members</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl md:text-6xl font-bold font-bebas gold-gradient-text">5</div>
              <div className="text-xs uppercase tracking-widest text-white/60 mobile-text-wrap">Launch Programs</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl md:text-6xl font-bold font-bebas gold-gradient-text">67%</div>
              <div className="text-xs uppercase tracking-widest text-white/60 mobile-text-wrap">Founding Savings</div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-8 mobile-contained"
        >
          <div className="space-y-4">
            <h3 className="text-3xl md:text-5xl font-bold font-bebas text-primary mobile-text-wrap">
              Ready to be a Founding Member?
            </h3>
            <p className="ux-body max-w-2xl mx-auto mobile-text-wrap">
              Join FXCoder Academy today and become part of our founding story. 
              Help us build the future of digital education while securing your spot at founding member pricing.
            </p>
          </div>
          
          <div className="space-y-4">
            <Button 
              size="xl" 
              className="lux-button inline-flex items-center gap-3 mobile-interaction-zone"
              onClick={() => handleCommunityRedirect(WHATSAPP_COMMUNITY, 'fxcoderacademy@gmail.com', {
                ctaId: 'testimonials-join-founding-cohort',
                component: 'TestimonialsSection'
              })}
              style={{ minHeight: '48px', minWidth: '48px' }}
            >
              Join Founding Cohort
                <ArrowUpRight className="w-6 h-6" />
            </Button>
            <p className="text-xs text-white/50 mobile-text-wrap">
              Limited time founding member pricing • Join 500+ builders
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};