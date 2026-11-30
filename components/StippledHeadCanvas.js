import React, { useEffect, useRef } from 'react';
import HEAD_PARTICLES from './headParticlesData';

// Same behaviour as before, with two changes:
//  1. Head is centred at 50% height (the generator centres the data on its bounding box).
//  2. Drawing is batched into alpha buckets (one fill per bucket instead of one per dot),
//     which keeps 30k+ particles smooth.
const ALPHA_BUCKETS = 7;

export default function StippledHeadCanvas({ className = '' }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const n = HEAD_PARTICLES.length;
    const nx = new Float32Array(n);
    const ny = new Float32Array(n);
    const size = new Float32Array(n);
    const hx = new Float32Array(n);
    const hy = new Float32Array(n);
    const x = new Float32Array(n);
    const y = new Float32Array(n);
    const vx = new Float32Array(n);
    const vy = new Float32Array(n);
    const buckets = Array.from({ length: ALPHA_BUCKETS }, () => []);

    for (let i = 0; i < n; i++) {
      const [a, b, s, al] = HEAD_PARTICLES[i];
      nx[i] = a;
      ny[i] = b;
      size[i] = s;
      buckets[Math.round(al * (ALPHA_BUCKETS - 1))].push(i);
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let placed = false;

    const layoutParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const scale = Math.min(width * 0.88, height * 0.88);
      const cx = width * 0.5;
      const cy = height * 0.56;

      for (let i = 0; i < n; i++) {
        hx[i] = cx + nx[i] * scale;
        hy[i] = cy + ny[i] * scale;
        if (!placed) {
          x[i] = hx[i];
          y[i] = hy[i];
        }
      }
      placed = true;
    };

    layoutParticles();

    const resizeObserver = new ResizeObserver(layoutParticles);
    resizeObserver.observe(canvas);

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = clientX - rect.left;
      pointerRef.current.y = clientY - rect.top;
      pointerRef.current.active = true;
    };
    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onPointerLeave = () => { pointerRef.current.active = false; };
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => { pointerRef.current.active = false; };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    const render = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const repelRadius = Math.max(70, Math.min(130, width * 0.22));
      const repelRadiusSq = repelRadius * repelRadius;
      const repelStrength = 14;
      const spring = 0.095;
      const damping = 0.78;
      const scaleFactor = Math.max(0.62, Math.min(1.12, width / 460));

      if (reducedMotion) {
        for (let i = 0; i < n; i++) { x[i] = hx[i]; y[i] = hy[i]; }
      } else {
        for (let i = 0; i < n; i++) {
          if (ptr.active) {
            const dx = x[i] - ptr.x;
            const dy = y[i] - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadiusSq && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const force = 1 - dist / repelRadius;
              const push = force * force * repelStrength;
              vx[i] += (dx / dist) * push;
              vy[i] += (dy / dist) * push;
            }
          }
          vx[i] += (hx[i] - x[i]) * spring;
          vy[i] += (hy[i] - y[i]) * spring;
          vx[i] *= damping;
          vy[i] *= damping;
          x[i] += vx[i];
          y[i] += vy[i];
        }
      }

      ctx.fillStyle = '#181818';
      for (let b = 0; b < ALPHA_BUCKETS; b++) {
        const list = buckets[b];
        if (!list.length) continue;
        ctx.globalAlpha = b / (ALPHA_BUCKETS - 1);
        ctx.beginPath();
        for (let k = 0; k < list.length; k++) {
          const i = list[k];
          const r = size[i] * scaleFactor;
          ctx.moveTo(x[i] + r, y[i]);
          ctx.arc(x[i], y[i], r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block touch-pan-y select-none ${className}`}
      aria-label="Interactive traced stipple portrait with cursor particle displacement"
    />
  );
}
