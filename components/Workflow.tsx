"use client";
import { useEffect, useRef } from "react";
import { workflow } from "@/lib/data";
import { getGsap } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";

export default function Workflow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".wf-step");
      if (reduce) {
        steps.forEach((s) => s.classList.add("is-active"));
        gsap.set(".wf-line-fill", { scaleY: 1 });
        return;
      }
      gsap.fromTo(
        ".wf-line-fill",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".wf-list", start: "top 65%", end: "bottom 65%", scrub: 0.6 } }
      );
      steps.forEach((s) => {
        ScrollTrigger.create({
          trigger: s,
          start: "top 65%",
          onEnter: () => s.classList.add("is-active"),
          onLeaveBack: () => s.classList.remove("is-active"),
        });
        gsap.fromTo(
          s.querySelector(".wf-body"),
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 80%", once: true } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="workflow" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading index="04" label="How I work" title="Data workflow" intro="Five steps I follow to get from messy raw data to something people can act on." />
        </div>

        <div className="wf-list relative pl-10 sm:pl-14">
          <div className="absolute bottom-0 left-[0.45rem] top-2 w-px bg-white/10 sm:left-[0.7rem]">
            <div className="wf-line-fill h-full w-full origin-top bg-crimson shadow-[0_0_14px_2px_rgba(225,29,46,.8)]" />
          </div>

          {workflow.map((s) => (
            <div key={s.n} className="wf-step group relative pb-14 last:pb-0 sm:pb-20">
              <span className="wf-dot absolute -left-10 top-3 h-3.5 w-3.5 rounded-full border border-white/30 bg-ink transition-all duration-500 sm:-left-14 sm:h-4 sm:w-4" />
              <div className="wf-body">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm tracking-[0.3em] text-crimson-soft">{s.n}</span>
                  <h3 className="wf-title font-display text-3xl font-bold tracking-tight text-white/30 transition-colors duration-500 sm:text-5xl">{s.title}</h3>
                </div>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
