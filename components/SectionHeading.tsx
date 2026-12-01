import Reveal from "./Reveal";

export default function SectionHeading({ index, label, title, intro }: { index: string; label: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="flex items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.35em] text-crimson-soft">
        <span>{index}</span>
        <span className="h-px w-10 bg-crimson/60" />
        <span className="text-white/50">{label}</span>
      </p>
      <h2 className="mt-5 font-display text-[clamp(2.4rem,7vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em]">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
