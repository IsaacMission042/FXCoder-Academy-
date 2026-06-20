"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Code, Palette, Megaphone, Zap, TrendingUp, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

type Category = "All" | "Web Development" | "UI/UX Design" | "Affiliate Marketing" | "Amazon Influencer" | "Forex Trading";

interface Article {
  title: string;
  excerpt: string;
  category: Category;
  readTime: string;
  date: string;
  image: string;
  featured?: boolean;
}

const categories: { name: Category; icon: React.ReactNode }[] = [
  { name: "All", icon: null },
  { name: "Web Development", icon: <Code className="w-4 h-4" /> },
  { name: "UI/UX Design", icon: <Palette className="w-4 h-4" /> },
  { name: "Affiliate Marketing", icon: <Megaphone className="w-4 h-4" /> },
  { name: "Amazon Influencer", icon: <Zap className="w-4 h-4" /> },
  { name: "Forex Trading", icon: <TrendingUp className="w-4 h-4" /> },
];

const articles: Article[] = [
  {
    title: "How to Become a Front-End Developer in 2026",
    excerpt: "The front-end landscape is evolving fast. Here's a practical roadmap that covers the tools, frameworks, and mindset you need to break into the industry this year — whether you're starting from zero or switching careers.",
    category: "Web Development",
    readTime: "8 min read",
    date: "June 15, 2026",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
    featured: true,
  },
  {
    title: "React vs Next.js: Which Should You Learn?",
    excerpt: "Both are powerful — but they solve different problems. We break down when to use React alone vs. when Next.js gives you a significant advantage for production applications.",
    category: "Web Development",
    readTime: "6 min read",
    date: "June 12, 2026",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800",
  },
  {
    title: "Beginner Web Development Roadmap",
    excerpt: "HTML, CSS, JavaScript, and beyond. A clear, step-by-step learning path designed to take you from absolute beginner to your first deployed project in under 90 days.",
    category: "Web Development",
    readTime: "10 min read",
    date: "June 8, 2026",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800",
  },
  {
    title: "HTML vs CSS vs JavaScript Explained",
    excerpt: "Understanding how HTML structures content, CSS styles it, and JavaScript brings it to life. The essential foundation every aspiring web developer needs to master first.",
    category: "Web Development",
    readTime: "5 min read",
    date: "June 4, 2026",
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800",
  },
  {
    title: "UI vs UX Design Explained",
    excerpt: "They're often mentioned together, but UI and UX are fundamentally different disciplines. Learn what each one focuses on, where they overlap, and which path suits your strengths.",
    category: "UI/UX Design",
    readTime: "6 min read",
    date: "June 14, 2026",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800",
    featured: true,
  },
  {
    title: "Beginner Figma Tips That Will Save You Hours",
    excerpt: "Auto Layout, Components, Variants, and smart shortcuts. These 10 Figma tips will immediately make your workflow faster and your designs more consistent.",
    category: "UI/UX Design",
    readTime: "7 min read",
    date: "June 10, 2026",
    image: "https://i.pinimg.com/1200x/60/64/8c/60648c06fb7744235199f3342c60e394.jpg",
  },
  {
    title: "Design Principles Every Designer Should Know",
    excerpt: "Contrast, hierarchy, alignment, repetition, and proximity — the timeless principles that separate amateur designs from professional-grade work.",
    category: "UI/UX Design",
    readTime: "8 min read",
    date: "June 6, 2026",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=800",
  },
  {
    title: "Affiliate Marketing for Beginners: The Complete Guide",
    excerpt: "How to choose a niche, find the right programs, create content that converts, and build a sustainable income stream through affiliate marketing — even with zero experience.",
    category: "Affiliate Marketing",
    readTime: "12 min read",
    date: "June 13, 2026",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=800",
    featured: true,
  },
  {
    title: "Top Affiliate Marketing Mistakes to Avoid",
    excerpt: "Most beginners fail not because affiliate marketing doesn't work — but because they make these common mistakes. Learn what to avoid before you start.",
    category: "Affiliate Marketing",
    readTime: "7 min read",
    date: "June 9, 2026",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800",
  },
  {
    title: "Choosing the Right Affiliate Programs",
    excerpt: "Not all affiliate programs are created equal. Here's how to evaluate commission structures, cookie duration, product quality, and brand reputation before committing.",
    category: "Affiliate Marketing",
    readTime: "6 min read",
    date: "June 5, 2026",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
  },
  {
    title: "How the Amazon Influencer Program Works",
    excerpt: "A complete breakdown of the Amazon Influencer Program — eligibility, setup, content strategy, and how creators are earning passive income through product recommendations.",
    category: "Amazon Influencer",
    readTime: "9 min read",
    date: "June 11, 2026",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
  },
  {
    title: "Content Ideas for Product Reviews",
    excerpt: "Struggling with what to film? Here are 15 proven content formats for Amazon product reviews that drive clicks, build trust, and generate commissions.",
    category: "Amazon Influencer",
    readTime: "7 min read",
    date: "June 7, 2026",
    image: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=800",
  },
  {
    title: "Building Your Amazon Storefront",
    excerpt: "Your Amazon Storefront is your digital shelf space. Learn how to organize categories, write compelling descriptions, and create a branded experience that converts browsers into buyers.",
    category: "Amazon Influencer",
    readTime: "8 min read",
    date: "June 3, 2026",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800",
  },
  {
    title: "What Is Forex Trading? A Beginner's Introduction",
    excerpt: "Currency pairs, pips, lots, leverage — Forex trading has its own language. This guide breaks down the fundamentals so you can start learning with clarity and confidence.",
    category: "Forex Trading",
    readTime: "10 min read",
    date: "June 16, 2026",
    image: "https://i.pinimg.com/736x/f2/c2/ea/f2c2eafaea8823bea4d4b276e148a133.jpg",
    featured: true,
  },
  {
    title: "Understanding Market Structure",
    excerpt: "Higher highs, higher lows, break of structure — learn how to read the market like a professional trader and identify high-probability trade setups.",
    category: "Forex Trading",
    readTime: "9 min read",
    date: "June 10, 2026",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800",
  },
  {
    title: "Risk Management Every Trader Should Know",
    excerpt: "The difference between profitable traders and blown accounts comes down to risk management. Learn the rules that protect your capital and keep you in the game long-term.",
    category: "Forex Trading",
    readTime: "8 min read",
    date: "June 6, 2026",
    image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=800",
  },
  {
    title: "Trading Psychology: Mastering Your Mindset",
    excerpt: "Fear, greed, revenge trading, FOMO — your biggest opponent in the market is your own psychology. Here's how to build the mental discipline of a consistent trader.",
    category: "Forex Trading",
    readTime: "7 min read",
    date: "June 2, 2026",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredArticles = activeCategory === "All"
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const featuredArticles = articles.filter((a) => a.featured);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-48 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_var(--primary)_0%,_transparent_40%)] opacity-10" />
        <div className="container-lux relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <span className="ux-label">Knowledge Hub</span>
            <h1 className="ux-headline text-7xl md:text-[10rem] mt-4">
              <span className="gold-gradient-text">INSIGHTS</span><br />
              &amp; GUIDES
            </h1>
            <p className="ux-body max-w-2xl mt-12 text-xl md:text-2xl">
              Deep dives into web development, design, marketing, and trading.
              Learn from practical articles written by industry practitioners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="pb-24">
        <div className="container-lux">
          <div className="mb-16">
            <span className="ux-label">Featured</span>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {featuredArticles.slice(0, 2).map((article, i) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden glass-card"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover grayscale-0 opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-10 md:p-14 space-y-5">
                  <div className="flex items-center gap-4">
                    <span className="bg-primary/20 backdrop-blur-md px-4 py-1.5 text-[10px] uppercase tracking-widest text-primary font-bold border border-primary/20">
                      {article.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 flex items-center gap-2">
                      <Clock className="w-3 h-3" /> {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bebas font-bold leading-tight group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-2 max-w-lg">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 flex items-center gap-3 text-primary text-xs uppercase tracking-[0.3em] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-y border-white/5 sticky top-[96px] z-40 bg-black/90 backdrop-blur-xl">
        <div className="container-lux">
          <div className="flex overflow-x-auto gap-2 py-6 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-6 py-3 text-[11px] uppercase tracking-[0.2em] whitespace-nowrap font-medium transition-all duration-300 border ${activeCategory === cat.name
                  ? "bg-primary text-black border-primary"
                  : "bg-transparent text-white/60 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24">
        <div className="container-lux">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredArticles.map((article, i) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="group glass-card overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover grayscale-0 opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
                  <div className="absolute top-5 left-5">
                    <span className="bg-white/5 backdrop-blur-md px-3 py-1 text-[9px] uppercase tracking-widest text-primary font-bold border border-white/10">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-5">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-white/30">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{article.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bebas font-bold leading-tight group-hover:text-primary transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/30 group-hover:text-primary transition-colors duration-500">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-32 space-y-6">
              <p className="text-5xl font-bebas text-white/20">No articles yet</p>
              <p className="ux-body">Check back soon for fresh content in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-40 border-t border-white/5">
        <div className="container-lux">
          <div className="glass-card p-16 md:p-24 text-center space-y-10 relative overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
            <div className="relative z-10 space-y-10">
              <span className="ux-label">Stay Updated</span>
              <h2 className="ux-headline text-5xl md:text-7xl">
                NEVER MISS AN<br />
                <span className="gold-gradient-text">INSIGHT</span>
              </h2>
              <p className="ux-body max-w-xl mx-auto">
                Get the latest articles, tutorials, and academy updates delivered straight to your inbox. No spam, just value.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto pt-4">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent border border-white/10 px-8 py-5 text-white placeholder-white/20 focus:border-primary focus:outline-none transition-colors text-sm"
                />
                <button className="bg-primary text-black px-10 py-5 text-xs uppercase tracking-[0.3em] font-bold hover:bg-white transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/5">
        <div className="container-lux text-center">
          <span className="text-2xl font-bold font-bebas tracking-tighter">
            FXCODER<span className="text-primary italic">ACADEMY</span>
          </span>
          <p className="text-[9px] text-muted-foreground uppercase tracking-[0.5em] mt-6">
            &copy; 2026 FXCODER ACADEMY. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
