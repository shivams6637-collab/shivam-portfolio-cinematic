"use client";
import { useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { LINKS } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Magnetic from "./Magnetic";

type Fields = { name: string; email: string; message: string; botcheck: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "unconfigured" | "error";

const empty: Fields = { name: "", email: "", message: "", botcheck: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k as keyof Errors]) setErrors({ ...errors, [k]: undefined });
  };

  const mailto = () => {
    const subject = encodeURIComponent(`Portfolio message from ${f.name || "a visitor"}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    return `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (res.status === 503) return setStatus("unconfigured");
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setF(empty);
    } catch {
      setStatus("error");
    }
  };

  const field =
    "mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-white/25 focus:border-crimson focus:bg-white/[0.06]";
  const link = "group inline-flex items-center gap-4 text-lg text-white/70 transition-colors hover:text-white sm:text-xl";

  return (
    <section id="contact" className="relative mx-auto max-w-[90rem] px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(225,29,46,.18),transparent_70%)]" />
      <SectionHeading index="07" label="Contact" title="Let's work together" intro="Have an opportunity, a question, or just want to say hello? I'd love to hear from you." />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <ul className="space-y-6">
            <li>
              <a className={link} href={`mailto:${LINKS.email}`}>
                <Mail size={20} className="text-crimson" aria-hidden />
                <span className="break-all">{LINKS.email}</span>
              </a>
            </li>
            <li>
              <a className={link} href={`tel:${LINKS.phone}`}>
                <Phone size={20} className="text-crimson" aria-hidden />
                {LINKS.phone}
              </a>
            </li>
            <li>
              <a className={link} href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} className="text-crimson" aria-hidden />
                LinkedIn
              </a>
            </li>
            <li>
              <a className={link} href={LINKS.github} target="_blank" rel="noopener noreferrer">
                <Github size={20} className="text-crimson" aria-hidden />
                GitHub
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass-card space-y-5 p-6 sm:p-9">
            <div>
              <label htmlFor="c-name" className="text-xs uppercase tracking-[0.2em] text-white/50">Name</label>
              <input id="c-name" name="name" autoComplete="name" className={`${field} ${errors.name ? "border-rose-400/70" : "border-white/10"}`} value={f.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} placeholder="Your name" />
              {errors.name && <p id="e-name" className="mt-1.5 text-sm text-rose-300">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="text-xs uppercase tracking-[0.2em] text-white/50">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" className={`${field} ${errors.email ? "border-rose-400/70" : "border-white/10"}`} value={f.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} placeholder="you@example.com" />
              {errors.email && <p id="e-email" className="mt-1.5 text-sm text-rose-300">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="c-message" className="text-xs uppercase tracking-[0.2em] text-white/50">Message</label>
              <textarea id="c-message" name="message" rows={5} className={`${field} resize-y ${errors.message ? "border-rose-400/70" : "border-white/10"}`} value={f.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} placeholder="How can I help?" />
              {errors.message && <p id="e-message" className="mt-1.5 text-sm text-rose-300">{errors.message}</p>}
            </div>

            {/* honeypot */}
            <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={f.botcheck} onChange={set("botcheck")} />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Magnetic>
                <button type="submit" disabled={status === "sending"} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                  <Send size={16} aria-hidden /> {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </Magnetic>
            </div>

            <div aria-live="polite" className="text-sm leading-relaxed">
              {status === "success" && <p className="text-emerald-300">Thank you! Your message was sent.</p>}
              {status === "unconfigured" && (
                <p className="text-amber-200">
                  The contact form isn&apos;t connected to an email service yet, so nothing was sent.{" "}
                  <a className="underline decoration-crimson underline-offset-4" href={mailto()}>Open it in your email app instead</a> or write to {LINKS.email}.
                </p>
              )}
              {status === "error" && (
                <p className="text-rose-300">
                  Something went wrong and your message was not sent.{" "}
                  <a className="underline decoration-crimson underline-offset-4" href={mailto()}>Email me directly</a>.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
