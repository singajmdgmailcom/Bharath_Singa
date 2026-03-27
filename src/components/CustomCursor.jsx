import { useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
  const ringSpringConfig = { damping: 24, stiffness: 150, mass: 0.8 };

  const dotX = useSpring(0, springConfig);
  const dotY = useSpring(0, springConfig);
  const ringX = useSpring(0, ringSpringConfig);
  const ringY = useSpring(0, ringSpringConfig);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const handleMouse = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [dotX, dotY, ringX, ringY]);

  return (
    <>
      <motion.div
        className="cursor-dot hidden md:block"
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        className="cursor-ring hidden md:block"
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}
