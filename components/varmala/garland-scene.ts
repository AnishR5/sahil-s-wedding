import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { FLOAT, FOV, TARGET_Y, TUBE, WREATH, fitLayout, type Layout } from "./garland-layout";

/**
 * The Shubh Arambh scene, in real-time 3D: two varmalas, one of marigolds and one of
 * roses with jasmine buds, float on either side, slowly turning. When the guest opens
 * the invitation they glide together and join into a single oval wreath (marigolds
 * on the left, roses on the right, gold beads at the knots), which then breathes
 * gently and leans towards the pointer. Petals drift in depth throughout.
 *
 * Everything is built in code (no model files): each flower is one small merged
 * geometry, drawn many times with instancing.
 */

export type GarlandScene = {
  /** plays the joining; resolves when the wreath has formed */
  join: () => Promise<void>;
  /** shows the wreath at once (deep links, reduced motion) */
  joined: () => void;
  dispose: () => void;
};

type Kind = "marigold" | "rose" | "bud" | "leaf" | "bead";
type Item = { kind: Kind; g: 0 | 1; s: number; phi: number; scale: number; twist: number; tint: THREE.Color; delay: number };

const UP = new THREE.Vector3(0, 1, 0);
const rand = mulberry32(2711);

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(geo: THREE.BufferGeometry, f: (p: THREE.Vector3) => number) {
  const pos = geo.getAttribute("position");
  const col = new Float32Array(pos.count * 3);
  const p = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const v = f(p);
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = v;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return geo;
}

/** a marigold: a pom-pom of small ruffled petals, darker towards the heart */
function marigoldGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const n = 44;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 1.45;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * golden;
    const dir = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).normalize();
    const petal = new THREE.SphereGeometry(1, 6, 3);
    petal.scale(0.4 + rand() * 0.08, 0.09, 0.28);
    petal.rotateY(rand() * Math.PI);
    petal.rotateX((rand() - 0.5) * 0.7);
    petal.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir));
    petal.translate(dir.x * 0.74, dir.y * 0.74, dir.z * 0.74);
    const k = 0.62 + 0.38 * (1 - i / n) * (0.85 + rand() * 0.15);
    parts.push(shade(petal, () => k));
  }
  const g = mergeGeometries(parts)!;
  g.computeVertexNormals();
  return g;
}

/**
 * a rose: a closed heart wrapped in three rings of curved petals, each petal a patch
 * of a sphere, set a little further out and opening a little wider ring by ring
 */
function roseGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const heart = new THREE.SphereGeometry(0.36, 12, 8);
  heart.scale(1, 1.15, 1);
  heart.translate(0, 0.05, 0);
  parts.push(shade(heart, () => 0.55));
  const rings = [
    { n: 3, r: 0.48, open: 1.95, width: 2.5, k: 0.62, lift: 0.06 },
    { n: 5, r: 0.66, open: 1.7, width: 1.75, k: 0.78, lift: 0.02 },
    { n: 6, r: 0.84, open: 1.42, width: 1.45, k: 0.92, lift: -0.04 },
    { n: 6, r: 1.0, open: 1.2, width: 1.3, k: 1.0, lift: -0.1 },
  ];
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.n; i++) {
      const at = (i / ring.n) * Math.PI * 2 + ri * 0.9 + rand() * 0.3;
      const petal = new THREE.SphereGeometry(ring.r, 10, 8, at - ring.width / 2, ring.width, Math.PI - ring.open, ring.open);
      // tip the petal outwards a touch, the outer rings more
      const tilt = new THREE.Vector3(Math.cos(at + Math.PI / 2), 0, -Math.sin(at + Math.PI / 2));
      petal.applyQuaternion(new THREE.Quaternion().setFromAxisAngle(tilt, 0.12 * ri));
      petal.translate(0, ring.r * 0.62 + ring.lift - 0.5, 0);
      const k = ring.k;
      parts.push(shade(petal, (p) => k * (0.8 + 0.2 * Math.min(1, Math.max(0, (p.y + 0.5) / 0.9)))));
    }
  });
  const g = mergeGeometries(parts)!;
  g.computeVertexNormals();
  return g;
}

function budGeometry() {
  const g = new THREE.SphereGeometry(1, 10, 8);
  g.scale(0.32, 0.55, 0.32);
  g.translate(0, 0.2, 0);
  return shade(g, (p) => 0.86 + 0.14 * Math.min(1, (p.y + 0.3) / 0.9));
}

function leafGeometry() {
  const g = new THREE.SphereGeometry(1, 8, 4);
  g.scale(0.26, 0.035, 0.62);
  g.translate(0, 0, 0.35);
  return shade(g, (p) => 0.75 + 0.25 * Math.min(1, Math.max(0, p.z / 0.9)));
}

function beadGeometry() {
  return shade(new THREE.SphereGeometry(1, 18, 12), () => 1);
}

function petalGeometry() {
  const g = new THREE.SphereGeometry(1, 8, 4, 0, Math.PI * 2, 0, 0.55);
  g.scale(1, 0.32, 0.72);
  return shade(g, () => 1);
}

/** a point on a garland's centre line, and the frame around it */
type Frame = { p: THREE.Vector3; n1: THREE.Vector3; n2: THREE.Vector3 };

/** the hanging loop before joining: s = 0 is the knot at the top, s = 0.5 the bottom */
function floatPoint(s: number, out: THREE.Vector3) {
  const th = s * Math.PI * 2;
  const c = Math.cos(th);
  return out.set(FLOAT.a * Math.sin(th), FLOAT.b * c - FLOAT.droop * ((1 - c) / 2) ** 2, 0);
}

/** the joined wreath: marigolds (g = 0) down the left, roses (g = 1) down the right */
function wreathPoint(g: number, s: number, out: THREE.Vector3) {
  const th = g === 0 ? Math.PI / 2 + Math.PI * s : Math.PI / 2 - Math.PI * s;
  return out.set(WREATH.rx * Math.cos(th), WREATH.ry * Math.sin(th), 0);
}

function frameAt(fn: (s: number, o: THREE.Vector3) => THREE.Vector3, s: number): Frame {
  const p = fn(s, new THREE.Vector3());
  const ahead = fn(s + 0.002, new THREE.Vector3());
  const tangent = ahead.sub(p).normalize();
  const n2 = new THREE.Vector3(0, 0, 1);
  const n1 = new THREE.Vector3().crossVectors(tangent, n2).normalize();
  return { p, n1, n2 };
}

/** the garlands' contents, front to back along each one */
function buildItems(): Item[] {
  const items: Item[] = [];
  const orange = new THREE.Color("#F08A1C");
  const saffron = new THREE.Color("#F6A823");
  const yellow = new THREE.Color("#FFC93A");
  const crimson = new THREE.Color("#B3142E");
  const deep = new THREE.Color("#860F22");
  const blush = new THREE.Color("#E9A3A7");
  const jasmine = new THREE.Color("#FFF8EA");
  const leaf = new THREE.Color("#3E6B3A");
  const gold = new THREE.Color("#FFFFFF");
  const golden = 2.39996;

  // marigolds: bands of orange and yellow, as they're strung
  const nm = 190;
  for (let k = 0; k < nm; k++) {
    const s = (k + 0.5) / nm;
    const band = Math.floor(s * 14) % 2 === 0;
    const base = band ? (rand() < 0.5 ? orange : saffron) : yellow;
    items.push({ kind: "marigold", g: 0, s, phi: k * golden, scale: 0.118 + rand() * 0.02, twist: rand() * 6.28, tint: base.clone().offsetHSL(0, 0, (rand() - 0.5) * 0.05), delay: s });
  }
  for (let k = 0; k < 64; k++) {
    const s = (k + 0.3) / 64;
    items.push({ kind: "leaf", g: 0, s, phi: k * golden * 1.7, scale: 0.2, twist: rand() * 6.28, tint: leaf.clone().offsetHSL(0, 0, (rand() - 0.5) * 0.06), delay: s });
  }
  // roses with jasmine buds between them
  const nr = 150;
  for (let k = 0; k < nr; k++) {
    const s = (k + 0.5) / nr;
    const r = rand();
    const base = r < 0.68 ? crimson : r < 0.9 ? deep : blush;
    items.push({ kind: "rose", g: 1, s, phi: k * golden, scale: 0.165 + rand() * 0.025, twist: rand() * 6.28, tint: base.clone().offsetHSL(0, 0, (rand() - 0.5) * 0.04), delay: s });
  }
  for (let k = 0; k < 120; k++) {
    const s = (k + 0.7) / 120;
    items.push({ kind: "bud", g: 1, s, phi: k * golden + 1.2, scale: 0.075, twist: 0, tint: jasmine, delay: s });
  }
  for (let k = 0; k < 40; k++) {
    const s = (k + 0.2) / 40;
    items.push({ kind: "leaf", g: 1, s, phi: k * golden * 1.3, scale: 0.18, twist: rand() * 6.28, tint: leaf.clone().offsetHSL(0, 0, (rand() - 0.5) * 0.06), delay: s });
  }
  // gold beads at each garland's knot (s near 0 and 1)
  for (const g of [0, 1] as const) {
    for (let k = 0; k < 7; k++) {
      const s = k < 4 ? 0.004 + k * 0.006 : 1 - 0.004 - (k - 4) * 0.006;
      items.push({ kind: "bead", g, s, phi: k * 1.9, scale: 0.055, twist: 0, tint: gold, delay: s });
    }
  }
  return items;
}

export function createGarlandScene(
  canvas: HTMLCanvasElement,
  opts: { reduced: boolean; onLayout?: (l: Layout) => void }
): GarlandScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xfff6e8, 0xe8c9a6, 1.1));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.2);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd9b0, 0.9);
  rim.position.set(4, -2, -3);
  scene.add(rim);

  const root = new THREE.Group();
  scene.add(root);

  // --- the garlands
  const items = buildItems();
  const geos: Record<Kind, THREE.BufferGeometry> = {
    marigold: marigoldGeometry(),
    rose: roseGeometry(),
    bud: budGeometry(),
    leaf: leafGeometry(),
    bead: beadGeometry(),
  };
  const mats: Record<Kind, THREE.Material> = {
    marigold: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side: THREE.DoubleSide }),
    rose: new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color("#ffb3bd"), side: THREE.DoubleSide }),
    bud: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    leaf: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }),
    bead: new THREE.MeshStandardMaterial({ color: "#D4AF55", metalness: 1, roughness: 0.25 }),
  };
  const byKind = new Map<Kind, Item[]>();
  for (const it of items) byKind.set(it.kind, [...(byKind.get(it.kind) ?? []), it]);
  const meshes = new Map<Kind, THREE.InstancedMesh>();
  for (const [kind, list] of byKind) {
    const mesh = new THREE.InstancedMesh(geos[kind], mats[kind], list.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    list.forEach((it, i) => mesh.setColorAt(i, it.tint));
    mesh.frustumCulled = false;
    meshes.set(kind, mesh);
    root.add(mesh);
  }

  // per-item resting places in the wreath (fixed), and frames on the hanging loop (fixed shape)
  const floatFrames = items.map((it) => frameAt(floatPoint, it.s));
  const wreathFrames = items.map((it) => frameAt((s, o) => wreathPoint(it.g, s, o), it.s));
  const offset = (f: Frame, phi: number, r: number, out: THREE.Vector3) =>
    out.copy(f.n1).multiplyScalar(Math.cos(phi)).addScaledVector(f.n2, Math.sin(phi)).normalize().multiplyScalar(r);

  // --- petals drifting in depth
  const PETALS = opts.reduced ? 0 : 64;
  const petalColors = ["#F08A1C", "#FFC93A", "#B3142E", "#E9A3A7", "#C9A45C"].map((c) => new THREE.Color(c));
  const petalMesh = new THREE.InstancedMesh(
    petalGeometry(),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }),
    Math.max(PETALS, 1)
  );
  petalMesh.count = PETALS;
  petalMesh.frustumCulled = false;
  const petals = Array.from({ length: PETALS }, (_, i) => ({
    x: (rand() - 0.5) * 6,
    y: (rand() - 0.5) * 9,
    z: -2.5 + rand() * 4.2,
    vy: 0.18 + rand() * 0.22,
    sway: 0.3 + rand() * 0.5,
    ph: rand() * 6.28,
    spin: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
    rs: 0.6 + rand() * 1.4,
    size: 0.045 + rand() * 0.035,
    c: i,
  }));
  petals.forEach((p, i) => petalMesh.setColorAt(i, petalColors[i % petalColors.length]));
  scene.add(petalMesh);

  // --- state
  let layout: Layout = fitLayout(1, 1);
  let progress = 0; // 0 = two garlands, 1 = wreath
  let joinStart = -1;
  let joinResolve: (() => void) | null = null;
  let spinAtJoin = 0;
  let settled = false;
  const JOIN_DUR = 2.6;
  const pointer = new THREE.Vector2();
  const lean = new THREE.Vector2();

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    layout = fitLayout(w, h);
    camera.aspect = w / h;
    camera.position.set(0, TARGET_Y, layout.d);
    camera.lookAt(0, TARGET_Y, 0);
    camera.updateProjectionMatrix();
    opts.onLayout?.(layout);
    settled = false;
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const onPointer = (e: PointerEvent) => {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  // --- per-frame placement
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();
  const qt = new THREE.Quaternion();
  const pa = new THREE.Vector3();
  const pb = new THREE.Vector3();
  const na = new THREE.Vector3();
  const nb = new THREE.Vector3();
  const sc = new THREE.Vector3();
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

  function place(time: number) {
    // the loops turn slowly about their own vertical axes, in opposite directions
    const still = opts.reduced ? 0 : 1;
    let spin = time * 0.42 * still;
    if (joinStart >= 0) {
      const k = Math.min(1, (time - joinStart) / 1.3);
      spin = spinAtJoin * (1 - ease(k));
    }
    const idx = new Map<Kind, number>();
    items.forEach((it, i) => {
      const local = Math.min(1, Math.max(0, (progress * 1.35 - it.delay * 0.35)));
      const p = ease(local);
      const dir = it.g === 0 ? 1 : -1;
      const ang = spin * dir;
      const cx = it.g === 0 ? -FLOAT.cx : FLOAT.cx;
      const bob = Math.sin(time * 0.9 + it.g * 2.1) * 0.06 * still;

      // on the hanging loop
      const ff = floatFrames[i];
      offset(ff, it.phi, TUBE, na);
      pa.copy(ff.p).add(na);
      const ca = Math.cos(ang), sa = Math.sin(ang);
      pa.set(pa.x * ca + pa.z * sa + cx, pa.y + bob, -pa.x * sa + pa.z * ca);
      na.set(na.x * ca + na.z * sa, na.y, -na.x * sa + na.z * ca);
      // in the wreath
      const wf = wreathFrames[i];
      offset(wf, it.phi, TUBE, nb);
      pb.copy(wf.p).add(nb);

      pa.lerp(pb, p);
      qa.setFromUnitVectors(UP, na);
      qb.setFromUnitVectors(UP, nb);
      q.slerpQuaternions(qa, qb, p).multiply(qt.setFromAxisAngle(UP, it.twist));
      sc.setScalar(it.scale);
      m.compose(pa, q, sc);
      const j = idx.get(it.kind) ?? 0;
      meshes.get(it.kind)!.setMatrixAt(j, m);
      idx.set(it.kind, j + 1);
    });
    for (const mesh of meshes.values()) mesh.instanceMatrix.needsUpdate = true;
  }

  function placePetals(time: number, dt: number) {
    const top = 4.8;
    petals.forEach((p, i) => {
      p.y -= p.vy * dt;
      if (p.y < -5) {
        p.y = top;
        p.x = (rand() - 0.5) * 6;
      }
      pa.set(p.x + Math.sin(time * p.sway + p.ph) * 0.35, p.y + TARGET_Y, p.z);
      q.setFromAxisAngle(p.spin, time * p.rs + p.ph);
      sc.setScalar(p.size);
      m.compose(pa, q, sc);
      petalMesh.setMatrixAt(i, m);
    });
    petalMesh.instanceMatrix.needsUpdate = true;
  }

  // --- the loop
  let raf = 0;
  let last = performance.now();
  let visible = true;
  const clockStart = performance.now();
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const time = (now - clockStart) / 1000;

    if (joinStart >= 0 && progress < 1) {
      progress = Math.min(1, (time - joinStart) / JOIN_DUR);
      if (progress >= 1) {
        joinResolve?.();
        joinResolve = null;
      }
    }
    if (progress < 1 || !settled) {
      place(time);
      if (progress >= 1) settled = true;
    }
    // once joined, the wreath breathes and leans a little towards the pointer
    const w = progress;
    lean.lerp(pointer, 0.04);
    const sway = opts.reduced ? 0 : w;
    root.rotation.y = sway * (Math.sin(time * 0.35) * 0.1 + lean.x * 0.16);
    root.rotation.x = sway * (Math.sin(time * 0.27) * 0.04 + lean.y * 0.1);
    if (PETALS) placePetals(time, dt);
    renderer.render(scene, camera);
  };

  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  if (opts.reduced) {
    // still: two garlands facing the guest; no turning or drifting
    place(0);
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(frame);

  return {
    join() {
      if (joinStart >= 0) return Promise.resolve();
      const time = (performance.now() - clockStart) / 1000;
      const raw = opts.reduced ? 0 : time * 0.42;
      spinAtJoin = Math.atan2(Math.sin(raw), Math.cos(raw)); // turn back the short way
      joinStart = time;
      return new Promise<void>((res) => (joinResolve = res));
    },
    joined() {
      joinStart = 0;
      progress = 1;
      settled = false;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      for (const g of Object.values(geos)) g.dispose();
      for (const mt of Object.values(mats)) mt.dispose();
      petalMesh.geometry.dispose();
      (petalMesh.material as THREE.Material).dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
