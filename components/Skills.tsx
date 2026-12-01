import { alsoSkills, skills } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        index="02"
        label="Toolkit"
        title="Skills"
        intro="The tools I use to collect, clean, analyse and present data. I'm still growing, and every project adds to this list."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.name} delay={(i % 3) * 0.07} className="h-full">
            <Tilt className="glass-card group h-full p-6 sm:p-7" max={9}>
              <div className="flex items-start justify-between">
                <span className="font-display text-xs tracking-[0.3em] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_14px_3px_rgba(225,29,46,.7)] transition-transform duration-500 group-hover:scale-150" />
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{s.name}</h3>
              <p className="mt-2 text-sm text-white/50">{s.note}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex flex-wrap items-center gap-3">
        <span className="mr-2 text-[0.7rem] uppercase tracking-[0.3em] text-white/35">Also</span>
        {alsoSkills.map((s) => (
          <span key={s} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-white/60 transition-colors hover:border-crimson/60 hover:text-white">
            {s}
          </span>
        ))}
      </Reveal>
    </section>
  );
}
