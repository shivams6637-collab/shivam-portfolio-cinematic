import { Github, Linkedin, Mail } from "lucide-react";
import { LINKS } from "@/lib/data";

export default function Footer() {
  const a = "text-white/45 transition-colors hover:text-crimson-soft";
  return (
    <footer className="border-t border-white/[0.06] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="font-display text-sm font-bold tracking-[0.2em]">
          SHIVAM<span className="text-crimson">.S</span>
          <span className="ml-4 font-body text-xs font-normal tracking-normal text-white/35">© {new Date().getFullYear()} Shivam Singh</span>
        </p>
        <div className="flex items-center gap-6">
          <a className={a} href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
          <a className={a} href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
          <a className={a} href={`mailto:${LINKS.email}`} aria-label="Email"><Mail size={19} /></a>
        </div>
      </div>
    </footer>
  );
}
