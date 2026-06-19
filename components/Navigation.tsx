"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import GlowButton from "@/components/ui/GlowButton";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const progress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass border-b border-white/5 py-3" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <button onClick={() => scrollTo("#hero")} className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple text-white flex items-center justify-center text-xs font-black shadow-lg shadow-neon-blue/20 group-hover:shadow-neon-blue/40 transition-all duration-500">
              K
            </div>
            <span className="font-display font-black text-sm tracking-[0.3em] uppercase bg-gradient-to-r from-white to-neon-blue bg-clip-text text-transparent group-hover:from-neon-blue group-hover:to-white transition-all duration-500">
              Kislay
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative group py-2"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50 group-hover:text-white transition-colors duration-300">
                  {link.label}
                </span>
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-neon-blue to-neon-purple scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <GlowButton 
              href="/resume.pdf" 
              variant="ghost" 
              className="px-5 py-2.5 text-[10px]"
            >
              Resume
            </GlowButton>
            <GlowButton 
              onClick={() => scrollTo("#contact")} 
              variant="primary" 
              className="px-5 py-2.5 text-[10px]"
            >
              Hire Me
            </GlowButton>
          </div>
        </div>
      </motion.nav>
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] z-[100] origin-left bg-neon-blue"
        style={{ scaleX: progress }}
      />
    </>
  );
}
