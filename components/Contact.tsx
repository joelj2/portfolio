"use client";
import { useEffect, useRef, useState } from "react";

const socials = [
  { label: "GitHub",   handle: "github.com/joelj2",                        href: "https://github.com/joelj2" },
  { label: "LinkedIn", handle: "linkedin.com/in/joel-joseph-903338159",    href: "https://www.linkedin.com/in/joel-joseph-903338159/" },
  { label: "Email",    handle: "joeljoseph280198@gmail.com",                href: "mailto:joeljoseph280198@gmail.com" },
  { label: "Phone",    handle: "+91 8921187117",                            href: "tel:+918921187117" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 pb-20 px-8 bg-[#0d0d14] overflow-hidden">
      <div className="absolute bottom-0 right-[20%] w-[500px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-6xl mx-auto">
        <p className="fade-in font-['DM_Mono'] text-xs text-[#c9f31d] uppercase tracking-[0.2em] mb-4">04 / Contact</p>
        <h2 className="fade-in delay-1 font-['Playfair_Display'] font-bold text-[#f0ede8] leading-tight tracking-tight mb-5"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Let&apos;s build something <span className="text-[#c9f31d] italic">great.</span>
        </h2>
        <p className="fade-in delay-2 font-light text-[#9999aa] text-lg leading-relaxed mb-16 max-w-lg">
          Have a project in mind or want to discuss an opportunity? I&apos;m open to fulltime roles, freelance work, and collaborations.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Form */}
          <div className="fade-in delay-2">
            {sent ? (
              <div className="bg-[#c9f31d]/7 border border-[#c9f31d]/20 rounded-xl p-12 text-center">
                <div className="text-4xl mb-4">✦</div>
                <h3 className="font-['Playfair_Display'] text-2xl text-[#c9f31d] mb-3">Message Sent!</h3>
                <p className="font-light text-[#9999aa] text-sm">Thanks for reaching out, Joel will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-5">
                {[
                  { key: "name",  label: "Your Name",      placeholder: "John Doe",            type: "text" },
                  { key: "email", label: "Email Address",   placeholder: "john@example.com",    type: "email" },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest block mb-2">{label}</label>
                    <input
                      type={type} required placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm((s) => ({ ...s, [key]: e.target.value }))}
                      className="w-full bg-[#12121a] border border-white/[0.08] rounded text-[#f0ede8] px-4 py-3.5 text-sm font-['Outfit'] focus:outline-none focus:border-[#c9f31d]/40 focus:bg-[#c9f31d]/[0.02] transition-all duration-200 placeholder:text-[#6b6b80]/60"
                    />
                  </div>
                ))}
                <div>
                  <label className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest block mb-2">Message</label>
                  <textarea
                    required rows={5} placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                    className="w-full bg-[#12121a] border border-white/[0.08] rounded text-[#f0ede8] px-4 py-3.5 text-sm font-['Outfit'] resize-y focus:outline-none focus:border-[#c9f31d]/40 focus:bg-[#c9f31d]/[0.02] transition-all duration-200 placeholder:text-[#6b6b80]/60"
                  />
                </div>
                <button type="submit"
                  className="self-start font-['DM_Mono'] text-xs uppercase tracking-wider text-[#0a0a0f] bg-[#c9f31d] px-8 py-3.5 rounded-sm font-medium hover:bg-[#d4ff20] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  Send Message →
                </button>
              </form>
            )}
          </div>

          {/* Socials */}
          <div className="fade-in delay-3">
            <p className="font-['DM_Mono'] text-[11px] text-[#6b6b80] uppercase tracking-widest mb-5">Find me on</p>
            <div className="flex flex-col gap-3 mb-10">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className="flex justify-between items-center px-5 py-4 bg-[#12121a] border border-white/[0.06] rounded-lg no-underline text-[#f0ede8] hover:border-[#c9f31d]/30 hover:text-[#c9f31d] hover:translate-x-1 transition-all duration-200">
                  <span className="font-medium text-base">{s.label}</span>
                  <span className="font-['DM_Mono'] text-xs text-[#6b6b80] truncate max-w-[180px]">{s.handle}</span>
                </a>
              ))}
            </div>
            <div className="bg-[#c9f31d]/[0.04] border border-[#c9f31d]/12 rounded-lg p-6">
              <p className="font-['DM_Mono'] text-[11px] text-[#c9f31d] uppercase tracking-widest mb-2">Open to Opportunities</p>
              <p className="font-light text-[#9999aa] text-sm leading-relaxed">
                Available for <strong className="text-[#f0ede8] font-medium">fulltime roles</strong>, freelance projects, and interesting collaborations. Based in Kerala, open to remote work.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-white/[0.06] flex justify-between items-center flex-wrap gap-4">
        <span className="font-['Playfair_Display'] text-xl font-bold text-[#f0ede8]">
          JJ<span className="text-[#c9f31d]">.</span>
        </span>
        <span className="font-['DM_Mono'] text-xs text-[#6b6b80] tracking-wider">
          © {new Date().getFullYear()} Joel Joseph. Built with Next.js & Tailwind CSS.
        </span>
      </div>
    </section>
  );
}
