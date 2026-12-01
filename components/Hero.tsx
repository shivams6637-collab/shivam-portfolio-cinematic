"use client";
import { useEffect, useRef } from "react";
import { LINKS } from "@/lib/data";
import { getGsap } from "@/lib/gsap";
import ThreeDFace from "./ThreeDFace";
import Particles from "./Particles";
import Magnetic from "./Magnetic";

function Chars({ text }: { text: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]" aria-hidden>
      {text.split("").map((c, i) => (
        <span key={i} className="hero-char inline-block will-change-transform">
          {c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-hero], .hero-char, .hero-face", { opacity: 1, y: 0, yPercent: 0, scale: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".hero-face", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.8 }, 0)
        .fromTo(".hero-char", { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.055 }, 0.25)
        .fromTo("[data-hero]", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.8);

      // scroll parallax (very light)
      gsap.to(nameRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(faceRef.current, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
      {/* atmosphere ------------------------------------------------------ */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 60% at 74% 42%, rgba(225,29,46,.34), rgba(122,12,23,.14) 45%, transparent 72%), radial-gradient(40% 40% at 8% 100%, rgba(70,70,160,.14), transparent 70%)",
        }}
      />
      <div className="light-streaks pointer-events-none absolute inset-0 -z-10 hidden lg:block" />
      <Particles className="-z-10" />
      <div className="grain pointer-events-none absolute inset-0 z-30 opacity-[0.07]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* face -------------------------------------------------------------- */}
      <div className="pointer-events-none absolute left-1/2 top-[4.2rem] z-10 aspect-[0.743/1] h-[54svh] -translate-x-1/2 sm:h-[58svh] lg:bottom-0 lg:left-auto lg:right-[2vw] lg:top-auto lg:h-[94svh] lg:translate-x-0">
        <div ref={faceRef} className="hero-face h-full w-full opacity-0">
          <ThreeDFace className="h-full w-full" />
        </div>
      </div>

      {/* copy -------------------------------------------------------------- */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-[90rem] flex-col justify-end px-5 pb-14 pt-24 sm:px-8 lg:pb-20">
        <h1 className="sr-only">Shivam Singh — Data Analyst</h1>

        <div
          ref={nameRef}
          className="relative z-20 -mb-2 mt-[38svh] select-none font-display font-bold uppercase leading-[0.8] tracking-[-0.04em] sm:mt-[42svh] lg:absolute lg:left-8 lg:top-[15svh] lg:z-0 lg:mt-0 lg:mb-0"
          style={{ fontSize: "clamp(4.2rem, min(15vw, 26svh), 15rem)" }}
        >
          <Chars text="SHIVAM" />
          <span className="block overflow-hidden pb-[0.06em] text-outline" aria-hidden>
            {"SINGH".split("").map((c, i) => (
              <span key={i} className="hero-char inline-block will-change-transform">
                {c}
              </span>
            ))}
          </span>
        </div>

        <div className="relative z-20 max-w-xl">
          <p data-hero className="flex items-center gap-4 font-display text-lg font-semibold uppercase tracking-[0.32em] text-white sm:text-2xl lg:text-3xl">
            <span className="h-px w-10 bg-crimson shadow-[0_0_12px_#e11d2e] sm:w-14" />
            Data Analyst
          </p>
          <p data-hero className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
            I turn data into insights, visualizations, and decisions.
          </p>
          <p data-hero className="mt-2 text-xs uppercase tracking-[0.25em] text-white/35">
            BCA Student · Data Analysis Enthusiast
          </p>

          <div data-hero className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic>
              <a href="#projects" className="btn-primary">
                View my work
              </a>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.resume} download="Shivam_Singh_Resume_v5.pdf" className="btn-ghost">
                Download resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-link">
                Contact me
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.6rem] uppercase tracking-[0.3em] text-white/40 sm:flex">
        Scroll
        <span className="relative h-9 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-full animate-scrollcue bg-crimson" />
        </span>
      </a>
    </section>
  );
}
