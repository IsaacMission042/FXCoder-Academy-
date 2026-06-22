"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { handleCommunityRedirect } from "@/lib/ctaHandlers";
import { WHATSAPP_COMMUNITY } from "@/data/ctas";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Programs", href: "#courses" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Join Community", href: WHATSAPP_COMMUNITY, external: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { href: string; external?: boolean }) => {
    if (link.external) return; // Let external links open naturally
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(link.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      // If not on homepage, navigate to homepage with hash
      window.location.href = "/" + link.href;
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 viewport-safe ${
        isScrolled ? "py-4 bg-black/80 backdrop-blur-md border-b border-white/10" : "py-8 bg-transparent"
      }`}
    >
      <div className="container-lux flex h-24 items-center justify-between mobile-contained">
        <Link href="/" className="text-3xl font-bold font-bebas tracking-tighter hover:text-primary transition-colors mobile-interaction-zone">
          <span className="text-2xl font-bold font-bebas tracking-tighter text-white mobile-text-wrap">
            FXCODER<span className="text-primary italic">ACADEMY</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-10 mobile-touch-spacing">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors mobile-interaction-zone"
            >
              {link.name}
            </a>
          ))}
          <a href={WHATSAPP_COMMUNITY} target="_blank" rel="noopener noreferrer" className="mobile-interaction-zone">
            <Button variant="outline" size="sm">Get Started</Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white mobile-interaction-zone"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black border-t border-white/10 p-6 flex flex-col space-y-6 lg:hidden mobile-contained mobile-touch-spacing"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-xl uppercase tracking-widest font-bebas text-white hover:text-primary mobile-interaction-zone mobile-text-wrap"
              >
                {link.name}
              </a>
            ))}
            <a href={WHATSAPP_COMMUNITY} target="_blank" rel="noopener noreferrer" className="mobile-interaction-zone">
              <Button className="w-full">Get Started</Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
