import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles, Zap } from 'lucide-react';

// Real-time interactive 3D pink glass sphere + orbiting wireframe + particles
export default function PinkGlassOrb() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Precompute icosahedron vertices & edges for inner geometric sculpture
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Orbiting particles in 3D spherical coordinates
    const particles = Array.from({ length: 58 }, (_, i) => ({
      angle: (i / 58) * Math.PI * 2,
      radius: 1.18 + (i % 7) * 0.09,
      tiltX: ((i % 5) - 2) * 0.34,
      tiltZ: ((i % 4) - 1.5) * 0.28,
      speed: (0.004 + (i % 6) * 0.0014) * (i % 2 === 0 ? 1 : -1),
      size: 1.1 + (i % 3) * 0.9,
      hue: i % 3 === 0 ? '#FFFFFF' : i % 2 === 0 ? '#FF69B4' : '#FF1493',
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
      pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });

    let time = 0;

    const project = (x, y, z, cx, cy, scale) => {
      const perspective = 3.4 / (3.4 - z);
      return {
        x: cx + x * scale * perspective,
        y: cy + y * scale * perspective,
        z,
        perspective,
      };
    };

    const rotate3D = (x, y, z, rx, ry) => {
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      return [x1, y2, z2];
    };

    const drawRing = (cx, cy, radius, tiltX, tiltY, rotation, strokeStyle, lineWidth, dash = []) => {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash(dash);
      const steps = 96;
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2 + rotation;
        let x = Math.cos(theta) * 1.48;
        let y = Math.sin(theta) * 1.48;
        let z = 0;
        [x, y, z] = rotate3D(x, y, z, tiltX, tiltY);
        const p = project(x, y, z, cx, cy, radius);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const baseR = Math.min(w, h) * 0.27;

      if (!prefersReduced) {
        time += 0.012;
      }

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.05;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.05;

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      ctx.clearRect(0, 0, w, h);

      // Outer atmospheric bloom behind sphere
      const aura = ctx.createRadialGradient(cx, cy, baseR * 0.2, cx, cy, baseR * 2.15);
      aura.addColorStop(0, 'rgba(255, 20, 147, 0.34)');
      aura.addColorStop(0.42, 'rgba(255, 0, 168, 0.14)');
      aura.addColorStop(1, 'rgba(19, 0, 15, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 2.15, 0, Math.PI * 2);
      ctx.fill();

      // Back orbital rings
      drawRing(
        cx,
        cy,
        baseR,
        1.12 + py * 0.18,
        0.35 + px * 0.2,
        time * 0.45,
        'rgba(255, 105, 180, 0.28)',
        1.4 * dpr
      );
      drawRing(
        cx,
        cy,
        baseR * 1.12,
        0.65 - py * 0.15,
        -0.55 + px * 0.18,
        -time * 0.3,
        'rgba(255, 20, 147, 0.22)',
        1 * dpr,
        [5 * dpr, 7 * dpr]
      );

      // Back-layer particles
      const computedParticles = particles.map((p) => {
        const a = p.angle + time * p.speed * 60;
        let x = Math.cos(a) * p.radius;
        let y = Math.sin(a) * p.radius * 0.45;
        let z = Math.sin(a) * p.radius * 0.9;
        [x, y, z] = rotate3D(x, y, z, p.tiltX + py * 0.25, p.tiltZ + px * 0.25);
        return { ...p, proj: project(x, y, z, cx, cy, baseR) };
      });

      for (const pt of computedParticles) {
        if (pt.proj.z < 0) {
          ctx.beginPath();
          ctx.fillStyle = pt.hue;
          ctx.globalAlpha = Math.max(0.15, (pt.proj.z + 1.6) * 0.32);
          ctx.arc(pt.proj.x, pt.proj.y, pt.size * dpr * pt.proj.perspective, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // === MAIN 3D PINK GLASS SPHERE ===
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.clip();

      // Deep translucent fuchsia glass core
      const sphereGrad = ctx.createRadialGradient(
        cx - baseR * (0.34 - px * 0.12),
        cy - baseR * (0.36 - py * 0.12),
        baseR * 0.08,
        cx,
        cy,
        baseR * 1.05
      );
      sphereGrad.addColorStop(0, 'rgba(255, 195, 232, 0.72)');
      sphereGrad.addColorStop(0.24, 'rgba(255, 105, 180, 0.54)');
      sphereGrad.addColorStop(0.58, 'rgba(255, 20, 147, 0.36)');
      sphereGrad.addColorStop(0.84, 'rgba(94, 0, 62, 0.78)');
      sphereGrad.addColorStop(1, 'rgba(255, 0, 168, 0.42)');
      ctx.fillStyle = sphereGrad;
      ctx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 2);

      // Animated internal caustic light wave
      const waveX = cx + Math.cos(time * 1.1) * baseR * 0.32;
      const waveY = cy + Math.sin(time * 0.9) * baseR * 0.28;
      const caustic = ctx.createRadialGradient(waveX, waveY, baseR * 0.05, waveX, waveY, baseR * 0.85);
      caustic.addColorStop(0, 'rgba(255, 0, 168, 0.55)');
      caustic.addColorStop(0.5, 'rgba(255, 105, 180, 0.18)');
      caustic.addColorStop(1, 'rgba(36, 0, 25, 0)');
      ctx.fillStyle = caustic;
      ctx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 2);

      // Inner rotating geometric crystal (icosahedron wireframe)
      const projectedVerts = rawVerts.map(([x, y, z]) => {
        const [rx, ry, rz] = rotate3D(
          x * 0.72,
          y * 0.72,
          z * 0.72,
          time * 0.55 + py * 0.6,
          time * 0.75 + px * 0.6
        );
        return project(rx, ry, rz, cx, cy, baseR);
      });

      ctx.lineWidth = 1.15 * dpr;
      for (const [i, j] of edges) {
        const a = projectedVerts[i];
        const b = projectedVerts[j];
        const depthAlpha = Math.max(0.14, Math.min(0.75, ((a.z + b.z) / 2 + 1) * 0.38));
        ctx.strokeStyle = `rgba(255, 224, 242, ${depthAlpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Glowing vertices inside crystal
      for (const v of projectedVerts) {
        const alpha = Math.max(0.22, Math.min(0.95, (v.z + 1) * 0.55));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Specular curved glass highlight top-left
      const spec = ctx.createRadialGradient(
        cx - baseR * 0.38,
        cy - baseR * 0.4,
        baseR * 0.02,
        cx - baseR * 0.32,
        cy - baseR * 0.34,
        baseR * 0.52
      );
      spec.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
      spec.addColorStop(0.35, 'rgba(255, 200, 232, 0.28)');
      spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = spec;
      ctx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 2);

      // Lower rim bounce reflection
      const rim = ctx.createRadialGradient(
        cx + baseR * 0.25,
        cy + baseR * 0.45,
        baseR * 0.05,
        cx + baseR * 0.25,
        cy + baseR * 0.45,
        baseR * 0.72
      );
      rim.addColorStop(0, 'rgba(255, 105, 180, 0.48)');
      rim.addColorStop(1, 'rgba(255, 20, 147, 0)');
      ctx.fillStyle = rim;
      ctx.fillRect(cx - baseR, cy - baseR, baseR * 2, baseR * 2);

      ctx.restore();

      // Crisp glass Fresnel outer rim
      const rimStroke = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
      rimStroke.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      rimStroke.addColorStop(0.45, 'rgba(255, 105, 180, 0.55)');
      rimStroke.addColorStop(1, 'rgba(255, 0, 168, 0.75)');
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 1.8 * dpr;
      ctx.stroke();

      // Front-layer glowing particles
      for (const pt of computedParticles) {
        if (pt.proj.z >= 0) {
          ctx.save();
          ctx.shadowColor = '#FF1493';
          ctx.shadowBlur = 10 * dpr;
          ctx.beginPath();
          ctx.fillStyle = pt.hue;
          ctx.globalAlpha = Math.min(1, 0.55 + pt.proj.z * 0.4);
          ctx.arc(pt.proj.x, pt.proj.y, pt.size * dpr * pt.proj.perspective, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <div className="relative mx-auto flex h-[360px] w-full max-w-[460px] items-center justify-center sm:h-[440px] lg:h-[520px] lg:max-w-[540px]">
      {/* Subtle rotating geometric halo behind canvas */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-dashed border-[#FF69B4]/20 sm:h-[370px] sm:w-[370px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[250px] w-[250px] rounded-[36%] border border-[#FF1493]/18 sm:h-[310px] sm:w-[310px]"
      />

      {/* Interactive 3D Canvas */}
      <canvas
        ref={canvasRef}
        aria-label="Interactive abstract 3D pink glass sphere with orbiting geometric light particles"
        className="relative z-10 h-full w-full"
      />

      {/* Floating Geometric Shard 1 */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-10, 10, -10], rotate: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-10 left-4 z-20 hidden h-10 w-10 rotate-45 rounded-xl border border-[#FF69B4]/40 bg-gradient-to-br from-[#FF1493]/30 to-[#240019]/70 shadow-[0_0_25px_rgba(255,20,147,0.45)] backdrop-blur-md sm:block"
      />

      {/* Floating Geometric Shard 2 */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [10, -12, 10], rotate: [15, -8, 15] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-8 bottom-16 z-20 hidden h-7 w-7 rounded-full border border-[#FF69B4]/55 bg-gradient-to-tr from-[#FF00A8]/45 to-white/25 shadow-[0_0_22px_rgba(255,0,168,0.6)] sm:block"
      />

      {/* Futuristic Floating HUD Pill — Top Right */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: [0, -7, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.45 },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="glass-card absolute top-6 right-1 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:right-2"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF1493]/20 text-[#FF69B4]">
          <Code2 className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#D6A3C2] uppercase">
            B.Tech CS • Year 1
          </p>
          <p className="text-xs font-semibold text-white">Newton School of Tech</p>
        </div>
      </motion.div>

      {/* Futuristic Floating HUD Pill — Bottom Left */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.65 },
          y: { duration: 7.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="glass-card absolute bottom-6 left-1 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:left-2"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF00A8]/20 text-[#FF69B4]">
          <Zap className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#D6A3C2] uppercase">
            Code × Athletics
          </p>
          <p className="text-xs font-semibold text-white">10 PRs • 4 Live Builds</p>
        </div>
      </motion.div>

      {/* Subtle telemetry tag bottom-right */}
      <div className="pointer-events-none absolute right-4 bottom-2 z-20 hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#D6A3C2]/70 uppercase sm:flex">
        <Sparkles className="h-3 w-3 text-[#FF69B4]" />
        <span>INTERACTIVE ORB</span>
      </div>
    </div>
  );
}
