/**
 * Central configuration for the interactive hero face.
 *
 * 2.5D mode (default): a photo-based depth effect built from YOUR photo.
 *   - color : cut-out portrait (RGBA, transparent background)
 *   - depth : greyscale depth map (white = closer to camera)
 * Real 3D mode (optional): put a .glb in /public/models/ and set `glbUrl`.
 *
 * See public/models/README.md for details.
 */
export const FACE = {
  color: "/models/face/face-color.webp",
  depth: "/models/face/face-depth.png",

  /** Set to e.g. "/models/shivam-head.glb" to switch to a real 3D model. */
  glbUrl: null as string | null,

  /** width / height of the portrait texture */
  aspect: 0.7429553264604811,

  /** Eye centres in texture UV space (x right, y UP). From face-meta.json. */
  leftEye: [0.4162812210915819, 1 - 0.2804123711340206] as [number, number],
  rightEye: [0.5846438482886216, 1 - 0.27628865979381445] as [number, number],

  /** Head rotation limits in radians (kept deliberately small / subtle). */
  maxYaw: 0.17, // ~10 degrees left/right
  maxPitch: 0.1, // ~6 degrees up/down

  /** How far the displaced mesh pops out (in units of face height). */
  depthStrength: 0.17,
};
