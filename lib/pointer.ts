"use client";
import { useEffect, useRef } from "react";

export interface PointerState {
  x: number; // client px
  y: number;
  active: boolean; // pointer is inside the window and moved recently
  last: number; // performance.now() of last move
  fine: boolean; // device has a real mouse / trackpad
}

/** One shared, ref-based pointer tracker (no React re-renders). */
export function usePointerRef() {
  const ref = useRef<PointerState>({ x: 0, y: 0, active: false, last: 0, fine: false });

  useEffect(() => {
    const s = ref.current;
    s.fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e: PointerEvent) => {
      s.x = e.clientX;
      s.y = e.clientY;
      s.active = true;
      s.last = performance.now();
    };
    const leave = () => {
      s.active = false;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  return ref;
}

