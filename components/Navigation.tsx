"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LINKS, nav } from "@/lib/data";
import Magnetic from "./Magnetic";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // wait one frame so the body scroll-lock is released before scrolling
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !open ? "border-b border-white/[0.06] bg-ink/60 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:h-20">
          <a href="#home" onClick={go("home")} className="relative z-[60] font-display text-lg font-bold tracking-[0.2em]" aria-label="Shivam Singh, home">
            SHIVAM<span className="text-crimson">.S</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                aria-current={active === n.id ? "true" : undefined}
                className={`group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                  active === n.id ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {n.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-crimson transition-all duration-500 ${
                    active === n.id ? "w-full shadow-[0_0_10px_#e11d2e]" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span className={`h-px w-6 bg-white transition-all duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-white transition-all duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.2rem) 2.2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.2rem) 2.2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.2rem) 2.2rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-ink px-8 lg:hidden"
            style={{ backgroundImage: "radial-gradient(60% 40% at 80% 0%, rgba(225,29,46,.22), transparent 70%)" }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.05, duration: 0.5 } }}
                  className={`flex items-baseline gap-4 py-2 font-display text-4xl font-semibold uppercase tracking-tight sm:text-5xl ${
                    active === n.id ? "text-white" : "text-white/45"
                  }`}
                >
                  <span className="text-xs font-normal tracking-widest text-crimson">0{i + 1}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-10">
              <Magnetic>
                <a href={LINKS.resume} download="Shivam_Singh_Resume_v5.pdf" className="btn-primary">
                  Download Resume
                </a>
              </Magnetic>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
