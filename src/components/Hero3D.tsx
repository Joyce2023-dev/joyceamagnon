"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
// import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { asset } from "@/lib/asset";

const GOLD = 0xc8963e;
const BLUE = 0x4c8fe6;

/** Scène 3D temps réel au rendu « Blender » : portrait flottant, formes en orbite, particules. */
export function Hero3D({ photo = asset("/images/portrait.jpg") }: { photo?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const key = new THREE.PointLight(GOLD, 90, 30); key.position.set(4, 3, 5);
    const rim = new THREE.PointLight(BLUE, 90, 30); rim.position.set(-5, -2, 4);
    scene.add(key, rim);

    const rig = new THREE.Group();
    scene.add(rig);

    // Portrait encadré
    const tex = new THREE.TextureLoader().load(photo);
    tex.colorSpace = THREE.SRGBColorSpace;
    const W = 3.1, H = 3.98;
    const picture = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex }));
    picture.position.z = 0.08;
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(W + 0.28, H + 0.28, 0.14),
      new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.25 })
    );
    const card = new THREE.Group();
    card.add(frame, picture);
    rig.add(card);

    // Formes en orbite
    const gold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.2 });
    const glass = new THREE.MeshPhysicalMaterial({ color: BLUE, metalness: 0.1, roughness: 0.1, transmission: 0.6, thickness: 0.8, ior: 1.4 });
    const wire = new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.55 });

    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.42, 0.14, 128, 16), gold);
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), wire);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), glass);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.025, 12, 160), gold);
    ring.rotation.x = 1.15;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.015, 12, 160), new THREE.MeshBasicMaterial({ color: BLUE }));
    ring2.rotation.set(1.15, 0.5, 0);
    const floaters = [
      { m: knot, p: [-2.6, 1.9, 1.2], s: 0.9 },
      { m: ico, p: [2.7, -1.6, 1.4], s: 1.1 },
      { m: gem, p: [2.5, 2.1, 0.6], s: 0.7 },
    ] as const;
    floaters.forEach(({ m, p }) => { m.position.set(p[0], p[1], p[2]); rig.add(m); });
    rig.add(ring, ring2);

    // Particules
    const N = 220;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 12;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: GOLD, size: 0.035, transparent: true, opacity: 0.8 }));
    scene.add(dust);

    // Taille et souris
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.85 ? 11.5 : 10;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    // Animation
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      const t = ((performance.now() - start) / 1000) * (calm ? 0.2 : 1);
      rig.rotation.y += (target.x * 0.35 - rig.rotation.y) * 0.05;
      rig.rotation.x += (target.y * 0.2 - rig.rotation.x) * 0.05;
      card.position.y = Math.sin(t * 0.9) * 0.12;
      card.rotation.y = Math.sin(t * 0.5) * 0.08;
      floaters.forEach(({ m, p, s }, i) => {
        m.position.y = p[1] + Math.sin(t * s + i) * 0.25;
        m.rotation.x = t * 0.5 * s;
        m.rotation.y = t * 0.7 * s;
      });
      ring.rotation.z = t * 0.2;
      ring2.rotation.z = -t * 0.14;
      dust.rotation.y = t * 0.03;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      tex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [photo]);

  return <div ref={host} className="hero3d" aria-hidden="true" />;
}
