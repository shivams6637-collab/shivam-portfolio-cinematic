"use client";

/**
 * FaceCanvas — the WebGL scene for the hero portrait.
 *
 * Default: a 2.5D "depth relief" built from the real photo
 *   plane mesh  +  vertex displacement from face-depth.png
 *   +  fragment lighting (key / red rim / cool fill) derived from that depth
 *   +  slight eye-region re-sampling for cursor-following eyes.
 *
 * Optional: a real GLB head (FACE.glbUrl) rendered inside the same rotating rig,
 * so swapping later needs no website redesign.
 *
 * Motion: pointer -> target yaw/pitch -> exponentially damped (frame-rate independent).
 */
import * as THREE from "three";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Component, Suspense, useEffect, useMemo, useRef } from "react";
import { FACE } from "@/lib/faceConfig";
import type { PointerState } from "@/lib/pointer";

const VERT = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDisp;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float d = texture2D(uDepthMap, uv).r;
    vec3 p = position;
    p.z += (d - 0.30) * uDisp;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uColor;
  uniform sampler2D uDepthMap;
  uniform vec2 uTexel;
  uniform vec2 uLook;
  uniform vec2 uLight;
  uniform vec2 uEyeL;
  uniform vec2 uEyeR;
  uniform float uReveal;
  varying vec2 vUv;

  float eyeMask(vec2 uv, vec2 c) {
    vec2 q = (uv - c) / vec2(0.024, 0.0105);
    return 1.0 - smoothstep(0.45, 1.0, length(q));
  }

  void main() {
    // --- eye tracking: shift the iris region a few pixels toward the look target
    vec2 uv = vUv;
    float m = eyeMask(uv, uEyeL) + eyeMask(uv, uEyeR);
    uv -= uLook * vec2(0.0050, 0.0026) * m;

    vec4 tex = texture2D(uColor, uv);
    float a = tex.a;

    // --- normal from depth map
    vec2 e = uTexel * 2.0;
    float dL = texture2D(uDepthMap, vUv - vec2(e.x, 0.0)).r;
    float dR = texture2D(uDepthMap, vUv + vec2(e.x, 0.0)).r;
    float dD = texture2D(uDepthMap, vUv - vec2(0.0, e.y)).r;
    float dU = texture2D(uDepthMap, vUv + vec2(0.0, e.y)).r;
    vec3 n = normalize(vec3((dL - dR) * 22.0, (dD - dU) * 22.0, 1.0));

    // --- cinematic lights
    vec3 keyDir  = normalize(vec3(-0.55 + uLight.x * 0.35, 0.60 - uLight.y * 0.30, 0.75));
    vec3 redDir  = normalize(vec3( 0.85, -0.10, 0.45));
    vec3 coolDir = normalize(vec3(-0.90, -0.10, 0.30));
    float key  = clamp(dot(n, keyDir), 0.0, 1.0);
    float redF = clamp(dot(n, redDir), 0.0, 1.0);
    float coolF = clamp(dot(n, coolDir), 0.0, 1.0);

    vec3 col = tex.rgb;
    col *= 1.0 + (key - 0.75) * 0.60;                       // key light shaping
    col += vec3(0.90, 0.10, 0.16) * max(redF - 0.50, 0.0) * 0.38;   // red accent
    col += vec3(0.28, 0.32, 0.85) * max(coolF - 0.50, 0.0) * 0.22;  // cool fill

    // --- rim light from the silhouette (soft, 2 taps each side)
    float aR = 0.5 * (texture2D(uColor, vUv + vec2(0.006, 0.0)).a + texture2D(uColor, vUv + vec2(0.015, 0.0)).a);
    float aL = 0.5 * (texture2D(uColor, vUv - vec2(0.006, 0.0)).a + texture2D(uColor, vUv - vec2(0.015, 0.0)).a);
    float rimR = a * (1.0 - aR);
    float rimL = a * (1.0 - aL);
    col += vec3(1.0, 0.13, 0.20) * rimR * 0.85 + vec3(0.40, 0.40, 0.95) * rimL * 0.40;

    // --- fade the lower body into the dark page, entrance fade
    float fade = smoothstep(0.04, 0.38, vUv.y);
    gl_FragColor = vec4(col, a * fade * uReveal);
  }
`;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const damp = (cur: number, target: number, rate: number, dt: number) =>
  cur + (target - cur) * (1 - Math.exp(-rate * dt));

interface RigProps {
  pointer: React.MutableRefObject<PointerState>;
  reduced: boolean;
  onReady: () => void;
  children: (api: { look: React.MutableRefObject<THREE.Vector2>; light: React.MutableRefObject<THREE.Vector2>; reveal: React.MutableRefObject<number> }) => React.ReactNode;
}

/** Rotating rig: handles pointer -> head rotation, idle breathing, eye target. */
function Rig({ pointer, reduced, onReady, children }: RigProps) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const { viewport, gl } = useThree();
  const cur = useRef({ yaw: 0, pitch: 0 });
  const look = useRef(new THREE.Vector2(0, 0));
  const light = useRef(new THREE.Vector2(0, 0));
  const reveal = useRef(0);
  const rect = useRef({ cx: 0, cy: 0 });
  const frame = useRef(0);
  const readyFired = useRef(false);

  // fit the portrait inside the canvas ("contain"), same as the static poster
  const fitH = Math.min(viewport.height, viewport.width / FACE.aspect) * 0.995;

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const t = state.clock.elapsedTime;
    const p = pointer.current;

    // refresh canvas centre now and then (cheap)
    if (frame.current++ % 20 === 0) {
      const r = gl.domElement.getBoundingClientRect();
      rect.current.cx = r.left + r.width / 2;
      rect.current.cy = r.top + r.height * 0.34; // face centre (not image centre)
    }

    const followPointer = !reduced && p.active && p.fine && performance.now() - p.last < 4500;

    // normalised pointer relative to the face, -1..1
    let nx = 0;
    let ny = 0;
    if (followPointer) {
      nx = clamp((p.x - rect.current.cx) / (window.innerWidth * 0.5), -1, 1);
      ny = clamp((p.y - rect.current.cy) / (window.innerHeight * 0.5), -1, 1);
    }

    // ---- head target (yaw = left/right, pitch = up/down) -------------------
    let tYaw = 0;
    let tPitch = 0;
    if (!reduced) {
      if (followPointer) {
        tYaw = nx * FACE.maxYaw;
        tPitch = ny * FACE.maxPitch; // cursor above -> negative pitch -> looks up
      } else {
        // idle / touch fallback: slow, gentle wander
        tYaw = Math.sin(t * 0.33) * 0.07 + Math.sin(t * 0.13) * 0.03;
        tPitch = Math.sin(t * 0.27 + 1.2) * 0.03;
      }
      // always-on micro breathing sway
      tYaw += Math.sin(t * 0.62) * 0.008;
      tPitch += Math.sin(t * 1.05) * 0.006;
    }
    cur.current.yaw = damp(cur.current.yaw, tYaw, 2.3, dt);
    cur.current.pitch = damp(cur.current.pitch, tPitch, 2.3, dt);

    // ---- eyes (a bit quicker than the head so they "lead" the movement) -----
    let lx = 0;
    let ly = 0;
    if (!reduced) {
      if (followPointer) {
        lx = nx;
        ly = -ny;
      } else {
        lx = Math.sin(t * 0.5) * 0.45;
        ly = Math.cos(t * 0.37) * 0.2;
      }
    }
    look.current.x = damp(look.current.x, lx, 6, dt);
    look.current.y = damp(look.current.y, ly, 6, dt);
    light.current.x = damp(light.current.x, nx, 1.6, dt);
    light.current.y = damp(light.current.y, ny, 1.6, dt);

    if (group.current) {
      group.current.rotation.set(cur.current.pitch, cur.current.yaw, -cur.current.yaw * 0.03);
    }
    if (inner.current) {
      const b = reduced ? 0 : Math.sin(t * 1.05);
      inner.current.scale.set(1 + b * 0.0022, 1 + b * 0.0045, 1);
      inner.current.position.y = b * 0.004 * fitH;
    }

    reveal.current = Math.min(1, reveal.current + dt / 1.1);
    if (!readyFired.current && reveal.current > 0.08) {
      readyFired.current = true;
      onReady();
    }
  });

  return (
    <group ref={group} scale={fitH}>
      <group ref={inner}>{children({ look, light, reveal })}</group>
    </group>
  );
}

/** The photo-based 2.5D relief mesh. Geometry is 1 unit tall. */
function DepthFace({ look, light, reveal }: { look: React.MutableRefObject<THREE.Vector2>; light: React.MutableRefObject<THREE.Vector2>; reveal: React.MutableRefObject<number> }) {
  const [color, depth] = useLoader(THREE.TextureLoader, [FACE.color, FACE.depth]);

  const material = useMemo(() => {
    // Raw sRGB values are passed straight through (no colour-space conversion),
    // so the face keeps exactly the colours of the photo.
    color.colorSpace = THREE.NoColorSpace;
    color.anisotropy = 4;
    color.needsUpdate = true;
    depth.colorSpace = THREE.NoColorSpace;
    depth.generateMipmaps = false;
    depth.minFilter = THREE.LinearFilter;
    depth.magFilter = THREE.LinearFilter;
    depth.needsUpdate = true;

    const img = depth.image as { width: number; height: number };
    return new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: color },
        uDepthMap: { value: depth },
        uTexel: { value: new THREE.Vector2(1 / img.width, 1 / img.height) },
        uDisp: { value: FACE.depthStrength },
        uLook: { value: new THREE.Vector2() },
        uLight: { value: new THREE.Vector2() },
        uEyeL: { value: new THREE.Vector2(...FACE.leftEye) },
        uEyeR: { value: new THREE.Vector2(...FACE.rightEye) },
        uReveal: { value: 0 },
      },
    });
  }, [color, depth]);

  useFrame(() => {
    material.uniforms.uLook.value.copy(look.current);
    material.uniforms.uLight.value.copy(light.current);
    material.uniforms.uReveal.value = reveal.current;
  });

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh>
      <planeGeometry args={[FACE.aspect, 1, 96, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/** OPTIONAL: real 3D head. Only used when FACE.glbUrl is set. */
function GlbHead({ url, look }: { url: string; look: React.MutableRefObject<THREE.Vector2> }) {
  const gltf = useLoader(GLTFLoader, url);
  const eyes = useMemo(() => {
    const found: THREE.Object3D[] = [];
    gltf.scene.traverse((o) => {
      if (/eye/i.test(o.name) && !/lash|brow|lid/i.test(o.name)) found.push(o);
    });
    return found;
  }, [gltf]);

  useFrame(() => {
    // gentle eye rotation if the model has eye nodes named "*eye*"
    eyes.forEach((e) => {
      e.rotation.y = look.current.x * 0.25;
      e.rotation.x = -look.current.y * 0.18;
    });
  });

  // Normalise size: scale the model so it is ~1 unit tall and centred.
  const { scale, offset } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 1 / Math.max(size.y, 0.0001);
    return { scale: s, offset: center.multiplyScalar(-s) };
  }, [gltf]);

  return <primitive object={gltf.scene} scale={scale} position={offset} />;
}

class SceneBoundary extends Component<
  { fallback: React.ReactNode; onError: () => void; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function FaceCanvas({
  pointer,
  reduced,
  active,
  onReady,
  onFail,
}: {
  pointer: React.MutableRefObject<PointerState>;
  reduced: boolean;
  active: boolean; // false when hero is off-screen -> stop rendering
  onReady: () => void;
  onFail: () => void;
}) {
  return (
    <Canvas
      className="!absolute inset-0"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 30, near: 0.1, far: 30 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onFail();
        });
      }}
    >
      <SceneBoundary onError={onFail} fallback={null}>
        <Suspense fallback={null}>
          <Rig pointer={pointer} reduced={reduced} onReady={onReady}>
            {({ look, light, reveal }) =>
              FACE.glbUrl ? (
                <>
                  <ambientLight intensity={0.5} color="#8f8fff" />
                  <directionalLight position={[-2, 3, 4]} intensity={2.2} color="#ffffff" />
                  <directionalLight position={[3, 0.5, -1]} intensity={3} color="#ff2a3a" />
                  <pointLight position={[-3, -1, 2]} intensity={6} color="#5a5aff" />
                  <GlbHead url={FACE.glbUrl} look={look} />
                </>
              ) : (
                <DepthFace look={look} light={light} reveal={reveal} />
              )
            }
          </Rig>
        </Suspense>
      </SceneBoundary>
    </Canvas>
  );
}
