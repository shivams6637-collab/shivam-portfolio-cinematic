"use client";

/**
 * ThreeDFace — wrapper around the WebGL face.
 *  1. Shows a static poster of the real photo immediately (fast first paint).
 *  2. Lazy-loads Three.js + the canvas only when WebGL is available.
 *  3. Cross-fades poster -> WebGL when ready.
 *  4. Falls back to a CSS-parallax poster if WebGL is missing / fails / data-saver.
 *  5. Pauses rendering when the hero is off-screen.
 */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { FACE } from "@/lib/faceConfig";
import { usePointerRef } from "@/lib/pointer";

const FaceCanvas = dynamic(() => import("./FaceCanvas"), { ssr: false });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

const MASK = "linear-gradient(to bottom, #000 62%, transparent 96%)";

/** Static poster + gentle CSS parallax (used before WebGL is ready, and as the fallback). */
function Poster({ animate, hidden, pointer }: { animate: boolean; hidden: boolean; pointer: ReturnType<typeof usePointerRef> }) {
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!animate) return;
    let raf = 0;
    let yaw = 0;
    let pitch = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const p = pointer.current;
      const t = (now - t0) / 1000;
      const el = img.current;
      if (el) {
        const follow = p.active && p.fine && now - p.last < 4500;
        const ty = follow ? ((p.x / window.innerWidth) * 2 - 1) * 7 : Math.sin(t * 0.33) * 4;
        const tp = follow ? ((p.y / window.innerHeight) * 2 - 1) * -4 : Math.sin(t * 0.27) * 1.5;
        yaw += (ty - yaw) * 0.05;
        pitch += (tp - pitch) * 0.05;
        el.style.transform = `perspective(1000px) rotateY(${yaw.toFixed(2)}deg) rotateX(${pitch.toFixed(2)}deg) scale(${(1 + Math.sin(t * 1.05) * 0.003).toFixed(4)})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [animate, pointer]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={img}
      src={FACE.color}
      alt="Portrait of Shivam Singh"
      width={864}
      height={1163}
      decoding="async"
      draggable={false}
      className="absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-700"
      style={{ opacity: hidden ? 0 : 1, WebkitMaskImage: MASK, maskImage: MASK, transformOrigin: "50% 45%" }}
    />
  );
}

export default function ThreeDFace({ className = "" }: { className?: string }) {
  const pointer = usePointerRef();
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"checking" | "webgl" | "fallback">("checking");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(rm.matches);
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const saveData = !!nav.connection?.saveData;
    setMode(webglAvailable() && !saveData ? "webgl" : "fallback");
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={`relative ${className}`} aria-label="Interactive portrait of Shivam Singh" role="img">
      <Poster animate={mode === "fallback" && !reduced} hidden={mode === "webgl" && ready} pointer={pointer} />
      {mode === "webgl" && (
        <FaceCanvas
          pointer={pointer}
          reduced={reduced}
          active={visible}
          onReady={() => setReady(true)}
          onFail={() => setMode("fallback")}
        />
      )}
    </div>
  );
}
