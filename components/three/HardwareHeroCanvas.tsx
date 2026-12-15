"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HardwareHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglReady(false);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.4, 5.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.0);
    const keyLight = new THREE.DirectionalLight(0xf28c28, 2.2);
    keyLight.position.set(4, 5, 4);
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
    rimLight.position.set(-4, -2, 3);
    scene.add(ambient, keyLight, rimLight);

    // Precision Hex Bolt + Concentric Industrial Gear Rings
    const assembly = new THREE.Group();

    const hexHead = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 0.55, 6),
      new THREE.MeshStandardMaterial({
        color: 0x0f5c45,
        metalness: 0.55,
        roughness: 0.25,
      })
    );
    const hexWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(1.17, 1.17, 0.56, 6)),
      new THREE.LineBasicMaterial({ color: 0xf28c28 })
    );
    assembly.add(hexHead, hexWire);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 1.9, 24),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.65,
        roughness: 0.25,
      })
    );
    shaft.position.y = -1.1;
    assembly.add(shaft);

    const gearRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.06, 16, 48),
      new THREE.MeshStandardMaterial({
        color: 0xf28c28,
        metalness: 0.7,
        roughness: 0.2,
      })
    );
    gearRing.rotation.x = Math.PI / 2.6;
    assembly.add(gearRing);

    // Precision outer wireframe icosahedron
    const cage = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.OctahedronGeometry(2.35, 1)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 })
    );
    assembly.add(cage);

    assembly.rotation.set(0.38, 0.4, 0.22);
    scene.add(assembly);

    let mouseX = 0;
    let mouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.8;
      mouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      if (!prefersReduced) {
        assembly.rotation.y += 0.0055;
        gearRing.rotation.z -= 0.008;
        assembly.rotation.x += (0.38 + mouseY * 0.5 - assembly.rotation.x) * 0.05;
        assembly.position.x += (mouseX * 0.45 - assembly.position.x) * 0.05;
      }
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full min-h-[260px] pointer-events-none"
    />
  );
}
