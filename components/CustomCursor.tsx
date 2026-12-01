"use client";
import { useEffect, useRef } from "react";

/** Glowing dot + trailing ring. Desktop (fine pointer) only; native cursor kept for text fields. */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    root.classList.add("cursor-on");

    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      raf = 0;
    const d = dot.current!;
    const r = ring.current!;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      d.style.opacity = "1";
      r.style.opacity = "1";
      d.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      const t = e.target as Element | null;
      const interactive = !!t?.closest("a,button,[data-cursor],summary,label");
      const text = !!t?.closest("input,textarea");
      r.classList.toggle("is-hover", interactive);
      r.classList.toggle("is-text", text);
      d.classList.toggle("is-hover", interactive);
    };
    const down = () => r.classList.add("is-down");
    const up = () => r.classList.remove("is-down");
    const leave = () => {
      d.style.opacity = "0";
      r.style.opacity = "0";
    };
    const loop = () => {
      rx += (x - rx) * 0.17;
      ry += (y - ry) * 0.17;
      r.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("cursor-on");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}
