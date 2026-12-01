import { education, experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading index="05" label="Journey" title="Experience" />

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div className="space-y-5">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.08}>
              <article className="glass-card p-6 sm:p-9">
                <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{e.role}</h3>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-crimson-soft">{e.org}</p>
                <ul className="mt-6 space-y-3 text-[0.95rem] leading-relaxed text-white/60 sm:text-base">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-4 shrink-0 bg-crimson" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <h3 className="mb-6 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-white/40">Education</h3>
          <ol className="space-y-8 border-l border-white/10 pl-6">
            {education.map((e) => (
              <li key={e.title + e.years} className="relative">
                <span className="absolute -left-[1.85rem] top-2 h-2 w-2 rounded-full bg-crimson shadow-[0_0_10px_2px_rgba(225,29,46,.6)]" />
                <p className="font-display text-sm tracking-[0.2em] text-crimson-soft">{e.years}</p>
                <p className="mt-1 text-lg font-medium text-white">{e.title}</p>
                <p className="mt-1 text-sm text-white/50">{e.place}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
