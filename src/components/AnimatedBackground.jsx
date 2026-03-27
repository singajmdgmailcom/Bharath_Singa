import { motion } from 'framer-motion';

/* ── helpers ───────────────────────────────────────────────
   seeded "random" so paths are deterministic on every render
────────────────────────────────────────────────────────── */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makePath(index, rangeX = 700, rangeY = 600, steps = 6) {
  const rng = seeded(index * 137 + 31);
  const xs = [0];
  const ys = [0];
  for (let i = 0; i < steps; i++) {
    xs.push((rng() * rangeX * 2) - rangeX);
    ys.push((rng() * rangeY * 2) - rangeY);
  }
  xs.push(0);
  ys.push(0);
  return { xs, ys };
}

/* ── shape list ────────────────────────────────────────────
   x / y are starting % positions (spread all over the page)
────────────────────────────────────────────────────────── */
const SHAPES = [
  // triangles
  { type: 'triangle', filled: true,  size: 28, x:  5, y:  8, color: '#00C896', opacity: 0.55, dur: 38, delay: 0   },
  { type: 'triangle', filled: false, size: 20, x: 42, y:  5, color: '#00C896', opacity: 0.45, dur: 44, delay: 2   },
  { type: 'triangle', filled: false, size: 16, x: 72, y: 20, color: '#6366F1', opacity: 0.35, dur: 50, delay: 5   },
  { type: 'triangle', filled: true,  size: 22, x: 88, y: 50, color: '#00C896', opacity: 0.40, dur: 42, delay: 1   },
  { type: 'triangle', filled: false, size: 14, x: 18, y: 80, color: '#F59E0B', opacity: 0.30, dur: 55, delay: 7   },
  { type: 'triangle', filled: true,  size: 18, x: 60, y: 75, color: '#6366F1', opacity: 0.28, dur: 46, delay: 3   },
  { type: 'triangle', filled: false, size: 24, x: 32, y: 38, color: '#00C896', opacity: 0.22, dur: 60, delay: 10  },

  // squares (rotated = diamond)
  { type: 'square', filled: false, size: 22, x:  2, y: 22, color: '#00C896', opacity: 0.38, dur: 48, delay: 1  },
  { type: 'square', filled: false, size: 16, x: 94, y: 10, color: '#6366F1', opacity: 0.32, dur: 52, delay: 4  },
  { type: 'square', filled: true,  size: 12, x: 78, y: 65, color: '#F59E0B', opacity: 0.22, dur: 40, delay: 8  },
  { type: 'square', filled: false, size: 20, x: 50, y: 48, color: '#EC4899', opacity: 0.18, dur: 65, delay: 12 },
  { type: 'square', filled: false, size: 14, x: 22, y: 58, color: '#00C896', opacity: 0.24, dur: 36, delay: 2  },

  // circles
  { type: 'circle', filled: true, size: 18, x: 82, y: 25, color: '#00C896', opacity: 0.42, dur: 34, delay: 0  },
  { type: 'circle', filled: true, size: 10, x: 10, y: 45, color: '#6366F1', opacity: 0.32, dur: 45, delay: 6  },
  { type: 'circle', filled: true, size: 14, x: 55, y: 88, color: '#EC4899', opacity: 0.28, dur: 40, delay: 3  },
  { type: 'circle', filled: true, size:  8, x: 90, y: 72, color: '#6366F1', opacity: 0.22, dur: 50, delay: 9  },
  { type: 'circle', filled: true, size: 12, x: 38, y: 92, color: '#F59E0B', opacity: 0.26, dur: 38, delay: 5  },

  // rings
  { type: 'ring', size: 44, x: 68, y: 40, color: '#00C896', opacity: 0.22, dur: 56, delay: 4  },
  { type: 'ring', size: 30, x: 25, y: 14, color: '#6366F1', opacity: 0.18, dur: 48, delay: 8  },
  { type: 'ring', size: 38, x: 88, y: 82, color: '#EC4899', opacity: 0.15, dur: 62, delay: 11 },
  { type: 'ring', size: 22, x: 48, y: 28, color: '#F59E0B', opacity: 0.18, dur: 44, delay: 2  },
];

/* ── SVG shape renderers ───────────────────────────────── */
function TriangleSVG({ size, color, opacity, filled }) {
  const h = size * 0.866;
  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`}>
      <polygon
        points={`${size / 2},0 ${size},${h} 0,${h}`}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={filled ? 0 : 1.5}
        opacity={opacity}
      />
    </svg>
  );
}

function SquareSVG({ size, color, opacity, filled }) {
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect
        x={1} y={1} width={size - 2} height={size - 2}
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={filled ? 0 : 1.5}
        opacity={opacity}
      />
    </svg>
  );
}

function CircleSVG({ size, color, opacity }) {
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={r} cy={r} r={r - 1} fill={color} opacity={opacity} />
    </svg>
  );
}

function RingSVG({ size, color, opacity }) {
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={r} cy={r} r={r - 1.5} fill="none" stroke={color} strokeWidth={1.5} opacity={opacity} />
    </svg>
  );
}

/* ── floating shape ─────────────────────────────────────── */
function FloatingShape({ shape, index }) {
  const { type, filled, size, x, y, color, opacity, dur, delay } = shape;

  // Each shape gets its own big roaming path
  const { xs, ys } = makePath(index, 620, 520, 5);

  // Rotation oscillation
  const rng = seeded(index * 53 + 17);
  const rotates = [0];
  for (let i = 0; i < 5; i++) rotates.push((rng() * 60) - 30);
  rotates.push(0);

  let svg;
  if (type === 'triangle') svg = <TriangleSVG size={size} color={color} opacity={opacity} filled={filled} />;
  else if (type === 'square')  svg = <SquareSVG  size={size} color={color} opacity={opacity} filled={filled} />;
  else if (type === 'circle')  svg = <CircleSVG  size={size} color={color} opacity={opacity} />;
  else                          svg = <RingSVG    size={size} color={color} opacity={opacity} />;

  return (
    <motion.div
      style={{ position: 'absolute', left: `${x}%`, top: `${y}%` }}
      animate={{ x: xs, y: ys, rotate: rotates }}
      transition={{
        duration:   dur,
        delay,
        repeat:     Infinity,
        ease:       'easeInOut',
        times:      Array.from({ length: xs.length }, (_, i) => i / (xs.length - 1)),
      }}
    >
      {svg}
    </motion.div>
  );
}

/* ── main export ────────────────────────────────────────── */
export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">

      {/* Soft ambient blobs */}
      {[
        { size: 380, x: '8%',  y: '5%',  color: 'rgba(0,200,150,0.06)',  dur: 9  },
        { size: 260, x: '78%', y: '12%', color: 'rgba(99,102,241,0.05)', dur: 12 },
        { size: 220, x: '55%', y: '58%', color: 'rgba(0,200,150,0.04)',  dur: 11 },
        { size: 180, x: '18%', y: '72%', color: 'rgba(245,158,11,0.04)', dur: 8  },
        { size: 300, x: '85%', y: '75%', color: 'rgba(99,102,241,0.04)', dur: 14 },
      ].map((b, i) => (
        <motion.div
          key={`blob-${i}`}
          className="absolute rounded-full"
          style={{
            width: b.size, height: b.size,
            left: b.x, top: b.y,
            background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
            filter: 'blur(50px)',
          }}
          animate={{ y: [0, -20, 0], x: [0, 12, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
        />
      ))}

      {/* Roaming geometric shapes */}
      {SHAPES.map((shape, i) => (
        <FloatingShape key={`shape-${i}`} shape={shape} index={i} />
      ))}

      {/* Subtle dot-grid */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,200,150,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
