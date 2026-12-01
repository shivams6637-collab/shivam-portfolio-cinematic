import { stats } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";
import Tilt from "./Tilt";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading index="01" label="Who I am" title="About me" />

      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal className="space-y-6 text-lg leading-relaxed text-white/70 sm:text-xl">
          <p className="text-white">
            I&apos;m <span className="text-crimson-soft">Shivam Singh</span>, a BCA student passionate about Data Analytics and technology.
          </p>
          <p>
            I enjoy working with data, finding meaningful patterns, building dashboards, and turning raw information into useful insights. My
            toolkit is Excel, Power BI, SQL and Python, and I&apos;m comfortable collecting, cleaning and visualising data to support clear,
            informed decisions.
          </p>
          <p>
            I&apos;m a quick learner who has picked up hands-on experience through academic projects, a data analyst internship and campus data
            work. I&apos;m looking to apply an organised, detail-oriented and analytical approach in a data analysis or operations role.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <Tilt className="glass-card h-full p-5 sm:p-7">
                <div className="font-display text-5xl font-bold text-white sm:text-6xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-crimson-soft">{s.label}</div>
                <div className="mt-1 text-sm text-white/45">{s.sub}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
