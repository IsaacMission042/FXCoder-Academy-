"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CourseCard } from "@/components/ui/CourseCard";
import { LearnMoreModal } from "@/components/ui/LearnMoreModal";
import { Button } from "@/components/ui/Button";
import { courses } from "@/data/courses";

export const Courses = () => {
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);

  const activeCourse = courses.find((c) => c.id === activeCourseId) ?? null;

  return (
    <section className="py-24 md:py-60 relative bg-black overflow-hidden">
      <div className="container-lux">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-32 space-y-6"
        >
          <span className="ux-label">The Programs</span>
          <h2 className="ux-headline text-4xl md:text-8xl">
            MASTER THE <br />
            <span className="gold-gradient-text">DIGITAL FRONTIER</span>
          </h2>
          <p className="ux-body max-w-3xl mx-auto">
            Comprehensive programs designed for practical skill building. Each course includes 
            hands-on projects, community support, and real-world application.
          </p>
        </motion.div>

        <div className="space-y-12 md:space-y-20">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              onShowInfo={(id) => setActiveCourseId(id)}
            />
          ))}
        </div>

        {/* Section Call-to-Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 md:mt-32 space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-3xl md:text-5xl font-bebas text-primary">
              Ready to Start Learning?
            </h3>
            <p className="ux-body max-w-2xl mx-auto">
              Join our community-driven academy and start building the digital skills 
              that create real opportunities. All courses include founding student pricing.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="https://chat.whatsapp.com/IoMfQNMdCB2IpDCETuGtVA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button size="xl" className="lux-button gap-3">
                Join FXCoder Community
                <ArrowUpRight className="w-5 h-5" />
              </Button>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Learn More Modal — rendered at section root to avoid transform/overflow clipping */}
      {activeCourse && (
        <LearnMoreModal
          course={activeCourse}
          isOpen={activeCourseId !== null}
          onClose={() => setActiveCourseId(null)}
        />
      )}
    </section>
  );
};
