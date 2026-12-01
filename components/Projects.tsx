import { ArrowUpRight, Github } from "lucide-react";
import { LINKS, projects, type Project } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tilt from "./Tilt";

/** Decorative (not a screenshot) visual for each card. */
function Visual({ id, number }: { id: string; number: string }) {
  return (
    <div className={`relative h-52 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-crimson-deep/50 via-coal to-ink sm:h-64 ${id === "stockviz" ? "h-64 border-emerald-300/15 bg-gradient-to-br from-emerald-950/50 via-[#09110f] to-ink sm:h-80 lg:h-auto lg:min-h-[23rem] lg:w-1/2" : ""}`}>
      <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px)", backgroundSize: "34px 34px" }} />
      {id === "stockviz" ? (
        <div aria-hidden className="absolute inset-3 flex flex-col rounded-xl border border-white/10 bg-[#080d0c]/95 p-3 shadow-2xl shadow-black/40 sm:inset-5 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-300/20 bg-emerald-300/[0.08] text-[0.65rem] font-bold text-emerald-200">S</span>
              <div>
                <p className="text-[0.65rem] font-semibold tracking-wide text-white/90">StockViz</p>
                <p className="text-[0.48rem] uppercase tracking-[0.18em] text-white/35">Market platform</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-2 py-1 text-[0.48rem] uppercase tracking-wider text-emerald-200/80">
              <span className="h-1 w-1 rounded-full bg-emerald-300 motion-safe:animate-pulse" />
              WebSocket data
            </span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_5.5rem] gap-3 pt-3 sm:grid-cols-[1fr_7rem] sm:gap-4 sm:pt-4">
            <div className="flex min-h-0 flex-col">
              <p className="text-[0.52rem] uppercase tracking-[0.2em] text-white/35">Market overview</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-white/85 sm:text-sm">Interactive charts</p>
                <span className="rounded border border-white/10 px-1.5 py-0.5 text-[0.46rem] text-white/45">1D</span>
              </div>
              <div className="relative mt-2 min-h-0 flex-1 overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.015]">
                <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)", backgroundSize: "28px 22px" }} />
                <svg viewBox="0 0 480 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                  <defs>
                    <linearGradient id="stockviz-chart-fill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#6ee7b7" stopOpacity=".24" />
                      <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 94 C24 88 30 76 52 82 S82 92 104 70 S140 78 160 60 S190 68 214 48 S244 64 270 42 S306 53 328 34 S360 48 382 27 S420 39 440 17 S462 25 480 11 V120 H0 Z" fill="url(#stockviz-chart-fill)" />
                  <path d="M0 94 C24 88 30 76 52 82 S82 92 104 70 S140 78 160 60 S190 68 214 48 S244 64 270 42 S306 53 328 34 S360 48 382 27 S420 39 440 17 S462 25 480 11" fill="none" stroke="#6ee7b7" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <p className="mt-2 text-[0.48rem] text-white/35">Historical data · Technical indicators</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[0.52rem] uppercase tracking-[0.2em] text-white/35">Markets</p>
              {[
                { label: "Stocks", tone: "bg-emerald-300/70" },
                { label: "Heatmap", tone: "bg-emerald-300/45" },
                { label: "Screeners", tone: "bg-amber-300/50" },
                { label: "News", tone: "bg-emerald-300/35" },
              ].map(({ label, tone }) => (
                <div key={label} className="flex flex-1 items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2">
                  <span className="text-[0.52rem] text-white/55">{label}</span>
                  <span className={`h-1 w-1 rounded-full ${tone}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="absolute -right-4 -top-10 font-display text-[9rem] font-bold leading-none text-outline opacity-60 sm:text-[11rem]">{number}</div>
          {id === "srms" ? (
            <div className="absolute inset-x-6 bottom-6 space-y-2">
              {[78, 64, 90, 52].map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-crimson" />
                  <span className="h-2 rounded-full bg-white/20" style={{ width: `${w}%` }} />
                  <span className="h-2 w-8 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          ) : (
            <div className="absolute inset-x-6 bottom-6 space-y-2">
              <div className="h-7 w-2/3 rounded-2xl rounded-bl-sm bg-white/15" />
              <div className="ml-auto h-7 w-1/2 rounded-2xl rounded-br-sm bg-crimson/70" />
              <div className="h-7 w-3/5 rounded-2xl rounded-bl-sm bg-white/10" />
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <Tilt className={`glass-card flex h-full flex-col p-4 transition-colors duration-500 sm:p-5 ${p.featured ? "border-emerald-300/15 bg-gradient-to-br from-emerald-300/[0.035] via-white/[0.025] to-white/[0.015] lg:flex-row lg:gap-6" : ""}`} max={5}>
      <Visual id={p.id} number={p.number} />
      <div className={`flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3 ${p.featured ? "lg:py-5" : ""}`}>
        <p className={`text-[0.68rem] uppercase tracking-[0.3em] ${p.featured ? "text-emerald-200/80" : "text-crimson-soft"}`}>{p.kind}</p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-white/60">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5 !text-[0.7rem]">
            <Github size={15} aria-hidden /> {p.featured ? "GitHub Repository" : "GitHub"}
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 !text-[0.7rem]">
              Live demo <ArrowUpRight size={15} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </Tilt>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading index="03" label="Selected work" title="Projects" intro="Hands-on projects built while learning. Each links to the real code on GitHub." />

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1} className={`h-full ${p.featured ? "lg:col-span-2" : ""}`}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white">
          More on GitHub
          <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
        </a>
      </Reveal>
    </section>
  );
}
