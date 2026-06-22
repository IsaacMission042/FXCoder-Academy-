"use client";

import { motion } from "framer-motion";

const faqs = [
  {
    question: "Do I need prior experience?",
    answer: "No. Our programs are designed to take you from absolute beginner to industry-ready professional through structured, step-by-step learning.",
  },
  {
    question: "How are classes held?",
    answer: "We use a hybrid model of high-quality recorded workshops, live weekly mentorship calls, and real-time community support.",
  },
  {
    question: "Will I get support?",
    answer: "Absolutely. You'll have access to 1-on-1 mentorship, peer review groups, and our 24/7 active WhatsApp Community with hundreds of builders.",
  },
  {
    question: "What tools do I need?",
    answer: "A laptop and a stable internet connection. We'll guide you through setting up all professional-grade software for your specific path.",
  },
  {
    question: "How do I join?",
    answer: "Browse our programs, find the one that fits your goals, and click 'Enroll Now' on the course card. You'll be connected with our team on WhatsApp to complete your enrollment and get started.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 md:py-60 bg-black text-white">
      <div className="container-lux max-w-4xl">
        <div className="text-center mb-16 md:mb-24 space-y-6">
          <span className="ux-label">Information Hub</span>
          <h2 className="ux-headline text-4xl md:text-8xl">GOT QUESTIONS?</h2>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 group cursor-pointer hover:border-primary/50 transition-all duration-500"
            >
              <h3 className="text-2xl font-bold font-bebas group-hover:text-primary transition-colors flex justify-between items-center">
                {faq.question}
                <span className="text-primary">+</span>
              </h3>
              <p className="mt-4 text-muted font-light leading-relaxed max-w-2xl">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
