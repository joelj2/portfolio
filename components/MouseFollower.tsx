"use client";
import { useEffect, useRef } from "react";

export default function MouseFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      }
    };

    // Ring lags behind with lerp
    const animate = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`;
      }
      animId = requestAnimationFrame(animate);
    };

    // Scale up on hovering interactive elements
    const onMouseEnter = () => {
      dotRef.current?.classList.add("scale-0");
      ringRef.current?.classList.add("!w-12", "!h-12", "!border-[#c9f31d]", "!opacity-100");
    };
    const onMouseLeave = () => {
      dotRef.current?.classList.remove("scale-0");
      ringRef.current?.classList.remove("!w-12", "!h-12", "!border-[#c9f31d]", "!opacity-100");
    };

    const interactives = document.querySelectorAll("a, button, [role='button'], input, textarea");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    document.addEventListener("mousemove", onMouseMove);
    animId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animId);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Outer ring — lags */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/30 opacity-60 pointer-events-none z-[99998] transition-[width,height,border-color,opacity] duration-200"
        style={{ marginLeft: "-16px", marginTop: "-16px", willChange: "transform" }}
      />
      {/* Inner dot — instant */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#c9f31d] pointer-events-none z-[99999] transition-transform duration-75"
        style={{ marginLeft: "-3px", marginTop: "-3px", willChange: "transform" }}
      />
    </>
  );
}
