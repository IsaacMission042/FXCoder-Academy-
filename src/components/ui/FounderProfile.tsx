"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CommunityoCTA } from "@/components/ui/CTAButton";
import { FounderProfile as FounderProfileType } from "@/types";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";

interface FounderProfileProps {
  founder: FounderProfileType;
  className?: string;
}

export const FounderProfile = ({ founder, className = "" }: FounderProfileProps) => {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mobile-grid viewport-safe mobile-contained ${className}`}>
      {/* Founder Image */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative aspect-square overflow-hidden glass-card mobile-contained"
      >
        <img
          src={founder.imageUrl}
          alt={founder.name}
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 mobile-media"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Founder Badge */}
        <div className="absolute top-8 left-8 mobile-safe-padding">
          <span className="bg-primary/10 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest text-primary font-bold border border-primary/20 mobile-interaction-zone mobile-text-wrap"
                style={{ minHeight: '36px' }}>
            {founder.title}
          </span>
        </div>
      </motion.div>

      {/* Founder Content */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="space-y-12 mobile-contained"
      >
        {/* Header */}
        <div className="space-y-6">
          <span className="ux-label">Meet the Founder</span>
          <h2 className="ux-headline text-4xl md:text-7xl mobile-text-wrap">
            {founder.name.split(' ').map((name: string, index: number) => (
              <span key={index}>
                {index === 0 ? name : <span className="gold-gradient-text">{name}</span>}
                {index < founder.name.split(' ').length - 1 && <br />}
              </span>
            ))}
          </h2>
          <p className="text-primary font-bebas tracking-[0.2em] text-xl mobile-text-wrap">{founder.title}</p>
        </div>

        {/* Founder Story */}
        <div className="space-y-6">
          <p className="ux-body leading-relaxed mobile-text-wrap">{founder.story}</p>
        </div>

        {/* Achievements */}
        <div className="space-y-4">
          <h4 className="text-primary font-bebas tracking-[0.2em] text-lg mobile-text-wrap">ACHIEVEMENTS</h4>
          <div className="grid grid-cols-1 gap-4 mobile-grid">
            {founder.achievements.map((achievement: string, index: number) => (
              <div key={index} className="flex items-center gap-3 mobile-touch-spacing">
                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                <span className="text-white/70 text-sm mobile-text-wrap">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Community CTA */}
        <div className="pt-8 border-t border-white/10">
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-2xl font-bold font-bebas text-white mobile-text-wrap">Ready to Join Our Community?</h4>
              <p className="text-white/60 text-sm mobile-text-wrap">
                Connect directly with me and our community of builders. Get personalized guidance and 
                support on your digital skills journey.
              </p>
            </div>
            
            <CommunityoCTA
              text="Join FXCoder Community"
              size="lg"
              variant="primary"
              onRedirect={() => handleCommunityRedirect(founder.communityLink, 'fxcoderacademy@gmail.com', {
                ctaId: 'founder-join-community',
                component: 'FounderProfile'
              })}
              ctaId="founder-join-community"
              component="FounderProfile"
              className="mobile-interaction-zone"
              style={{ minHeight: '48px', minWidth: '48px' }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};