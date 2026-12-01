# Shivam Singh — Cinematic Data Analyst Portfolio

Next.js 14 (App Router) · React 18 · Tailwind · React Three Fiber / Three.js · GSAP · Framer Motion

## Run it on Windows

Install **Node.js 18.17+ (LTS 20 or 22 recommended)** from https://nodejs.org, then open
PowerShell (or Command Prompt) in this folder:

```powershell
npm install
npm run dev
```

Open http://localhost:3000

Production build / check:

```powershell
npm run lint      # TypeScript type-check
npm run build
npm start         # http://localhost:3000
```

> PowerShell says "running scripts is disabled"? Use **Command Prompt (cmd)** instead,
> or run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
> If `npm install` shows peer-dependency errors, run `npm install --legacy-peer-deps`.

## Where things are

| What | Where |
|---|---|
| Links (email, phone, LinkedIn, GitHub), skills, projects, experience, education, workflow text | `lib/data.ts` |
| Resume PDF | `public/resume/Shivam_Singh_Resume_v5.pdf` |
| 3D/2.5D face assets | `public/models/face/` (see `public/models/README.md`) |
| Face behaviour (rotation limits, depth strength, GLB switch) | `lib/faceConfig.ts` |
| WebGL scene + shaders | `components/FaceCanvas.tsx` |
| Face wrapper, poster + WebGL fallback | `components/ThreeDFace.tsx` |
| Hero layout + entrance animation | `components/Hero.tsx` |
| Colours / fonts | `tailwind.config.ts`, `app/layout.tsx`, `styles/globals.css` |
| Contact form backend | `app/api/contact/route.ts` |
| Original photo + asset generator | `assets-source/`, `scripts/generate-face-assets.py` |

## How the cursor tracking works

1. `lib/pointer.ts` stores the cursor position in a ref (no React re-renders).
2. Every frame, `FaceCanvas.tsx` measures the cursor relative to the face and converts it to
   **target yaw** (left/right, max ~10°) and **target pitch** (up/down, max ~6°).
3. The current rotation is **damped exponentially** toward the target (`cur += (target-cur)*(1-e^(-rate·dt))`),
   so movement is slow, smooth and frame-rate independent.
4. Eyes use a faster damp and shift the iris region of the texture a few pixels toward the cursor (shader `uLook`).
5. Breathing sway + slow idle drift run all the time. With no cursor (touch devices) or after 4.5 s of no
   movement, the head returns to the idle drift. `prefers-reduced-motion` disables motion.
6. Rendering pauses when the hero is off-screen. If WebGL is unavailable, fails, or data-saver is on, a CSS
   parallax poster of the same photo is used.

## Contact form

Validation runs in the browser. To actually deliver messages:
1. Get a free access key at https://web3forms.com
2. `copy .env.example .env.local` and put the key in `WEB3FORMS_ACCESS_KEY`
3. Restart `npm run dev`

Without a key the form says clearly that nothing was sent and offers a pre-filled email instead.

## Limitations (please read)

* The face is a **2.5D depth effect built from your photo**, not a true 3D scan. It looks convincing for the
  small head turns used here (~10°); larger turns would reveal it is a relief. The depth map is a procedural
  estimate (not measured), so fine details like the nose profile are approximate.
* The photo background was removed automatically; zoom into the hair edge on a large monitor and, if you
  see a halo, send me the result or re-cut the PNG manually.
* The photo shows a college blazer badge; the lower body fades into the dark page on purpose.
* A real 3D model needs a GLB, see `public/models/README.md`.
