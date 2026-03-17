"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Backend",
    icon: "◈",
    skills: [
      { name: "Python / FastAPI", level: 92 },
      { name: "Django / REST APIs", level: 82 },
      { name: "WebSocket / Async", level: 85 },
      { name: "Pydantic", level: 80 },
    ],
  },
  {
    category: "Frontend",
    icon: "◇",
    skills: [
      { name: "Next.js / React", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 88 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    category: "Database & AI",
    icon: "◉",
    skills: [
      { name: "PostgreSQL / JSONB", level: 88 },
      { name: "Redis / Caching", level: 78 },
      { name: "Vector Search / Embeddings", level: 80 },
      { name: "AI Chatbots / IVR / TTS", level: 82 },
    ],
  },
];

const tools = [
  "Git", "GitHub", "SQL", "JavaScript", "UUID Handling",
  "PDF Processing", "SSML", "VAD", "API Integration", "File Upload Handling",
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            e.target.querySelectorAll<HTMLElement>(".skill-bar-fill").forEach((bar) => {
              bar.style.width = (bar.dataset.level || "0") + "%";
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-8 bg-[#0a0a0f] overflow-hidden">
      <div className="absolute left-[-300px] top-1/3 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,243,29,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto">
        <p className="fade-in font-['DM_Mono'] text-xs text-[#c9f31d] uppercase tracking-[0.2em] mb-4">03 / Skills</p>
        <h2 className="fade-in delay-1 font-['Playfair_Display'] font-bold text-[#f0ede8] leading-tight tracking-tight mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
          My <span className="text-[#c9f31d] italic">Toolkit</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {skillGroups.map((group, gi) => (
            <div key={group.category}
              className={`fade-in delay-${gi + 2} bg-[#12121a] border border-white/[0.06] rounded-xl p-8`}>
              <div className="flex items-center gap-3 mb-8">
                <span className="text-[#c9f31d] text-lg">{group.icon}</span>
                <span className="font-semibold text-[#f0ede8] text-base">{group.category}</span>
              </div>
              <div className="flex flex-col gap-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[#cccccc] text-sm">{skill.name}</span>
                      <span className="font-['DM_Mono'] text-xs text-[#c9f31d]">{skill.level}%</span>
                    </div>
                    <div className="h-0.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full"
                        data-level={skill.level}
                        style={{ background: "linear-gradient(90deg, #c9f31d, rgba(201,243,29,0.5))", width: 0 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="fade-in delay-5">
          <p className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest mb-4">Also worked with</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span key={tool}
                className="font-['DM_Mono'] text-xs text-[#9999aa] bg-white/[0.03] border border-white/[0.07] rounded px-3 py-2 hover:bg-[#c9f31d]/12 hover:border-[#c9f31d]/30 hover:text-[#c9f31d] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
