"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export const About = () => {
  return (
    <section className="py-24 md:py-60 relative bg-black overflow-hidden">
      <div className="container-lux">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <span className="ux-label">Who We Are</span>
              <h2 className="ux-headline flex flex-col">
                <span className="text-white">WE DON&apos;T</span>
                <span className="text-white">JUST TEACH.</span>
                <span className="mt-2">
                  <span className="text-white/60">WE BUILD</span>
                  <br />
                  <span className="text-white">Creators.</span>
                </span>
              </h2>
            </div>

            <p className="ux-body tracking-wide">
              FXCoder Academy is more than an educational platform. It’s an
              innovation hub where theory meets execution. We believe the best
              way to learn technology is by building it.
            </p>

            <div className="grid grid-cols-2 gap-12 pt-8">
              <div className="space-y-2">
                <h4 className="text-5xl font-bebas text-primary">
                  <AnimatedCounter value={100} suffix="%" />
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-muted break-words">
                  Practical Learning
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-5xl font-bebas text-primary">
                  <AnimatedCounter value={500} suffix="+" />
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-muted break-words">
                  Active Builders
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Dynamic Media Cluster */}
            <div className="relative aspect-square">
              <div className="absolute top-0 right-0 w-2/3 aspect-video glass-card overflow-hidden z-20 transform -rotate-6 group border border-white/10">
                <img
                  src="https://i.pinimg.com/736x/a5/7e/d6/a57ed65d8d684412890a0201e5e2f12a.jpg"
                  className="w-full h-full object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-700"
                  alt="Nigerian developers collaborating"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-2/3 aspect-video glass-card overflow-hidden z-10 transform rotate-3 group border border-white/10">
                <img
                  src="https://i.pinimg.com/736x/5e/87/00/5e8700424201eb225c9a7dea4c3ec7f4.jpg"
                  className="w-full h-full object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-700"
                  alt="Nigerian female professional"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 aspect-square border border-primary/20 rounded-full animate-pulse-slow pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
