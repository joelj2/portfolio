"use client";
import { useState, useEffect } from "react";

const navLinks = ["About", "Projects", "Skills", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-8 py-5 transition-all duration-300 ${
      scrolled ? "bg-[#0a0a0f]/85 backdrop-blur-lg border-b border-[#c9f31d]/10" : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="font-['Playfair_Display'] text-2xl font-black text-[#f0ede8] tracking-tight no-underline">
          JJ<span className="text-[#c9f31d]">.</span>
        </a>

        <div className="flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}
              className="font-['DM_Mono'] text-xs text-[#6b6b80] no-underline uppercase tracking-widest hover:text-[#c9f31d] transition-colors duration-200">
              {link}
            </a>
          ))}
          <a href="mailto:joeljoseph280198@gmail.com"
            className="font-['DM_Mono'] text-xs uppercase tracking-wider text-[#0a0a0f] bg-[#c9f31d] px-5 py-2 rounded-sm font-medium hover:opacity-85 transition-opacity duration-200 no-underline">
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
