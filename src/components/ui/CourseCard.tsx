"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, ArrowRight, Clock, Users, Target, Code2, Palette, TrendingUp, DollarSign, Video, Zap } from "lucide-react";
import { Course } from "@/types";
import { Button } from "@/components/ui/Button";
import { InformationalCTA, CommunityoCTA } from "@/components/ui/CTAButton";
import {
  formatPrice,
  getDifficultyColor,
  getTrainingTypeColor,
  calculateValueProposition,
  getSkillsByCategory,
} from "@/lib/utils";
import {
  handleCommunityRedirect,
  handleInformationalCTA,
} from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

interface CourseCardProps {
  course: Course;
  index: number;
  onShowInfo: (courseId: string) => void;
}

export const CourseCard = ({ course, index, onShowInfo }: CourseCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const pricing = formatPrice(course.pricing);
  const valueProps = calculateValueProposition(course);
  const skillsByCategory = getSkillsByCategory(course.skills);
  const isEven = index % 2 === 0;

  // Get course icon based on category
  const getCourseIcon = (size: "sm" | "lg" = "sm") => {
    const cls = size === "lg"
      ? "w-16 h-16 text-primary/30 group-hover:text-primary/50 transition-colors duration-700"
      : "w-8 h-8 text-primary";
    switch (course.category) {
      case "development":
        return <Code2 className={cls} />;
      case "design":
        return <Palette className={cls} />;
      case "marketing":
        return <TrendingUp className={cls} />;
      case "trading":
        return <DollarSign className={cls} />;
      case "content-creation":
        return <Video className={cls} />;
      default:
        return <Zap className={cls} />;
    }
  };

  const handleEnrollNow = () => {
    handleCommunityRedirect(WHATSAPP_COMMUNITY, "fxcoderacademy@gmail.com", {
      ctaId: `course-enroll-${course.id}`,
      component: "CourseCard",
    });
  };

  const handleLearnMore = () => {
    handleInformationalCTA(course.id, () => onShowInfo(course.id));
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-50px" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="glass-card rounded-[2rem] p-4 sm:p-6 md:p-12 border border-white/5 relative overflow-hidden group flex flex-col lg:flex-row gap-6 lg:gap-16 items-stretch mobile-contained viewport-safe"
      >
        {/* Content Column */}
        <div
          className={`flex-1 min-w-0 flex flex-col justify-between space-y-4 md:space-y-6 order-2 ${isEven ? "lg:order-1" : "lg:order-2"} mobile-contained`}
        >
          {/* Header: Course Meta Information */}
          <div className="space-y-3 md:space-y-4">
            {/* Course Tags */}
            <div className="flex flex-wrap gap-2 mobile-touch-spacing">
              <span className="text-[9px] tracking-[0.2em] font-bold text-primary uppercase border border-primary/20 bg-primary/5 px-2.5 py-1 rounded-full mobile-interaction-zone">
                {course.duration.displayText}
              </span>
              <span
                className={`text-[9px] tracking-[0.2em] font-bold uppercase border px-2.5 py-1 rounded-full mobile-interaction-zone ${getDifficultyColor(course.difficulty)}`}
              >
                {course.difficulty}
              </span>
              <span
                className={`text-[9px] tracking-[0.2em] font-bold uppercase border px-2.5 py-1 rounded-full mobile-interaction-zone ${getTrainingTypeColor(course.trainingType)}`}
              >
                {course.trainingType}
              </span>
              {course.pricing.isLaunchActive && (
                <span className="text-[9px] tracking-[0.2em] font-bold text-green-400 uppercase border border-green-400/20 bg-green-400/5 px-2.5 py-1 rounded-full animate-pulse mobile-interaction-zone">
                  {valueProps.savingsPercentage}% OFF
                </span>
              )}
            </div>

            {/* Course Title and Icon */}
            <div className="flex items-center gap-3 md:gap-4 mt-2">
              <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 flex items-center justify-center shrink-0">
                {getCourseIcon("sm")}
              </div>
              <h3 className="ux-headline text-xl sm:text-2xl md:text-4xl lg:text-5xl text-white leading-tight mobile-text-wrap">
                {course.title}
              </h3>
            </div>
          </div>

          {/* Course Description */}
          <div className="space-y-4 md:space-y-6 flex-grow flex flex-col justify-center">
            <p className="ux-body text-sm md:text-base text-white/60 font-light leading-relaxed mobile-text-wrap">
              {course.description}
            </p>

            {/* Key Skills Preview */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                <p className="text-[9px] uppercase tracking-[0.25em] text-primary font-bold">
                  Key Skills
                </p>
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 mobile-touch-spacing">
                {course.skills.slice(0, 6).map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 text-white/80 mobile-interaction-zone"
                  >
                    <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="font-poppins text-xs font-light tracking-wide mobile-text-wrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
              {course.skills.length > 6 && (
                <p className="text-xs text-primary/60 font-light italic mobile-text-wrap">
                  +{course.skills.length - 6} more skills in detailed curriculum
                </p>
              )}
            </div>

            {/* Projects Preview */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <p className="text-[9px] uppercase tracking-[0.25em] text-primary font-bold">
                  Projects You'll Build
                </p>
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 mobile-touch-spacing">
                {course.projects.slice(0, 4).map((project) => (
                  <div
                    key={project.title}
                    className="flex items-center gap-2 text-white/70 mobile-interaction-zone"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                    <span className="font-poppins text-xs font-light tracking-wide mobile-text-wrap">
                      {project.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Outcome Promise */}
          <div className="space-y-6 pt-4 border-t border-white/5">
            <div className="p-5 glass-card border-primary/25 w-full relative overflow-hidden group/promise rounded-xl">
              <div className="absolute inset-0 bg-primary/5 translate-x-[-100%] group-hover/promise:translate-x-0 transition-transform duration-700" />
              <p className="relative z-10 text-[9px] uppercase tracking-[0.5em] text-primary italic font-bold">
                The Promise
              </p>
              {course.outcomes
                .filter((outcome) => outcome.priority === "primary")
                .map((outcome, idx) => (
                  <p
                    key={idx}
                    className="relative z-10 text-sm md:text-base font-medium leading-snug mt-1 text-white/95"
                  >
                    {outcome.description}
                  </p>
                ))}
            </div>

            {/* Pricing and CTAs */}
            <div className="space-y-4">
              {/* Pricing Display */}
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold">
                    {course.pricing.isLaunchActive
                      ? course.pricing.launchLabel
                      : "Program Fee"}
                  </p>
                  <div className="flex items-baseline gap-3 mt-1">
                    <p className="text-3xl md:text-4xl font-bebas font-bold gold-gradient-text tracking-wide">
                      {pricing.launch}
                    </p>
                    {course.pricing.isLaunchActive && (
                      <p className="text-lg text-white/40 line-through font-bebas">
                        {pricing.regular}
                      </p>
                    )}
                  </div>
                  {course.pricing.isLaunchActive && (
                    <p className="text-xs text-green-400 font-medium mt-1">
                      Save {valueProps.formattedSavings} • Limited Time
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mobile-touch-spacing">
                {/* Informational CTA */}
                <InformationalCTA
                  text="Learn More"
                  size="lg"
                  variant="outline"
                  onShowInfo={handleLearnMore}
                  className="flex-1 sm:flex-initial mobile-interaction-zone"
                />

                {/* Community CTA */}
                <CommunityoCTA
                  text="Enroll Now"
                  size="lg"
                  variant="primary"
                  onRedirect={handleEnrollNow}
                  className="flex-1 mobile-interaction-zone"
                  ctaId={`course-enroll-${course.id}`}
                  component="CourseCard"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Visual Column - Course Illustration */}
        <div
          className={`flex-1 relative group w-full lg:w-[45%] shrink-0 flex items-center justify-center order-1 ${isEven ? "lg:order-2" : "lg:order-1"} mobile-contained`}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 blur-[60px] md:blur-[80px] lg:blur-[120px] opacity-20 group-hover:opacity-40 transition-all duration-1000 scale-105 pointer-events-none" />

          {/* Course Preview */}
          <div className="relative w-full glass-card overflow-hidden rounded-[1.5rem] md:rounded-[2rem] aspect-[16/10] transform transition-all duration-1000 group-hover:scale-[1.02] group-hover:rotate-1 flex items-center justify-center bg-gradient-to-br from-black to-gray-900 mobile-media">
            {course.image && (
              <img
                src={course.image}
                alt={course.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}

            {/* Course Icon Large */}
            <div className="flex items-center justify-center opacity-20 group-hover:opacity-40 transition-all duration-1000 group-hover:scale-110 z-10 pointer-events-none">
              {getCourseIcon("lg")}
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            {/* Bottom Info */}
            <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 flex justify-between items-end mobile-contained">
              <div className="space-y-2">
                <span className="bg-primary px-3 md:px-4 py-1.5 md:py-2 text-black text-[8px] md:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold shadow-2xl mobile-text-wrap">
                  {course.category.replace("-", " ")}
                </span>
                <p className="text-white/60 text-xs mobile-text-wrap">
                  {course.duration.totalHours} Hours • {course.projects.length}{" "}
                  Projects
                </p>
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-xl group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300 shrink-0">
                <ArrowRight className="w-4 h-4 text-white group-hover:text-primary transition-colors duration-300" />
              </div>
            </div>
          </div>

          {/* Floating Element */}
          <div className="absolute -top-4 md:-top-6 -right-4 md:-right-6 w-24 h-24 md:w-32 md:h-32 border border-primary/10 rounded-full animate-pulse-slow hidden lg:block pointer-events-none" />
        </div>
      </motion.div>
    </>
  );
};
