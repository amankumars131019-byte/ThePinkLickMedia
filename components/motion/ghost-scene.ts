/**
 * Three.js scene for the hero ghost. Loaded lazily by <HeroGhost> so the 3D library
 * never weighs on first paint.
 *
 * The ghost is built in code (no model file):
 * - body: a surface of revolution (dome → straight sides → flared hem) whose bottom edge
 *   is pushed into five soft lobes, like a draped sheet
 * - eyes: two flattened black ellipsoids set into the front of the head
 *
 * Motion: it orbits the hero headline on a wide ellipse, bobs, sways, and leans/looks
 * toward the cursor (fine pointers only).
 */
import {
  AmbientLight,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Vector2,
  WebGLRenderer,
} from "three";

export type GhostOptions = {
  bodyColor: string;
  eyeColor: string;
  rimColor: string;
  reducedMotion: boolean;
};

export type GhostScene = {
  setVisible: (visible: boolean) => void;
  setReducedMotion: (reduce: boolean) => void;
  dispose: () => void;
};

const LOBES = 5;

function buildGhost(opts: GhostOptions) {
  // Profile from the top centre down to the hem and a little way back inside (gives the rim thickness).
  const pts: Vector2[] = [];
  const domeSteps = 18;
  for (let i = 0; i <= domeSteps; i++) {
    const a = (i / domeSteps) * (Math.PI / 2);
    pts.push(new Vector2(Math.sin(a) * 0.5, 1.0 + Math.cos(a) * 0.5)); // dome: radius 0.5, top at y=1.5
  }
  const sideSteps = 14;
  for (let i = 1; i <= sideSteps; i++) {
    const t = i / sideSteps;
    // Straight-ish sides that flare out towards the hem
    pts.push(new Vector2(0.5 + 0.13 * t * t, 1.0 - t * 1.0));
  }
  pts.push(new Vector2(0.6, -0.04));
  pts.push(new Vector2(0.52, -0.02));
  pts.push(new Vector2(0.45, 0.08));

  const geo = new LatheGeometry(pts, 96);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const theta = Math.atan2(z, x);
    // Weight: 0 on the head, 1 at the hem
    const w = MathUtils.smoothstep(0.55 - y, 0, 0.6);
    const wave = Math.cos(theta * LOBES);
    const r = Math.hypot(x, z);
    const rScale = 1 + 0.06 * wave * w;
    pos.setXYZ(i, (x / (r || 1)) * r * rScale, y + 0.1 * wave * w, (z / (r || 1)) * r * rScale);
  }
  geo.computeVertexNormals();
  geo.translate(0, -0.7, 0); // centre the ghost around the origin

  const body = new Mesh(
    geo,
    new MeshStandardMaterial({ color: new Color(opts.bodyColor), roughness: 0.62, metalness: 0.02 }),
  );

  const eyeMat = new MeshStandardMaterial({ color: new Color(opts.eyeColor), roughness: 0.9 });
  const eyeGeo = new SphereGeometry(1, 24, 16);
  const eyes = [-1, 1].map((side) => {
    const eye = new Mesh(eyeGeo, eyeMat);
    eye.scale.set(0.075, 0.115, 0.05);
    // On the front of the head, rotated to follow the curve of the face
    const angle = side * 0.36;
    eye.position.set(Math.sin(angle) * 0.47, 0.42, Math.cos(angle) * 0.47);
    eye.rotation.y = angle;
    return eye;
  });

  const ghost = new Group();
  ghost.add(body, ...eyes);
  return { ghost, dispose: () => [geo, eyeGeo, body.material, eyeMat].forEach((d) => d.dispose()) };
}

export function createGhostScene(container: HTMLElement, opts: GhostOptions): GhostScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity 1.2s ease";
  container.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new AmbientLight(0xffffff, 0.35));
  scene.add(new HemisphereLight(0xffffff, new Color(opts.rimColor), 0.9));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new DirectionalLight(new Color(opts.rimColor), 2.4);
  rim.position.set(4, -1, -5);
  scene.add(rim);

  const { ghost, dispose: disposeGhost } = buildGhost(opts);
  const holder = new Group(); // position / orbit
  holder.add(ghost); // ghost itself: lean, sway, look
  scene.add(holder);

  // Visible size of the z=0 plane, used to keep the orbit around the headline
  let viewW = 1;
  let viewH = 1;
  let size = 1;
  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewH = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    viewW = viewH * camera.aspect;
    // Ghost height ≈ 14% of the hero height on desktop, 10% on portrait phones
    size = (viewH * (w < h ? 0.14 : 0.19)) / 2.2;
    holder.scale.setScalar(size);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // Cursor, normalised to -1…1 across the viewport
  const pointer = { x: 0, y: 0, active: false };
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    pointer.active = true;
  };
  if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

  let reduce = opts.reducedMotion;
  let visible = true;
  let raf = 0;
  let last = 0;
  let t = 2.2; // start on the right of the headline
  const follow = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };

  const place = (dt: number) => {
    const mobile = viewW < viewH; // portrait
    // Desktop: a wide ellipse that encloses the headline, copy and buttons.
    // Phones: the text fills the width, so the ghost drifts in the free band below the buttons.
    const rx = viewW * (mobile ? 0.3 : 0.42);
    const ry = viewH * (mobile ? 0.035 : 0.34);
    const cx = 0;
    const cy = viewH * (mobile ? -0.31 : 0.04);
    const ox = Math.cos(t) * rx;
    const oy = Math.sin(t) * ry;

    // Cursor pulls the ghost a little towards it and makes it look that way
    const tx = pointer.active ? pointer.x : 0;
    const ty = pointer.active ? pointer.y : 0;
    const k = 1 - Math.exp(-dt * 3);
    follow.x += (tx * viewW * 0.08 - follow.x) * k;
    follow.y += (ty * viewH * 0.06 - follow.y) * k;

    const bob = Math.sin(t * 5.3) * size * 0.12;
    // Keep clear of the navbar at the top and the info strip at the bottom
    const ghostH = size * 1.6;
    const maxY = viewH * 0.5 - viewH * 0.13 - ghostH * 0.5;
    const minY = -viewH * 0.5 + viewH * 0.1 + ghostH * 0.5;
    const y = MathUtils.clamp(cy + oy + follow.y + bob, minY, maxY);
    holder.position.set(cx + ox + follow.x, y, Math.sin(t) * (mobile ? 0.6 : 1.2));

    // Look at the cursor (or ahead along the path), lean into the motion, gentle sway
    const travelX = -Math.sin(t); // direction of travel on the ellipse
    const lookY = pointer.active ? tx * 0.7 : travelX * 0.35;
    const lookX = pointer.active ? -ty * 0.35 : 0;
    lean.y += (lookY - lean.y) * k;
    lean.x += (lookX - lean.x) * k;
    ghost.rotation.y = lean.y + Math.sin(t * 2.1) * 0.12;
    ghost.rotation.x = lean.x + Math.sin(t * 3.7) * 0.05;
    ghost.rotation.z = -travelX * 0.12 + Math.sin(t * 2.9) * 0.05;
    // Soft squash and stretch while floating
    const s = 1 + Math.sin(t * 5.3 + 1.2) * 0.025;
    ghost.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
  };

  const render = () => renderer.render(scene, camera);
  const frame = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    t += dt * 0.32; // one lap ≈ 20 s
    place(dt);
    render();
    raf = requestAnimationFrame(frame);
  };
  const update = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (reduce) {
      pointer.active = false;
      place(1);
      render();
    } else if (visible && !document.hidden) {
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener("visibilitychange", update);

  place(1);
  render();
  canvas.style.opacity = "1";
  update();

  return {
    setVisible(v) {
      visible = v;
      update();
    },
    setReducedMotion(r) {
      reduce = r;
      update();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", update);
      disposeGhost();
      renderer.dispose();
      canvas.remove();
    },
  };
}
