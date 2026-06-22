"use client";

import { FounderProfile } from "@/components/ui/FounderProfile";
import { MissionVision } from "@/components/ui/MissionVision";
import { founderProfile } from "@/data/founder";

export const FounderSection = () => {
  return (
    <section className="py-24 md:py-60 relative bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--primary)_0%,_transparent_30%)] opacity-5" />
      
      <div className="container-lux space-y-20">
        {/* Founder Profile */}
        <FounderProfile founder={founderProfile} />
        
        {/* Mission & Vision */}
        <MissionVision founder={founderProfile} />
      </div>
    </section>
  );
};