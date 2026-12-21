import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ThreeBackdropProps {
  intensity?: 'intro' | 'ambient';
}

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function createSoftGlowTexture(colorHex: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, colorHex);
    grad.addColorStop(0.35, colorHex + 'aa');
    grad.addColorStop(1, colorHex + '00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Lightweight Three.js golden dust & floating rose/marigold petal field.
 * Automatically reduces particles on mobile and gracefully falls back to CSS
 * when WebGL is unavailable or prefers-reduced-motion is enabled.
 */
export const ThreeBackdrop: React.FC<ThreeBackdropProps> = ({ intensity = 'ambient' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!canUseWebGL()) {
      setFallback(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const goldCount = isMobile ? (intensity === 'intro' ? 26 : 18) : intensity === 'intro' ? 78 : 50;
    const petalCount = isMobile ? 5 : intensity === 'intro' ? 18 : 12;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 14;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Golden floating bokeh particles
    const positions = new Float32Array(goldCount * 3);
    const speeds = new Float32Array(goldCount);
    for (let i = 0; i < goldCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      speeds[i] = 0.004 + Math.random() * 0.008;
    }

    const goldGeom = new THREE.BufferGeometry();
    goldGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const glowTex = createSoftGlowTexture('#f2d68d');
    const goldMat = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.3,
      map: glowTex,
      transparent: true,
      opacity: intensity === 'intro' ? 0.8 : 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const goldPoints = new THREE.Points(goldGeom, goldMat);
    scene.add(goldPoints);

    // Subtle floating rose & marigold petals
    const petalGeom = new THREE.ShapeGeometry(
      (() => {
        const s = new THREE.Shape();
        s.moveTo(0, 0);
        s.quadraticCurveTo(0.14, 0.16, 0, 0.36);
        s.quadraticCurveTo(-0.14, 0.16, 0, 0);
        return s;
      })()
    );

    const crimsonMat = new THREE.MeshBasicMaterial({
      color: 0xa41c2f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: intensity === 'intro' ? 0.68 : 0.45,
    });
    const marigoldMat = new THREE.MeshBasicMaterial({
      color: 0xd98a2b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: intensity === 'intro' ? 0.62 : 0.4,
    });

    const petals: {
      mesh: THREE.Mesh;
      vy: number;
      vx: number;
      rx: number;
      ry: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < petalCount; i++) {
      const mesh = new THREE.Mesh(petalGeom, i % 2 === 0 ? crimsonMat : marigoldMat);
      mesh.position.set(
        (Math.random() - 0.5) * 26,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 6
      );
      const scale = 0.65 + Math.random() * 0.85;
      mesh.scale.set(scale, scale, scale);
      scene.add(mesh);
      petals.push({
        mesh,
        vy: 0.008 + Math.random() * 0.012,
        vx: (Math.random() - 0.5) * 0.006,
        rx: (Math.random() - 0.5) * 0.02,
        ry: (Math.random() - 0.5) * 0.024,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle camera parallax
      camera.position.x += (pointerX * 0.8 - camera.position.x) * 0.025;
      camera.position.y += (-pointerY * 0.5 - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);

      // Drift golden particles gently upward
      const posAttr = goldGeom.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < goldCount; i++) {
        let y = posAttr.getY(i) + speeds[i];
        let x = posAttr.getX(i) + Math.sin(t * 0.4 + i) * 0.0018;
        if (y > 9.5) y = -9.5;
        if (x > 14.5) x = -14.5;
        if (x < -14.5) x = 14.5;
        posAttr.setXYZ(i, x, y, posAttr.getZ(i));
      }
      posAttr.needsUpdate = true;

      // Float petals gracefully downward
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.mesh.position.y -= p.vy;
        p.mesh.position.x += p.vx + Math.sin(t * 0.7 + p.phase) * 0.006;
        p.mesh.rotation.x += p.rx;
        p.mesh.rotation.y += p.ry;
        if (p.mesh.position.y < -10) {
          p.mesh.position.y = 10;
          p.mesh.position.x = (Math.random() - 0.5) * 26;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      goldGeom.dispose();
      goldMat.dispose();
      glowTex.dispose();
      petalGeom.dispose();
      crimsonMat.dispose();
      marigoldMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity, reducedMotion]);

  if (reducedMotion) return null;

  if (fallback) {
    // Graceful CSS fallback petals when WebGL is unavailable
    const items = Array.from({ length: 10 }, (_, i) => i);
    return (
      <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
        {items.map((idx) => (
          <span
            key={idx}
            className="petal-item block rounded-full"
            style={
              {
                left: `${(idx * 10 + 4) % 96}%`,
                width: `${8 + (idx % 3) * 3}px`,
                height: `${12 + (idx % 3) * 4}px`,
                background:
                  idx % 2 === 0
                    ? 'linear-gradient(135deg, #b82135, #73101f)'
                    : 'linear-gradient(135deg, #e5a33b, #c2761d)',
                opacity: 0.55,
                '--fall-duration': `${14 + (idx % 5) * 3}s`,
                '--fall-delay': `-${idx * 1.9}s`,
                '--drift-x': `${idx % 2 === 0 ? 55 : -55}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    />
  );
};
