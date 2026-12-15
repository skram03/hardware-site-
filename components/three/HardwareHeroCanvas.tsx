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
      44,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.35, 5.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xf8fafc, 1.15);
    const cobaltLight = new THREE.DirectionalLight(0x3b82f6, 2.4);
    cobaltLight.position.set(4, 5, 4);
    const voltRim = new THREE.DirectionalLight(0xf59e0b, 1.5);
    voltRim.position.set(-4, -2, 3);
    scene.add(ambient, cobaltLight, voltRim);

    const assembly = new THREE.Group();

    // Brushed Titanium Hex Head
    const hexHead = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 0.55, 6),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.78,
        roughness: 0.24,
      })
    );
    const hexWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(1.17, 1.17, 0.56, 6)),
      new THREE.LineBasicMaterial({ color: 0xf59e0b })
    );
    assembly.add(hexHead, hexWire);

    // Machined Steel Shaft
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 1.9, 24),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    shaft.position.y = -1.1;
    assembly.add(shaft);

    // Precision Cobalt Collar Ring
    const gearRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.065, 16, 48),
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        metalness: 0.65,
        roughness: 0.22,
      })
    );
    gearRing.rotation.x = Math.PI / 2.6;
    assembly.add(gearRing);

    const cage = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.OctahedronGeometry(2.35, 1)),
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.16 })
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

  if (!webglReady) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full min-h-[260px] pointer-events-none"
    />
  );
}
