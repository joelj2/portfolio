"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,243,29,${p.alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-8"
      style={{ background: "radial-gradient(ellipse 80% 60% at 20% 10%, rgba(124,58,237,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 90%, rgba(201,243,29,0.06) 0%, transparent 60%), #0a0a0f" }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="animate-spin-slow absolute w-[600px] h-[600px] rounded-full border border-[#c9f31d]/[0.06] top-1/2 left-1/2" />
      <div className="animate-spin-slow-rev absolute w-[400px] h-[400px] rounded-full border border-[#7c3aed]/10 top-1/2 left-1/2" />

      <div className="relative z-10 max-w-4xl text-center">
        <div className="animate-slide-up inline-flex items-center gap-2 bg-[#c9f31d]/8 border border-[#c9f31d]/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#c9f31d] shadow-[0_0_8px_#c9f31d]" />
          <span className="font-['DM_Mono'] text-[11px] text-[#c9f31d] uppercase tracking-widest">Available for work</span>
        </div>

        <h1 className="animate-slide-up delay-150 font-['Playfair_Display'] font-black text-[#f0ede8] leading-none tracking-tight mb-3"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}>
          Joel <span className="text-[#c9f31d] italic">Joseph</span>
        </h1>

        <p className="animate-slide-up delay-300 font-['DM_Mono'] text-[#6b6b80] uppercase tracking-[0.2em] mb-8"
          style={{ fontSize: "clamp(0.8rem, 2vw, 1rem)" }}>
          Software Developer<span className="animate-blink text-[#c9f31d]">_</span>
        </p>

        <p className="animate-slide-up delay-450 font-light text-[#9999aa] max-w-xl mx-auto leading-relaxed mb-10"
          style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)" }}>
          Building scalable backends with FastAPI & Python, and crafting responsive frontends with Next.js & React. From AI chatbots to voice bots — I ship things that work.
        </p>

        <div className="animate-slide-up delay-600 flex gap-4 justify-center flex-wrap mb-16">
          <a href="#projects"
            className="font-['DM_Mono'] text-xs uppercase tracking-wider text-[#0a0a0f] bg-[#c9f31d] px-8 py-3.5 rounded-sm font-medium hover:bg-[#d4ff20] hover:-translate-y-0.5 transition-all duration-200 no-underline">
            View Projects
          </a>
          <a href="#contact"
            className="font-['DM_Mono'] text-xs uppercase tracking-wider text-[#f0ede8] border border-white/20 px-8 py-3.5 rounded-sm hover:border-[#c9f31d]/60 hover:text-[#c9f31d] hover:-translate-y-0.5 transition-all duration-200 no-underline">
            Get in Touch
          </a>
        </div>

        <div className="animate-slide-up delay-750 flex gap-12 justify-center flex-wrap">
          {[["2+", "Years Exp."], ["4+", "Projects"], ["MCA", "Post Graduate"]].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="font-['Playfair_Display'] text-4xl font-bold text-[#c9f31d] leading-none">{num}</div>
              <div className="font-['DM_Mono'] text-[10px] text-[#6b6b80] uppercase tracking-widest mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <span className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-[#6b6b80]">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#6b6b80] to-transparent" />
      </div>
    </section>
  );
}
