import * as THREE from 'three';
import { createNoise3D } from 'simplex-noise';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export function initCosmicScene() {
/* ── Curl noise (from cosmic-flow reference) ── */
const noise3D = createNoise3D();
const curlScratch = new THREE.Vector3();

function computeCurl(x, y, z) {
  const eps = 0.0001;
  let n1 = noise3D(x, y + eps, z);
  let n2 = noise3D(x, y - eps, z);
  const a = (n1 - n2) / (2 * eps);
  n1 = noise3D(x, y, z + eps);
  n2 = noise3D(x, y, z - eps);
  const b = (n1 - n2) / (2 * eps);
  curlScratch.x = a - b;

  n1 = noise3D(x, y, z + eps);
  n2 = noise3D(x, y, z - eps);
  const c = (n1 - n2) / (2 * eps);
  n1 = noise3D(x + eps, y, z);
  n2 = noise3D(x - eps, y, z);
  const d = (n1 - n2) / (2 * eps);
  curlScratch.y = c - d;

  n1 = noise3D(x + eps, y, z);
  n2 = noise3D(x - eps, y, z);
  const e = (n1 - n2) / (2 * eps);
  n1 = noise3D(x, y + eps, z);
  n2 = noise3D(x, y - eps, z);
  const f = (n1 - n2) / (2 * eps);
  curlScratch.z = e - f;

  return curlScratch.clone().normalize();
}

/* ── Renderer + scene ── */
const MAX_RIPPLES = 6;
const MAX_PARTICLES = 18000;
const PARTICLE_LIFETIME = 3.2;
const PARTICLE_COLORS = ["#6699ff", "#8866ff", "#44bbdd", "#99aaff", "#55ccff", "#bb88ff"];

const canvas = document.getElementById("cosmic");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.setClearColor(0x0a1028, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 0, 22);

const ripples = Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -10, 0));
const moodTint = new THREE.Color(0.42, 0.52, 0.95);
const moodTarget = { tint: moodTint.clone(), strength: 0, bloom: 1.05, cameraZ: 22 };
const moodCurrent = { tint: moodTint.clone(), strength: 0, bloom: 1.05, cameraZ: 22 };

const bgUniforms = {
  uTime: { value: 0 },
  uMouse: { value: new THREE.Vector2(0.5, 0.5) },
  uMouseVel: { value: new THREE.Vector2(0, 0) },
  uPointer: { value: 0 },
  uResolution: { value: new THREE.Vector2(1, 1) },
  uRipples: { value: ripples },
  uMoodTint: { value: moodTint },
  uMoodStrength: { value: 0 },
};

const bgVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const bgFragmentShader = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uMouseVel;
  uniform float uPointer;
  uniform vec2 uResolution;
  uniform vec4 uRipples[${MAX_RIPPLES}];
  uniform vec3 uMoodTint;
  uniform float uMoodStrength;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.8, 0.6, -0.6, 0.8);

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p, int octaves) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 6; i++) {
      if (i >= octaves) break;
      v += a * noise(p);
      p = ROT * p * 2.03 + 0.15;
      a *= 0.5;
    }
    return v;
  }

  float rippleWave(vec2 p, vec4 ripple) {
    float age = uTime - ripple.z;
    if (age < 0.0 || age > 4.0 || ripple.w < 0.5) return 0.0;
    vec2 c = ripple.xy * vec2(uResolution.x / uResolution.y, 1.0) - vec2(0.5 * uResolution.x / uResolution.y, 0.5);
    float dist = length(p - c);
    float wave = sin(dist * 14.0 - age * 9.0);
    return wave * exp(-age * 1.1) * exp(-dist * 2.2) * 0.35;
  }

  float stars(vec2 uv) {
    float s = 0.0;
    for (int i = 0; i < 3; i++) {
      float scale = 120.0 + float(i) * 90.0;
      vec2 p = uv * scale;
      vec2 id = floor(p);
      vec2 gv = fract(p) - 0.5;
      float threshold = 0.985 - float(i) * 0.008;
      float h = hash21(id + float(i) * 17.0);
      if (h > threshold) {
        float size = mix(0.015, 0.04, hash21(id + 31.0));
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + h * 4.0) + h * 6.28);
        s += smoothstep(size, 0.0, length(gv)) * twinkle * (0.35 + h);
      }
    }
    return s;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float t = uTime * 0.06;

    vec2 mouse = (uMouse - 0.5) * vec2(aspect, 1.0);
    vec2 toMouse = p - mouse;
    float mouseField = exp(-length(toMouse) * 2.2);

    p += normalize(toMouse + 0.0001) * mouseField * uPointer * 0.22;
    p += uMouseVel * vec2(aspect, 1.0) * mouseField * 1.6;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      p += vec2(rippleWave(p, uRipples[i]), rippleWave(p + vec2(0.08, 0.05), uRipples[i]));
    }

    vec2 flowP = p;
    vec2 q = vec2(
      fbm(flowP * 0.72 + vec2(t * 0.11, t * 0.07), 5),
      fbm(flowP * 0.72 + vec2(5.2, 1.3) + vec2(-t * 0.05, t * 0.09), 5)
    );
    vec2 r = vec2(
      fbm(flowP * 0.72 + 2.6 * q + vec2(1.7, 9.2) + t * 0.03, 5),
      fbm(flowP * 0.72 + 2.6 * q + vec2(8.3, 2.8) - t * 0.04, 5)
    );
    float flow = fbm(flowP * 0.72 + 3.0 * r + vec2(t * 0.02, -t * 0.03), 6);
    float detail = fbm(flowP * 2.4 + r * 0.5 + t * 0.08, 4);
    flow = mix(flow, detail, 0.18);
    flow = smoothstep(0.05, 0.95, flow);

    vec3 space  = vec3(0.012, 0.014, 0.038);
    vec3 indigo = vec3(0.05, 0.08, 0.32);
    vec3 violet = vec3(0.16, 0.07, 0.30);
    vec3 teal   = vec3(0.02, 0.18, 0.26);
    vec3 cyan   = vec3(0.12, 0.35, 0.55);
    vec3 glow   = mix(vec3(0.42, 0.52, 0.95), uMoodTint, uMoodStrength * 0.72);

    vec3 color = space;
    color = mix(color, indigo, flow * 0.8);
    color = mix(color, violet, smoothstep(0.2, 0.9, r.x) * 0.6);
    color = mix(color, teal, smoothstep(0.15, 0.85, q.y) * 0.55);
    color = mix(color, cyan, smoothstep(0.55, 0.98, detail) * 0.2);
    color = mix(color, color + uMoodTint * 0.12, uMoodStrength * flow * 0.55);
    color += glow * pow(flow, 2.2) * (0.14 + uMoodStrength * 0.06);
    color += glow * mouseField * uPointer * 0.14;

    float stream = sin(p.x * 1.6 + flow * 7.0 + t) * 0.5 + 0.5;
    color += mix(vec3(0.55, 0.65, 1.0), uMoodTint, uMoodStrength * 0.5) * pow(stream, 3.5) * flow * 0.18;
    color += vec3(0.9, 0.95, 1.0) * stars(uv) * 0.9;

    float edgeDist = length((uv - 0.5) * vec2(1.0, 1.0 / aspect));
    color = mix(color, color + vec3(0.03, 0.04, 0.09), smoothstep(0.72, 1.05, edgeDist));

    gl_FragColor = vec4(pow(color, vec3(0.95)), 1.0);
  }
`;

const BG_PLANE_BASE = 140;
const bgPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(BG_PLANE_BASE, BG_PLANE_BASE),
  new THREE.ShaderMaterial({ uniforms: bgUniforms, vertexShader: bgVertexShader, fragmentShader: bgFragmentShader })
);
bgPlane.position.z = -55;
bgPlane.renderOrder = -1;
scene.add(bgPlane);

function fitBgPlane() {
  const dist = camera.position.z - bgPlane.position.z;
  const vFov = THREE.MathUtils.degToRad(camera.fov);
  const viewH = 2 * Math.tan(vFov / 2) * dist;
  const viewW = viewH * camera.aspect;
  const margin = 1.35;
  bgPlane.scale.set((viewW / BG_PLANE_BASE) * margin, (viewH / BG_PLANE_BASE) * margin, 1);
}

/* ── Particle texture ── */
const particleTex = (() => {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.2, "rgba(255,255,255,0.85)");
  g.addColorStop(0.5, "rgba(255,255,255,0.2)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();

const particles = Array.from({ length: MAX_PARTICLES }, () => ({
  active: false,
  position: new THREE.Vector3(),
  velocity: new THREE.Vector3(),
  color: new THREE.Color(),
  baseColor: new THREE.Color(),
  life: 0,
}));

const instancedMesh = new THREE.InstancedMesh(
  new THREE.SphereGeometry(1, 12, 12),
  new THREE.MeshBasicMaterial({
    map: particleTex,
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
  MAX_PARTICLES
);
instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
scene.add(instancedMesh);

const dummy = new THREE.Object3D();
const up = new THREE.Vector3(0, 1, 0);
const quaternion = new THREE.Quaternion();
const emberColor = new THREE.Color("#ff5500");
let spawnIndex = 0;

function pickParticleColor() {
  return PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
}

function textProximity() {
  const dx = smoothMouse.x - 0.5;
  const dy = smoothMouse.y - 0.5;
  const dist = Math.hypot(dx, dy);
  return THREE.MathUtils.lerp(0.82, 1.0, THREE.MathUtils.smoothstep(0, 0.4, dist));
}

function spawnParticle(pos, colorHex, spread = 1.2, brightness = 1) {
  const p = particles[spawnIndex];
  p.active = true;
  p.position.copy(pos);
  p.position.x += (Math.random() - 0.5) * spread;
  p.position.y += (Math.random() - 0.5) * spread;
  p.position.z += (Math.random() - 0.5) * spread * 0.6;
  p.velocity.set(
    (Math.random() - 0.5) * 2.2,
    (Math.random() - 0.5) * 2.2,
    (Math.random() - 0.5) * 1.2
  );
  p.color.set(colorHex).multiplyScalar(brightness);
  p.baseColor.copy(p.color);
  p.life = PARTICLE_LIFETIME;
  spawnIndex = (spawnIndex + 1) % MAX_PARTICLES;
}

function spawnAmbient() {
  const x = (Math.random() - 0.5) * 38;
  const y = (Math.random() - 0.5) * 22;
  spawnParticle(new THREE.Vector3(x, y, (Math.random() - 0.5) * 8), pickParticleColor(), 0.4);
}

/* ── Bloom post-processing ── */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.05,
  0.42,
  0.28
);
composer.addPass(bloomPass);

/* ── Pointer / interaction ── */
const clock = new THREE.Clock();
const mouseWorld = new THREE.Vector3();
const raycaster = new THREE.Raycaster();
const mouseNDC = new THREE.Vector2();
const interactPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const attractors = [];

let targetMouse = { x: 0.5, y: 0.5 };
let smoothMouse = { x: 0.5, y: 0.5 };
let lastMouse = { x: 0.5, y: 0.5 };
let pointerStrength = 0;
let rippleIndex = 0;
let hasPointer = false;

function updateMouseWorld(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  mouseNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  mouseNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(mouseNDC, camera);
  const hit = new THREE.Vector3();
  if (raycaster.ray.intersectPlane(interactPlane, hit)) {
    mouseWorld.copy(hit);
    hasPointer = true;
  }
  setPointer(clientX / window.innerWidth, 1 - clientY / window.innerHeight);
}

function setPointer(x, y) {
  targetMouse.x = x;
  targetMouse.y = y;
}

function spawnRipple(x, y) {
  ripples[rippleIndex].set(x, y, clock.getElapsedTime(), 1);
  rippleIndex = (rippleIndex + 1) % MAX_RIPPLES;
}

function addAttractor() {
  if (!hasPointer) return;
  attractors.push({
    pos: mouseWorld.clone(),
    born: clock.getElapsedTime(),
    life: 9,
  });
  const prox = textProximity();
  for (let i = 0; i < 100; i++) spawnParticle(mouseWorld, "#aabbee", 0.6, 0.72 + (prox - 0.82) * 1.55);
}

window.addEventListener("pointermove", (e) => updateMouseWorld(e.clientX, e.clientY));
window.addEventListener("pointerdown", (e) => {
  updateMouseWorld(e.clientX, e.clientY);
  spawnRipple(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
  addAttractor();
});

function updateResolution() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  composer.setSize(w, h);
  bloomPass.resolution.set(w * dpr, h * dpr);
  const buffer = new THREE.Vector2();
  renderer.getDrawingBufferSize(buffer);
  bgUniforms.uResolution.value.copy(buffer);
  fitBgPlane();
}
window.addEventListener("resize", updateResolution);
updateResolution();

/* ── Animate ── */
(function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.033);
  const t = clock.getElapsedTime();
  bgUniforms.uTime.value = t;

  moodCurrent.tint.lerp(moodTarget.tint, 0.045);
  moodCurrent.strength += (moodTarget.strength - moodCurrent.strength) * 0.045;
  moodCurrent.bloom += (moodTarget.bloom - moodCurrent.bloom) * 0.045;
  moodCurrent.cameraZ += (moodTarget.cameraZ - moodCurrent.cameraZ) * 0.035;
  bgUniforms.uMoodTint.value.copy(moodCurrent.tint);
  bgUniforms.uMoodStrength.value = moodCurrent.strength;
  bloomPass.strength = moodCurrent.bloom;
  camera.position.z = moodCurrent.cameraZ;

  smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.12;
  smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.12;
  const vx = (smoothMouse.x - lastMouse.x) * 60;
  const vy = (smoothMouse.y - lastMouse.y) * 60;
  bgUniforms.uMouseVel.value.set(vx, vy);
  lastMouse.x = smoothMouse.x;
  lastMouse.y = smoothMouse.y;
  bgUniforms.uMouse.value.set(smoothMouse.x, smoothMouse.y);
  pointerStrength += (Math.min(Math.hypot(vx, vy) * 0.35, 1) - pointerStrength) * 0.08;
  bgUniforms.uPointer.value = 0.25 + pointerStrength * 0.75;

  for (let i = 0; i < MAX_RIPPLES; i++) {
    if (t - ripples[i].z > 4) ripples[i].w = 0;
  }

  for (let i = attractors.length - 1; i >= 0; i--) {
    if (t - attractors[i].born > attractors[i].life) attractors.splice(i, 1);
  }

  if (hasPointer) {
    const prox = textProximity();
    const baseRate = 40 + Math.min(Math.hypot(vx, vy) * 28, 32);
    const spawnRate = Math.floor(baseRate * prox);
    const bright = 0.74 + (prox - 0.82) * 1.45;
    for (let i = 0; i < spawnRate; i++) spawnParticle(mouseWorld, pickParticleColor(), 1.2, bright);
  }

  for (let i = 0; i < 6; i++) spawnAmbient();

  for (let i = 0; i < MAX_PARTICLES; i++) {
    const p = particles[i];
    if (!p.active) {
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
      continue;
    }

    p.life -= delta;
    if (p.life <= 0) {
      p.active = false;
      dummy.scale.set(0, 0, 0);
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
      continue;
    }

    const curl = computeCurl(p.position.x * 0.28, p.position.y * 0.28, p.position.z * 0.28);
    p.velocity.addScaledVector(curl, delta * 4.8);

    for (const att of attractors) {
      const dir = new THREE.Vector3().subVectors(att.pos, p.position);
      const distSq = dir.lengthSq();
      if (distSq > 0.12 && distSq < 500) {
        dir.normalize();
        p.velocity.addScaledVector(dir, (90 / distSq) * delta);
      }
    }

    p.velocity.multiplyScalar(0.965);
    p.position.addScaledVector(p.velocity, delta);

    const lifeRatio = p.life / PARTICLE_LIFETIME;
    p.color.copy(p.baseColor).lerp(emberColor, Math.pow(1 - lifeRatio, 2) * 0.28);

    const speed = p.velocity.length();
    const scale = (p.life / PARTICLE_LIFETIME) * 0.078;
    const stretch = Math.min(4, Math.max(1, speed * 0.12));
    dummy.position.copy(p.position);
    dummy.scale.set(scale, scale, scale * stretch);
    if (speed > 0.01) {
      quaternion.setFromUnitVectors(up, p.velocity.clone().normalize());
      dummy.quaternion.copy(quaternion);
    }
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);
    instancedMesh.setColorAt(i, p.color);
  }

  instancedMesh.instanceMatrix.needsUpdate = true;
  if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;

  composer.render();
})();
  function setSectionMood({ tint = "#6b7fd4", strength = 0, bloom = 1.05, cameraZ = 22 } = {}) {
    moodTarget.tint.set(tint);
    moodTarget.strength = strength;
    moodTarget.bloom = bloom;
    moodTarget.cameraZ = cameraZ;
  }

  return { canvas, targetMouse, smoothMouse, lastMouse, setSectionMood };
}

