"use client";

import { motion } from "framer-motion";
import { FounderProfile } from "@/types";

interface MissionVisionProps {
  founder: FounderProfile;
  className?: string;
}

export const MissionVision = ({ founder, className = "" }: MissionVisionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className={`${className}`}
    >
      {/* Mission & Vision Grid */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Mission */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="text-primary text-xl font-bold">M</span>
              </div>
              <h3 className="text-primary font-bebas tracking-[0.2em] text-2xl lg:text-3xl">MISSION</h3>
            </div>
            <p className="ux-body text-white/80 leading-relaxed">
              {founder.mission}
            </p>
          </div>
          
          {/* Mission Highlights */}
          <div className="space-y-3">
            <h4 className="text-white font-bebas tracking-[0.2em] text-lg">KEY FOCUS AREAS</h4>
            <div className="space-y-2">
              {[
                "Democratize digital skills access",
                "Community-driven learning approach",
                "Practical, real-world curriculum",
                "Financial independence pathways"
              ].map((focus, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-white/60 text-sm">{focus}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="text-primary text-xl font-bold">V</span>
              </div>
              <h3 className="text-primary font-bebas tracking-[0.2em] text-2xl lg:text-3xl">VISION</h3>
            </div>
            <p className="ux-body text-white/80 leading-relaxed">
              {founder.vision}
            </p>
          </div>

          {/* Vision Outcomes */}
          <div className="space-y-3">
            <h4 className="text-white font-bebas tracking-[0.2em] text-lg">FUTURE OUTCOMES</h4>
            <div className="space-y-2">
              {[
                "World-class skills accessibility",
                "Sustainable digital careers",
                "Background-independent opportunities",
                "Location-flexible learning"
              ].map((outcome, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-white/60 text-sm">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Community Learning Approach */}
      <div className="mt-16 pt-12 border-t border-white/10">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <span className="ux-label">Our Approach</span>
            <h3 className="ux-headline text-3xl md:text-5xl">
              Community-Driven <span className="gold-gradient-text">Learning</span>
            </h3>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                icon: "🤝",
                title: "Peer Support",
                description: "Learn alongside like-minded creators in our active WhatsApp community"
              },
              {
                icon: "🚀",
                title: "Real Projects",
                description: "Build actual portfolio pieces that employers and clients value"
              },
              {
                icon: "💬",
                title: "Instant Feedback",
                description: "Get immediate help and guidance from instructors and peers"
              },
              {
                icon: "🌟",
                title: "Career Growth",
                description: "Access opportunities for freelancing, remote work, and entrepreneurship"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4 p-6 glass-card"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="text-white font-bebas tracking-[0.2em] text-lg">{item.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};