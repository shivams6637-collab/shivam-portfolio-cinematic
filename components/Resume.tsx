import { Download, FileText } from "lucide-react";
import { LINKS } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Tilt from "./Tilt";

export default function Resume() {
  return (
    <section id="resume" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <Tilt className="glass-card relative overflow-hidden p-8 sm:p-14 lg:p-20" max={2.5}>
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-crimson/25 blur-[110px]" />
          <p className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-crimson-soft">
            <span>06</span>
            <span className="h-px w-10 bg-crimson/60" />
            <span className="text-white/50">Resume</span>
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,8vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">My resume</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            My experience, projects, education and skills in one page, ready to read or download.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href={LINKS.resume} download="Shivam_Singh_Resume_v5.pdf" className="btn-primary">
                <Download size={16} aria-hidden /> Download resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href={LINKS.resume} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FileText size={16} aria-hidden /> View online
              </a>
            </Magnetic>
          </div>
        </Tilt>
      </Reveal>
    </section>
  );
}
