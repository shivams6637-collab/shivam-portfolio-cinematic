# /public/models — the 3D face

## What is here now (2.5D, built from your real photo)
`face/face-color.webp`  cut-out portrait (transparent background)
`face/face-depth.png`   greyscale depth map (white = closer to camera)
`face/face-meta.json`   aspect ratio + eye positions (copied into `lib/faceConfig.ts`)

`components/FaceCanvas.tsx` turns these into a displaced, lit mesh that rotates with the cursor.

## Using a REAL 3D head (GLB) later
1. Create/export a head model (e.g. from Ready Player Me, a photogrammetry/scan app, or Blender).
2. Export as **.glb**, compress it (textures <= 2048px, ideally < 3 MB; `gltf-transform optimize` helps).
3. Put it here: `public/models/shivam-head.glb`
4. Open `lib/faceConfig.ts` and set:  `glbUrl: "/models/shivam-head.glb"`
5. Save. The same rig (cursor rotation, breathing, lighting) now drives the GLB.
   Eye tracking works if the model has nodes whose names contain "eye" (e.g. `EyeLeft`, `EyeRight`).
   Adjust `maxYaw` / `maxPitch` in the same file if needed.

If the GLB fails to load, the site falls back to the poster image automatically.
