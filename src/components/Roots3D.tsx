"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const GOLD = 0xc8963e;
const BLUE = 0x4c8fe6;
const R = 2.2;

/** Étapes du voyage : Parakou, Cotonou, puis Voronezh. */
const CITIES = [
  { name: "Parakou", lat: 9.34, lon: 2.63 },
  { name: "Cotonou", lat: 6.37, lon: 2.39 },
  { name: "Voronezh", lat: 51.67, lon: 39.2 },
];

const toVec = (lat: number, lon: number, r = R) => {
  const la = THREE.MathUtils.degToRad(lat);
  const lo = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
};

function label(text: string) {
  const c = document.createElement("canvas");
  c.width = 320; c.height = 80;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgba(10,15,22,0.82)";
  g.beginPath(); g.roundRect(4, 8, 312, 64, 32); g.fill();
  g.strokeStyle = "#c8963e"; g.lineWidth = 3; g.stroke();
  g.fillStyle = "#fff"; g.font = "600 36px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 160, 41);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true }));
  s.scale.set(1.2, 0.3, 1);
  return s;
}

/** Globe 3D : le voyage de Parakou à Voronezh, en temps réel. */
export function Roots3D() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const sun = new THREE.PointLight(GOLD, 80, 30); sun.position.set(5, 4, 6);
    scene.add(sun);

    const globe = new THREE.Group();
    scene.add(globe);

    // Sphère, grille, atmosphère
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), new THREE.MeshStandardMaterial({ color: 0x0b1b2e, roughness: 0.6, metalness: 0.3 })));
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(R + 0.01, 36, 24), new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.18 })));
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(R + 0.2, 48, 32), new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.1, side: THREE.BackSide, blending: THREE.AdditiveBlending })));

    // Points répartis sur la sphère (spirale de Fibonacci)
    const N = 900;
    const pts = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      pts.set([Math.cos(a) * rad * (R + 0.02), y * (R + 0.02), Math.sin(a) * rad * (R + 0.02)], i * 3);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    globe.add(new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x9fc4f5, size: 0.03, transparent: true, opacity: 0.7 })));

    // Villes, anneaux pulsants, étiquettes
    const pins = CITIES.map((c) => {
      const p = toVec(c.lat, c.lon);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), new THREE.MeshBasicMaterial({ color: GOLD }));
      dot.position.copy(p);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.09, 32), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, side: THREE.DoubleSide }));
      ring.position.copy(p);
      ring.lookAt(p.clone().multiplyScalar(2));
      const tag = label(c.name);
      tag.position.copy(p.clone().multiplyScalar(1.1)).add(new THREE.Vector3(0, 0.22, 0));
      globe.add(dot, ring, tag);
      return { ring, p };
    });

    // Arcs entre les villes
    const arcs = [0, 1].map((i) => {
      const a = pins[i].p, b = pins[i + 1].p;
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + a.distanceTo(b) * 0.35 + 0.15);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      globe.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.012, 6), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.8 })));
      return curve;
    });
    const traveller = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    globe.add(traveller);

    // Orientation : Afrique de l'Ouest et Europe de l'Est face caméra
    const lon0 = 20, lat0 = 30;
    globe.rotation.x = THREE.MathUtils.degToRad(lat0);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // const clock = new THREE.Clock();
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      // const t = clock.getElapsedTime() * (calm ? 0.2 : 1);
      const t = ((performance.now() - start) / 1000) * (calm ? 0.2 : 1);
      globe.rotation.y = -THREE.MathUtils.degToRad(lon0) + Math.sin(t * 0.25) * 0.3;
      const u = (t * 0.12) % 1;
      traveller.position.copy(u < 0.2 ? arcs[0].getPoint(u / 0.2) : arcs[1].getPoint((u - 0.2) / 0.8));
      pins.forEach(({ ring }, i) => {
        const k = (t * 0.6 + i * 0.33) % 1;
        ring.scale.setScalar(1 + k * 2.2);
        (ring.material as THREE.MeshBasicMaterial).opacity = 1 - k;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
          (x as THREE.SpriteMaterial).map?.dispose();
          x.dispose();
        });
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="hero3d" aria-hidden="true" />;
}
