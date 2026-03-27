import { useEffect, useRef } from 'react';

const DEFAULT_COLOR  = '#00C896';
const DEFAULT_COLOR2 = '#6366F1';
const MAX_DIST     = 140;
const PARTICLE_CNT = 55;
const SHAPE_CNT    = 8;

function rand(min, max) { return Math.random() * (max - min) + min; }

/* ── particle factory ─────────────────────────────────── */
function makeParticle(w, h, color, color2) {
  return {
    x:   rand(0, w),
    y:   rand(0, h),
    vx:  rand(-0.35, 0.35),
    vy:  rand(-0.35, 0.35),
    r:   rand(1.5, 3),
    color: Math.random() > 0.7 ? color2 : color,
    opacity: rand(0.25, 0.55),
  };
}

/* ── shape factory ────────────────────────────────────── */
function makeShape(w, h, color, color2) {
  const types = ['triangle', 'square', 'ring'];
  return {
    type:    types[Math.floor(Math.random() * types.length)],
    x:       rand(0, w),
    y:       rand(0, h),
    vx:      rand(-0.18, 0.18),
    vy:      rand(-0.18, 0.18),
    size:    rand(10, 24),
    rot:     rand(0, Math.PI * 2),
    vrot:    rand(-0.005, 0.005),
    color:   Math.random() > 0.5 ? color : color2,
    opacity: rand(0.15, 0.40),
  };
}

/* ── draw helpers ─────────────────────────────────────── */
function drawTriangle(ctx, s) {
  const { x, y, size, rot, color, opacity } = s;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  const h = size * 0.866;
  ctx.moveTo(0, -h * 0.67);
  ctx.lineTo(size / 2, h * 0.33);
  ctx.lineTo(-size / 2, h * 0.33);
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

function drawSquare(ctx, s) {
  const { x, y, size, rot, color, opacity } = s;
  const half = size / 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-half, -half, size, size);
  ctx.restore();
}

function drawRing(ctx, s) {
  const { x, y, size, color, opacity } = s;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  ctx.arc(x, y, size / 2, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

/* ── main component ───────────────────────────────────── */
export default function HeroCanvas({ color = DEFAULT_COLOR, color2 = DEFAULT_COLOR2, opacity = 0.55 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = (canvas.width  = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    let particles = Array.from({ length: PARTICLE_CNT }, () => makeParticle(W, H, color, color2));
    let shapes    = Array.from({ length: SHAPE_CNT   }, () => makeShape(W, H, color, color2));

    /* resize */
    const onResize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: PARTICLE_CNT }, () => makeParticle(W, H, color, color2));
      shapes    = Array.from({ length: SHAPE_CNT   }, () => makeShape(W, H, color, color2));
    };
    window.addEventListener('resize', onResize);

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, W, H);

      /* ── move + draw particles ── */
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      /* ── draw connection lines ── */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x;
          const dy   = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            ctx.save();
            ctx.globalAlpha = (1 - dist / MAX_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = color;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      /* ── move + draw shapes ── */
      for (const s of shapes) {
        s.x   += s.vx;  s.y   += s.vy;
        s.rot += s.vrot;
        if (s.x < -40 || s.x > W + 40) s.vx *= -1;
        if (s.y < -40 || s.y > H + 40) s.vy *= -1;

        if (s.type === 'triangle') drawTriangle(ctx, s);
        else if (s.type === 'square')   drawSquare(ctx, s);
        else                             drawRing(ctx, s);
      }

      raf = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
    />
  );
}
