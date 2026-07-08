"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

export const Hero = () => {
  const handleExplorePrograms = () => {
    const target = document.querySelector("#courses");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-[calc(var(--spacing-nav-height)+var(--spacing-hero-gap))] viewport-safe">
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0 mobile-contained">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60 grayscale scale-110 mobile-media"
        >
          <source 
            src="https://cdn.pixabay.com/video/2021/04/12/70860-536965449_large.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] opacity-70" />
      </div>

      <div className="container-lux relative z-10 text-center flex-grow flex flex-col justify-center mobile-contained">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 md:space-y-12 mobile-spacing-md"
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 2, delay: 0.5 }}
            className="text-primary text-sm md:text-xl font-bebas cinematic-text"
          >
            FXCODER ACADEMY
          </motion.div>
          
          <div className="space-y-1 md:space-y-2 mobile-text-wrap">
            {["LEARN.", "BUILD.", "EARN."].map((text, i) => (
              <motion.h1
                key={text}
                initial={{ opacity: 0, y: 100, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 1.2, 
                  delay: 1 + (i * 0.2), 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className={`ux-headline text-[clamp(3rem,10vw+1rem,11rem)] ${
                  i === 2 ? "gold-gradient-text" : "text-white"
                }`}
              >
                {text}
              </motion.h1>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="max-w-3xl mx-auto text-muted text-base sm:text-lg md:text-2xl font-light tracking-[0.1em] opacity-80 mobile-text-wrap"
          >
            Digital Skills That Create Opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 pt-6 mobile-touch-spacing"
          >
            <Button 
              size="xl" 
              className="lux-button w-full sm:w-auto gap-3"
              onClick={() => handleCommunityRedirect(WHATSAPP_COMMUNITY, 'fxcoderacademy@gmail.com', {
                ctaId: 'hero-get-started',
                component: 'HeroSection'
              })}
            >
              Get Started
              <ArrowUpRight className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="w-full sm:w-auto gap-3"
              onClick={handleExplorePrograms}
            >
              Explore Programs
              <ChevronDown className="w-5 h-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Cinematic Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={handleExplorePrograms}
      >
        <span className="text-[10px] uppercase tracking-[0.8em] text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};
