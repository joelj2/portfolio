"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const cards = [
    { icon: "⚡", label: "FastAPI", desc: "High-performance async APIs" },
    { icon: "🧠", label: "AI / ML", desc: "Chatbots, voice bots & embeddings" },
    { icon: "🗄️", label: "PostgreSQL", desc: "Optimized queries & vector search" },
    { icon: "📱", label: "Next.js", desc: "Responsive frontend interfaces" },
  ];

  const experience = [
    {
      role: "Software Developer",
      company: "Grampro Business Solutions",
      period: "Sep 2023 – Present",
      location: "Koratty, Kerala",
      color: "#c9f31d",
    },
    {
      role: "Python Django Developer Intern",
      company: "Bluegen Solutions",
      period: "Aug 2022 – Aug 2023",
      location: "Kozhikode, Kerala",
      color: "#7c3aed",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-8 bg-[#0a0a0f] overflow-hidden">
      <div className="absolute right-[-200px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto">
        <p className="fade-in font-['DM_Mono'] text-xs text-[#c9f31d] uppercase tracking-[0.2em] mb-4">01 / About</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <h2 className="fade-in delay-1 font-['Playfair_Display'] font-bold text-[#f0ede8] leading-tight tracking-tight mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              Backend at heart, <span className="text-[#c9f31d] italic">fullstack</span> by craft.
            </h2>
            <p className="fade-in delay-2 font-light text-[#9999aa] leading-relaxed mb-5 text-lg">
              I&apos;m Joel — a Software Developer based in Kerala, India with strong expertise in building scalable, high-performance applications using Python, FastAPI, and PostgreSQL.
            </p>
            <p className="fade-in delay-3 font-light text-[#9999aa] leading-relaxed mb-8 text-lg">
              I also bring solid frontend skills in React, Next.js and Tailwind CSS. Known for analytical thinking, structured development, and a continuous learning mindset.
            </p>
            <div className="fade-in delay-4 flex flex-wrap gap-5 mb-12">
              {["Joel Joseph", "Thrissur, Kerala", "joeljoseph280198@gmail.com"].map((item) => (
                <span key={item} className="font-['DM_Mono'] text-xs text-[#6b6b80] flex items-center gap-1.5">
                  <span className="text-[#c9f31d]">→</span> {item}
                </span>
              ))}
            </div>

            {/* Experience timeline */}
            <div className="fade-in delay-4">
              <p className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest mb-4">Experience</p>
              <div className="flex flex-col gap-4">
                {experience.map((exp) => (
                  <div key={exp.company}
                    className="bg-[#12121a] border border-white/[0.06] rounded-lg p-5 hover:border-[#c9f31d]/20 transition-all duration-300">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-semibold text-[#f0ede8] text-sm">{exp.role}</span>
                      <span className="font-['DM_Mono'] text-[10px] text-[#6b6b80] shrink-0">{exp.period}</span>
                    </div>
                    <span className="font-['DM_Mono'] text-xs flex items-center gap-1.5" style={{ color: exp.color }}>
                      <span>◈</span> {exp.company}
                    </span>
                    <span className="font-['DM_Mono'] text-[10px] text-[#6b6b80] block mt-0.5">{exp.location}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Cards + Education */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {cards.map(({ icon, label, desc }, i) => (
                <div key={label}
                  className={`fade-in delay-${i + 2} bg-[#12121a] border border-white/[0.06] rounded-lg p-6 hover:border-[#c9f31d]/30 hover:-translate-y-1 transition-all duration-300 cursor-default`}>
                  <div className="text-3xl mb-3">{icon}</div>
                  <div className="font-semibold text-[#f0ede8] text-base mb-1">{label}</div>
                  <div className="font-light text-[#6b6b80] text-sm">{desc}</div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="fade-in delay-4">
              <p className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest mb-4">Education</p>
              <div className="flex flex-col gap-3">
                {[
                  { degree: "Master of Computer Applications", school: "Indira Gandhi National Open University", year: "2019 – 2022" },
                  { degree: "B.Sc. in Computer Science", school: "University of Calicut", year: "2015 – 2018" },
                ].map((edu) => (
                  <div key={edu.degree}
                    className="bg-[#12121a] border border-white/[0.06] rounded-lg p-5 hover:border-[#c9f31d]/20 transition-all duration-300">
                    <p className="font-semibold text-[#f0ede8] text-sm mb-0.5">{edu.degree}</p>
                    <p className="font-['DM_Mono'] text-xs text-[#c9f31d]">{edu.school}</p>
                    <p className="font-['DM_Mono'] text-[10px] text-[#6b6b80] mt-0.5">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
