// Intro WebGL scene (Three.js): one glowing particle that expands into an orbital neural network.
// Every node animates on the GPU from a few uniforms, so GSAP only tweens numbers; nothing is
// recomputed on the CPU per frame. Loaded on demand and fully disposed when the intro ends.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Group, LineSegments, PerspectiveCamera, Points, Scene,
  ShaderMaterial, WebGLRenderer,
} from 'three';

export type IntroUniforms = {
  uExpand: { value: number }; // 0 → particle at the centre, 1 → full network
  uLines: { value: number }; // connection opacity
  uFade: { value: number }; // global fade for the exit
  uTime: { value: number };
  uPixel: { value: number };
};

export type IntroScene = {
  uniforms: IntroUniforms;
  camera: PerspectiveCamera;
  group: Group;
  /** Resolves once both programs are linked (non-blocking with KHR_parallel_shader_compile). */
  ready: Promise<void>;
  render: (dt: number) => void;
  resize: () => void;
  dispose: () => void;
};

const NODE_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uExpand;
  uniform float uTime;
  uniform float uPixel;
  uniform float uFade;
  varying float vHue;
  varying float vAlpha;
  void main() {
    // Each node leaves the core with its own delay, then breathes slightly.
    float t = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uExpand);
    vec3 p = aTarget * t;
    p += 0.035 * vec3(sin(uTime * 1.3 + aSeed * 40.0), cos(uTime * 1.1 + aSeed * 31.0), sin(uTime * 0.9 + aSeed * 17.0)) * t;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = mix(2.2, 1.0, aSeed) * (0.6 + 0.4 * t);
    gl_PointSize = size * uPixel * 30.0 / -mv.z;
    vHue = aSeed;
    vAlpha = (0.35 + 0.65 * t) * uFade;
  }
`;
const NODE_FRAG = /* glsl */ `
  varying float vHue;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float core = smoothstep(0.5, 0.0, d);
    float glow = core * core;
    vec3 violet = vec3(0.55, 0.42, 1.0);
    vec3 cyan = vec3(0.32, 0.66, 1.0);
    vec3 pink = vec3(1.0, 0.55, 0.95);
    vec3 col = mix(mix(violet, cyan, smoothstep(0.0, 0.6, vHue)), pink, smoothstep(0.75, 1.0, vHue));
    gl_FragColor = vec4(col * (0.8 + glow), min(1.0, glow * 1.4) * vAlpha);
  }
`;
const LINE_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  uniform float uExpand;
  varying float vSeed;
  void main() {
    float t = smoothstep(aSeed * 0.45, aSeed * 0.45 + 0.55, uExpand);
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(aTarget * t, 1.0);
  }
`;
const LINE_FRAG = /* glsl */ `
  uniform float uLines;
  uniform float uFade;
  varying float vSeed;
  void main() {
    vec3 col = mix(vec3(0.45, 0.4, 1.0), vec3(0.3, 0.7, 1.0), vSeed);
    gl_FragColor = vec4(col, 0.34 * uLines * uFade);
  }
`;

/** Deterministic pseudo-random so the network looks the same on every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function buildNetwork(count: number) {
  const rand = rng(7);
  const targets = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  // Three tilted orbital rings plus an inner shell.
  const rings = [
    { r: 2.35, tiltX: 1.15, tiltZ: 0.25, share: 0.3 },
    { r: 1.75, tiltX: -0.55, tiltZ: 0.9, share: 0.25 },
    { r: 2.9, tiltX: 0.35, tiltZ: -0.6, share: 0.2 },
  ];
  const ringOf = new Int16Array(count);
  let i = 0;
  rings.forEach((ring, k) => {
    const n = Math.floor(count * ring.share);
    for (let j = 0; j < n; j++, i++) {
      const a = (j / n) * Math.PI * 2 + rand() * 0.08;
      const jitter = 1 + (rand() - 0.5) * 0.08;
      let x = Math.cos(a) * ring.r * jitter, y = (rand() - 0.5) * 0.12, z = Math.sin(a) * ring.r * jitter;
      // tilt around X then Z
      const cx = Math.cos(ring.tiltX), sx = Math.sin(ring.tiltX);
      [y, z] = [y * cx - z * sx, y * sx + z * cx];
      const cz = Math.cos(ring.tiltZ), sz = Math.sin(ring.tiltZ);
      [x, y] = [x * cz - y * sz, x * sz + y * cz];
      targets.set([x, y, z], i * 3);
      seeds[i] = rand();
      ringOf[i] = k;
    }
  });
  for (; i < count; i++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = 0.9 + rand() * 0.45;
    const s = Math.sqrt(1 - u * u);
    targets.set([Math.cos(th) * s * r, u * r, Math.sin(th) * s * r], i * 3);
    seeds[i] = rand();
    ringOf[i] = -1;
  }
  // Connections: each node links to its two nearest neighbours (computed once, O(n²) with n ≤ 360).
  const pairs: number[] = [];
  const dist = (a: number, b: number) => {
    const dx = targets[a * 3] - targets[b * 3], dy = targets[a * 3 + 1] - targets[b * 3 + 1], dz = targets[a * 3 + 2] - targets[b * 3 + 2];
    return dx * dx + dy * dy + dz * dz;
  };
  for (let a = 0; a < count; a++) {
    let b1 = -1, b2 = -1, d1 = Infinity, d2 = Infinity;
    for (let b = 0; b < count; b++) {
      if (a === b) continue;
      const d = dist(a, b);
      if (d < d1) { d2 = d1; b2 = b1; d1 = d; b1 = b; } else if (d < d2) { d2 = d; b2 = b; }
    }
    if (b1 > a) pairs.push(a, b1);
    if (b2 > a && d2 < 0.9) pairs.push(a, b2);
    // occasional long "synapse" from the inner shell to a ring
    if (ringOf[a] === -1 && a % 9 === 0) pairs.push(a, Math.floor(seeds[a] * (count * 0.75)));
  }
  const lineTargets = new Float32Array(pairs.length * 3);
  const lineSeeds = new Float32Array(pairs.length);
  pairs.forEach((n, k) => { lineTargets.set(targets.subarray(n * 3, n * 3 + 3), k * 3); lineSeeds[k] = Math.max(seeds[n], seeds[pairs[k ^ 1]]); });
  return { targets, seeds, lineTargets, lineSeeds };
}

export function createIntroScene(container: HTMLElement, opts: { nodes: number; pixelRatio: number }): IntroScene {
  const renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(opts.pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 0.1, 50);
  camera.position.set(0, 0, 7.2);
  const group = new Group();
  group.rotation.set(0.35, 0, -0.12);
  scene.add(group);

  const uniforms: IntroUniforms = { uExpand: { value: 0 }, uLines: { value: 0 }, uFade: { value: 1 }, uTime: { value: 0 }, uPixel: { value: opts.pixelRatio } };
  const net = buildNetwork(opts.nodes);

  // Positions stay at the origin; the vertex shaders read aTarget. A bounding sphere avoids culling.
  const nodeGeo = new BufferGeometry();
  nodeGeo.setAttribute('position', new BufferAttribute(new Float32Array(opts.nodes * 3), 3));
  nodeGeo.setAttribute('aTarget', new BufferAttribute(net.targets, 3));
  nodeGeo.setAttribute('aSeed', new BufferAttribute(net.seeds, 1));
  nodeGeo.computeBoundingSphere();
  nodeGeo.boundingSphere!.radius = 4;
  const nodeMat = new ShaderMaterial({ uniforms, vertexShader: NODE_VERT, fragmentShader: NODE_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const points = new Points(nodeGeo, nodeMat);

  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute('position', new BufferAttribute(new Float32Array(net.lineTargets.length), 3));
  lineGeo.setAttribute('aTarget', new BufferAttribute(net.lineTargets, 3));
  lineGeo.setAttribute('aSeed', new BufferAttribute(net.lineSeeds, 1));
  lineGeo.computeBoundingSphere();
  lineGeo.boundingSphere!.radius = 4;
  const lineMat = new ShaderMaterial({ uniforms, vertexShader: LINE_VERT, fragmentShader: LINE_FRAG, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const lines = new LineSegments(lineGeo, lineMat);

  group.add(lines, points);

  const resize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the network the same visual size on portrait screens.
    camera.fov = w < h ? 62 : 50;
    camera.updateProjectionMatrix();
  };
  resize();
  // compileAsync uses KHR_parallel_shader_compile where available: the driver links in the background
  // while the CSS particle is on screen, instead of stalling the first animated frame.
  const ready = renderer.compileAsync(scene, camera).then(() => undefined, () => undefined);

  return {
    uniforms, camera, group, resize, ready,
    render: dt => {
      uniforms.uTime.value += dt;
      group.rotation.y += dt * (0.25 + 0.5 * uniforms.uExpand.value);
      renderer.render(scene, camera);
    },
    dispose: () => {
      nodeGeo.dispose(); lineGeo.dispose(); nodeMat.dispose(); lineMat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
