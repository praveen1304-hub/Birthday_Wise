import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Animated cute pastel SVG butterfly used across Welcome, Hero, Gift, and Finale screens.
 */
export function FloatingButterfly({
  style = {},
  colorA = '#FF9BC3',
  colorB = '#C6A7F7',
  size = 42,
  delay = '0s',
}) {
  const uid = React.useId().replace(/:/g, '');
  return (
    <div
      className="butterfly-wrap"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        animationDelay: delay,
        willChange: 'transform',
        filter: 'drop-shadow(0 4px 8px rgba(226, 121, 173, 0.28))',
        ...style,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size} height={size} fill="none">
        <defs>
          <linearGradient id={`wing-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorA} stopOpacity="0.95" />
            <stop offset="60%" stopColor={colorB} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFE4A3" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <g className="butterfly-wing-left">
          <path
            d="M23 22C16 10 4 10 6 20C7.5 27 16 27 23 24Z"
            fill={`url(#wing-${uid})`}
          />
          <path
            d="M23 25C16 26 9 32 13 37C17 41 22 33 23 26Z"
            fill={`url(#wing-${uid})`}
            opacity="0.88"
          />
        </g>
        <g className="butterfly-wing-right">
          <path
            d="M25 22C32 10 44 10 42 20C40.5 27 32 27 25 24Z"
            fill={`url(#wing-${uid})`}
          />
          <path
            d="M25 25C32 26 39 32 35 37C31 41 26 33 25 26Z"
            fill={`url(#wing-${uid})`}
            opacity="0.88"
          />
        </g>
        <rect x="23" y="15" width="2" height="17" rx="1" fill="#b7669c" />
      </svg>
    </div>
  );
}

/**
 * Reusable HTML5 Canvas overlay for pastel digital fireworks & confetti bursts.
 * Vivid kawaii/coquette palette tuned for light pastel blush backgrounds.
 */
export function FireworksConfettiCanvas({
  active = false,
  continuous = false,
  intensity = 1,
}) {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReduced) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ['#FF6FA9', '#C084FC', '#FFB3D1', '#F5B841', '#7CC6FE', '#E25F95'];
    const particles = [];
    const confetti = [];
    const rockets = [];

    const spawnFirework = (cx, cy, count = 48) => {
      const baseColor = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 2.1 + Math.random() * 4.8 * intensity;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          radius: 2 + Math.random() * 2.2,
          color: Math.random() > 0.35 ? baseColor : palette[Math.floor(Math.random() * palette.length)],
          px: cx,
          py: cy,
        });
      }
    };

    const spawnConfettiBurst = (count = 72) => {
      const w = window.innerWidth;
      for (let i = 0; i < count; i += 1) {
        confetti.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 3.2,
          vy: 2.2 + Math.random() * 3.2,
          size: 7 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.15,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    };

    const launchRocket = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      rockets.push({
        x: w * (0.15 + Math.random() * 0.7),
        y: h + 10,
        targetY: h * (0.14 + Math.random() * 0.34),
        vy: -(8 + Math.random() * 3.5),
        vx: (Math.random() - 0.5) * 1.8,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    spawnConfettiBurst(Math.round(80 * intensity));
    spawnFirework(window.innerWidth * 0.28, window.innerHeight * 0.28, 54);
    spawnFirework(window.innerWidth * 0.72, window.innerHeight * 0.24, 54);
    const midTimer = setTimeout(() => {
      spawnFirework(window.innerWidth * 0.5, window.innerHeight * 0.22, 62);
    }, 340);

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (continuous && frame % 54 === 0) {
        launchRocket();
      }
      if (continuous && frame % 130 === 0) {
        spawnConfettiBurst(30);
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.2) {
          spawnFirework(r.x, r.y, 48);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.alpha * 0.65;
        ctx.lineWidth = p.radius * 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      for (let i = confetti.length - 1; i >= 0; i -= 1) {
        const c = confetti[i];
        c.x += c.vx + Math.sin(frame * 0.04 + i) * 0.4;
        c.y += c.vy;
        c.rot += c.vRot;
        if (c.y > window.innerHeight + 30) {
          confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
        ctx.restore();
      }

      ctx.globalAlpha = 1;

      if (continuous || particles.length > 0 || confetti.length > 0 || rockets.length > 0) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      clearTimeout(midTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active, continuous, intensity, prefersReduced]);

  if (!active || prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 60,
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Persistent cute pastel balloons floating gently across every screen & slide of the site.
 */
const GLOBAL_BALLOONS = [
  { left: '3%', top: '16%', color: '#FF9BC3', size: 48, delay: '0s', mode: 'bob' },
  { left: '7%', top: '62%', color: '#C6A7F7', size: 42, delay: '-2.2s', mode: 'bob' },
  { right: '3%', top: '20%', color: '#FFD27D', size: 48, delay: '-1.1s', mode: 'bob' },
  { right: '7%', top: '64%', color: '#FFB8D2', size: 44, delay: '-3.1s', mode: 'bob' },
  { left: '14%', color: '#F4BBD5', size: 38, duration: '18s', delay: '-4s', mode: 'rise' },
  { right: '14%', color: '#D8BFFF', size: 40, duration: '21s', delay: '-10s', mode: 'rise' },
  { left: '24%', color: '#FFE099', size: 34, duration: '23s', delay: '-15s', mode: 'rise' },
  { right: '25%', color: '#FF9EC4', size: 36, duration: '19s', delay: '-7s', mode: 'rise' },
];

export function GlobalBalloons() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
      aria-hidden="true"
    >
      {GLOBAL_BALLOONS.map((b, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: b.left,
            right: b.right,
            top: b.mode === 'bob' ? b.top : 0,
            animation:
              b.mode === 'bob'
                ? `balloonRise 6.4s ease-in-out infinite`
                : `balloonSkyFloat ${b.duration} linear infinite`,
            animationDelay: b.delay,
            willChange: 'transform',
            opacity: 0.78,
          }}
        >
          <svg
            width={b.size}
            height={b.size * 1.5}
            viewBox="0 0 60 92"
            fill="none"
          >
            <ellipse cx="30" cy="28" rx="22" ry="26" fill={b.color} fillOpacity="0.92" />
            <ellipse cx="22" cy="19" rx="6" ry="9" fill="#FFFFFF" fillOpacity="0.58" />
            <path d="M27 54 L33 54 L30 58 Z" fill={b.color} />
            <path
              d="M30 58 Q24 70 31 80 T28 92"
              stroke="#e597ba"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * Dreamy pastel falling petals, twinkling mini-sparkles, and cute cursor heart/star trail.
 */
export default function ParticleBackground({ warpBoost = false }) {
  const bgCanvasRef = useRef(null);
  const cursorCanvasRef = useRef(null);
  const warpRef = useRef(warpBoost);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    warpRef.current = warpBoost;
  }, [warpBoost]);

  // Soft pastel floating petals & dainty bokeh sparkles
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 768;
    const count = prefersReduced ? 28 : isMobile ? 36 : 56;
    const palette = ['#FFB3D1', '#D6B8FF', '#FFE2A8', '#FF9BC3', '#F4BBD5'];

    const items = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 3 + Math.random() * 4.5,
      alpha: 0.35 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.25 + Math.random() * 0.45,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      isPetal: idx % 2 === 0,
      color: palette[idx % palette.length],
    }));

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const speedMult = warpRef.current && !prefersReduced ? 4.2 : 1;

      for (let i = 0; i < items.length; i += 1) {
        const p = items[i];
        p.phase += 0.02;

        if (!prefersReduced) {
          p.x += (p.vx + Math.sin(p.phase) * 0.3) * speedMult;
          p.y += p.vy * speedMult;
          p.rot += p.vRot * speedMult;

          if (p.y > h + 15) {
            p.y = -15;
            p.x = Math.random() * w;
          }
          if (p.x < -15) p.x = w + 15;
          if (p.x > w + 15) p.x = -15;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.phase));
        ctx.fillStyle = p.color;

        if (p.isPetal) {
          // Soft cherry blossom / rose petal oval
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.15, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Dainty 4-point sparkle
          const s = p.size * 1.1;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, 0, s, 0);
          ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
        }

        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  // On-demand pastel sparkle cursor trail + cute click/tap heart/star bursts
  useEffect(() => {
    if (prefersReduced) return undefined;
    const canvas = cursorCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const isTouchOnly =
      ('ontouchstart' in window || navigator.maxTouchPoints > 0) &&
      window.innerWidth < 1024;

    const sparkles = [];
    const colors = ['#FF7EB6', '#C6A7F7', '#F5B841', '#FF9EC4'];
    let lastSpawn = 0;
    let animId = null;

    const ensureLoop = () => {
      if (animId !== null) return;
      const tick = () => {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = sparkles.length - 1; i >= 0; i -= 1) {
          const sp = sparkles[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += sp.gravity || 0;
          sp.alpha -= sp.decay;
          if (sp.alpha <= 0) {
            sparkles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = sp.alpha;
          ctx.fillStyle = sp.color;
          ctx.translate(sp.x, sp.y);
          if (sp.isStar) {
            const s = sp.size * 1.6;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.quadraticCurveTo(0, 0, s, 0);
            ctx.quadraticCurveTo(0, 0, 0, s);
            ctx.quadraticCurveTo(0, 0, -s, 0);
            ctx.quadraticCurveTo(0, 0, 0, -s);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, sp.size * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (sparkles.length > 0) {
          animId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          animId = null;
        }
      };
      animId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      if (isTouchOnly) return;
      const now = performance.now();
      if (now - lastSpawn < 24) return;
      lastSpawn = now;

      sparkles.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.7 - Math.random() * 1.0,
        size: 2 + Math.random() * 2.6,
        alpha: 0.9,
        decay: 0.032,
        color: colors[Math.floor(Math.random() * colors.length)],
        isStar: Math.random() > 0.45,
      });
      ensureLoop();
    };

    const onPointerDown = (e) => {
      const burstCount = 12;
      for (let i = 0; i < burstCount; i += 1) {
        const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.25;
        const speed = 1.5 + Math.random() * 2.6;
        sparkles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          gravity: 0.04,
          size: 2.3 + Math.random() * 2.6,
          alpha: 1,
          decay: 0.024,
          color: colors[i % colors.length],
          isStar: i % 2 === 0,
        });
      }
      ensureLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  return (
    <>
      <canvas
        ref={bgCanvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      <canvas
        ref={cursorCanvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 80,
        }}
        aria-hidden="true"
      />
    </>
  );
}
