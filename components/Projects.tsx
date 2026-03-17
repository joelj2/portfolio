"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    num: "01",
    title: "Resume Search",
    subtitle: "FastAPI · PostgreSQL · Redis · Vector Search",
    desc: "A resume/profile search system with advanced filtering and vector search / embeddings-based matching. Designed backend APIs and optimized PostgreSQL queries for filtering, pagination, and result ordering.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Vector Search", "Embeddings"],
    color: "#c9f31d",
  },
  {
    num: "02",
    title: "AI Chatbot System",
    subtitle: "Python · FastAPI · WebSocket · JavaScript",
    desc: "AI chatbot solution with backend support for request processing and real-time communication via WebSockets. Built the chatbot frontend UI in pure JavaScript with dynamic message rendering and interactive workflows.",
    tags: ["Python", "FastAPI", "WebSocket", "JavaScript", "AI"],
    color: "#7c3aed",
  },
  {
    num: "03",
    title: "AI IVR / Voice Bot",
    subtitle: "Python · FastAPI · TTS · SSML · VAD",
    desc: "AI-powered IVR / voice bot backend system for automated call flows and voice interactions. Integrated TTS, SSML, and VAD for multilingual and low-latency voice workflows.",
    tags: ["Python", "FastAPI", "TTS", "SSML", "VAD"],
    color: "#ff6b6b",
  },
  {
    num: "04",
    title: "Resume Upload & Retrieval",
    subtitle: "FastAPI · PostgreSQL · Next.js · Tailwind CSS",
    desc: "Backend APIs for document upload, PDF storage, and secure retrieval using UUID validation. Developed the frontend in Next.js and Tailwind CSS for upload, viewing, and backend API integration.",
    tags: ["FastAPI", "PostgreSQL", "Next.js", "Tailwind CSS", "PDF"],
    color: "#06b6d4",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-8 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-4 mb-16">
          <div>
            <p className="fade-in font-['DM_Mono'] text-xs text-[#c9f31d] uppercase tracking-[0.2em] mb-4">02 / Projects</p>
            <h2 className="fade-in delay-1 font-['Playfair_Display'] font-bold text-[#f0ede8] leading-tight tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              Selected <span className="text-[#c9f31d] italic">Work</span>
            </h2>
          </div>
          <a href="https://github.com/joelj2" target="_blank" rel="noreferrer"
            className="fade-in font-['DM_Mono'] text-xs text-[#6b6b80] uppercase tracking-wider border-b border-[#6b6b80]/40 pb-0.5 hover:text-[#c9f31d] transition-colors no-underline">
            GitHub →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div key={p.num}
              className={`fade-in delay-${i + 1} relative bg-[#12121a] border border-white/[0.06] rounded-xl p-10 overflow-hidden hover:-translate-y-1.5 transition-all duration-300 group`}>
              <div className="absolute top-0 left-0 right-0 h-0.5 opacity-70" style={{ background: p.color }} />
              <div className="absolute top-6 right-8 font-['Playfair_Display'] font-black opacity-[0.07] leading-none select-none text-8xl"
                style={{ color: p.color }}>{p.num}</div>

              <p className="font-['DM_Mono'] text-[11px] uppercase tracking-widest mb-2 opacity-80" style={{ color: p.color }}>
                {p.subtitle}
              </p>
              <h3 className="font-['Playfair_Display'] text-3xl font-bold text-[#f0ede8] mb-4 tracking-tight">{p.title}</h3>
              <p className="font-light text-[#9999aa] text-sm leading-relaxed mb-6">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {p.tags.map((tag) => (
                  <span key={tag}
                    className="font-['DM_Mono'] text-[11px] text-[#6b6b80] bg-white/[0.04] border border-white/[0.08] rounded px-3 py-1 hover:text-[#c9f31d] hover:bg-[#c9f31d]/10 hover:border-[#c9f31d]/30 transition-all duration-200 cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
