import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { RiMapPinLine, RiCalendarLine, RiMedalLine } from 'react-icons/ri';
import { education } from '../data/portfolioData';
import { iconMap } from '../utils/iconRegistry';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../utils/animations';

/* ── card content ─────────────────────────────────────── */
function CardContent({ item, EduIcon }) {
  return (
    <div className="relative">
      {item.current && (
        <div className="absolute -top-3 right-4 flex items-center gap-1.5 bg-accent text-white text-xs font-mono px-3 py-1 rounded-full shadow-md z-10">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Current
        </div>
      )}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
          {EduIcon && <EduIcon size={20} className="text-accent" strokeWidth={1.8} />}
        </div>
        <div className="flex items-center gap-1.5">
          <RiCalendarLine size={11} className="text-accent" />
          <span className="font-mono text-xs text-accent font-semibold">{item.period}</span>
        </div>
      </div>
      <h3 className="font-heading font-bold text-primary dark:text-white text-lg leading-snug mb-1">
        {item.institution}
      </h3>
      <div className="flex items-center gap-1.5 mb-2">
        <RiMapPinLine size={11} className="text-secondary dark:text-dark-secondary" />
        <span className="font-body text-xs text-secondary dark:text-dark-secondary">{item.location}</span>
      </div>
      <p className="font-body text-sm text-secondary dark:text-dark-secondary leading-relaxed mb-4">
        {item.degree}
      </p>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
        <RiMedalLine size={13} className="text-accent" />
        <span className="font-mono font-bold text-accent text-sm">{item.result}</span>
      </div>
    </div>
  );
}

/* ── desktop row ──────────────────────────────────────── */
function TimelineRow({ item, index, dotRef }) {
  const { ref, isInView } = useScrollReveal({ amount: 0, margin: '200px 0px 200px 0px' });
  const isLeft = index % 2 === 0;
  const EduIcon = iconMap[item.icon];

  return (
    <div
      ref={ref}
      className="hidden md:grid"
      style={{ gridTemplateColumns: '1fr 80px 1fr', minHeight: '200px' }}
    >
      {/* Left */}
      <div className="py-6 pr-8 flex items-center justify-end">
        {isLeft && (
          <motion.div
            className="card-base w-full relative"
            variants={fadeInLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -10px rgba(0,200,150,0.18)', transition: { type: 'spring', stiffness: 300, damping: 28 } }}
          >
            <CardContent item={item} EduIcon={EduIcon} />
            <span className="absolute top-1/2 w-4 h-4 bg-white dark:bg-dark-card border-r border-t border-border dark:border-dark-border" style={{ right: '-9px', transform: 'translateY(-50%) rotate(45deg)' }} />
          </motion.div>
        )}
      </div>

      {/* Center — muted track + static dot with ref */}
      <div className="relative flex flex-col items-center">
        {/* full-height track for this row */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-accent/10" />

        {/* static dot — ref captured here */}
        <motion.div
          ref={dotRef}
          className="relative z-20 mt-[5rem] flex items-center justify-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22, delay: index * 0.15 + 0.1 }}
        >
          {/* outer pulse */}
          <motion.span
            className="absolute rounded-full bg-accent/10"
            style={{ width: 36, height: 36 }}
            animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: index * 0.7, ease: 'easeInOut' }}
          />
          {/* mid ring */}
          <span className="absolute w-6 h-6 rounded-full border-2 border-accent/35" />
          {/* solid core */}
          <span className="w-4 h-4 rounded-full bg-accent z-10" style={{ boxShadow: '0 0 10px rgba(0,200,150,0.6)' }} />
        </motion.div>
      </div>

      {/* Right */}
      <div className="py-6 pl-8 flex items-center justify-start">
        {!isLeft && (
          <motion.div
            className="card-base w-full relative"
            variants={fadeInRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -10px rgba(0,200,150,0.18)', transition: { type: 'spring', stiffness: 300, damping: 28 } }}
          >
            <CardContent item={item} EduIcon={EduIcon} />
            <span className="absolute top-1/2 w-4 h-4 bg-white dark:bg-dark-card border-l border-b border-border dark:border-dark-border" style={{ left: '-9px', transform: 'translateY(-50%) rotate(45deg)' }} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

/* ── mobile row ───────────────────────────────────────── */
function MobileRow({ item, index }) {
  const { ref, isInView } = useScrollReveal({ amount: 0, margin: '200px 0px 200px 0px' });
  const EduIcon = iconMap[item.icon];
  return (
    <motion.div ref={ref} className="md:hidden flex gap-4 items-start" variants={fadeInLeft} initial="hidden" animate={isInView ? 'visible' : 'hidden'} transition={{ delay: index * 0.12 }}>
      <div className="flex flex-col items-center pt-2 shrink-0">
        <div className="w-4 h-4 rounded-full bg-accent" style={{ boxShadow: '0 0 10px rgba(0,200,150,0.6)' }} />
        {index < education.length - 1 && <div className="w-0.5 flex-1 mt-1 min-h-[80px]" style={{ background: 'linear-gradient(to bottom, #00C896, rgba(0,200,150,0.2))' }} />}
      </div>
      <div className="card-base flex-1 mb-4"><CardContent item={item} EduIcon={EduIcon} /></div>
    </motion.div>
  );
}

/* ── main export ──────────────────────────────────────── */
export default function Education() {
  const { ref: headerRef, isInView } = useScrollReveal();

  const timelineRef = useRef(null);
  const dotRefs     = useRef([]); // one ref per education item

  /*
   * measuredPositions: array of pixel offsets (from container top)
   * for the CENTER of each static dot.
   * e.g. [100, 300, 510]
   */
  const [measuredPositions, setMeasuredPositions] = useState([]);

  useEffect(() => {
    function measure() {
      if (!timelineRef.current) return;
      const containerTop = timelineRef.current.getBoundingClientRect().top;

      const positions = dotRefs.current
        .filter(Boolean)
        .map((el) => {
          const r = el.getBoundingClientRect();
          // center Y of the dot, relative to container
          return r.top - containerTop + r.height / 2;
        });

      if (positions.length === education.length) {
        setMeasuredPositions(positions);
      }
    }

    // Wait two frames so the DOM is fully painted
    requestAnimationFrame(() => requestAnimationFrame(measure));
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  /* ── scroll progress through this section ── */
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    // start tracking when section top hits 70% down from viewport top
    // stop  tracking when section bottom is at 30% from viewport top
    offset: ['start 70%', 'end 30%'],
  });

  /* spring wrapping for smooth, springy lag */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  /*
   * Multi-stop transform:
   *   progress 0   → exactly on first dot
   *   progress 0.5 → exactly on middle dot (for 3 items)
   *   progress 1   → exactly on last dot
   *
   * clamp: false  → beyond [0,1] the dot extrapolates linearly
   *   so it naturally goes ABOVE the first dot when scrolling up past it
   *   and BELOW the last dot when scrolling past the section bottom
   */
  const n = measuredPositions.length;

  // evenly spaced input: [0, 0.5, 1] for 3 items
  const progressStops = n > 1
    ? measuredPositions.map((_, i) => i / (n - 1))
    : [0, 1];

  // For the traveling dot — no clamping so it overflows above/below
  const dotY = useTransform(
    smoothProgress,
    n > 1 ? progressStops : [0, 1],
    n > 1 ? measuredPositions : [0, 100],
    { clamp: false }
  );

  // For the gradient fill line — clamped so it doesn't overflow the track
  const lineStart = measuredPositions[0]     ?? 0;
  const lineEnd   = measuredPositions[n - 1] ?? 0;
  const lineHeight = lineEnd - lineStart;

  const filledFraction = useTransform(smoothProgress, [0, 1], [0, lineHeight], { clamp: true });

  const ready = n === education.length;

  return (
    <section id="education" className="py-24 px-4 md:px-8 bg-primary/[0.02] dark:bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div ref={headerRef} variants={staggerContainer(0.15)} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="mb-14 text-center">
          <motion.span variants={fadeInUp} className="section-tag">// 04 — Education</motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">Academic Journey</motion.h2>
          <motion.p variants={fadeInUp} className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl mx-auto">
            Building knowledge from fundamentals to cutting-edge computing.
          </motion.p>
        </motion.div>

        {/* ── Desktop timeline ── */}
        <div ref={timelineRef} className="relative hidden md:block">

          {/* ① Muted full track (first dot → last dot) */}
          {ready && (
            <div className="absolute z-0 w-0.5 rounded-full bg-accent/12" style={{ left: 'calc(50% - 1px)', top: lineStart, height: lineHeight }} />
          )}

          {/* ② Gradient fill that grows as you scroll */}
          {ready && (
            <motion.div
              className="absolute z-10 w-0.5 rounded-full origin-top"
              style={{
                left: 'calc(50% - 1px)',
                top: lineStart,
                height: filledFraction,
                background: 'linear-gradient(180deg, #00C896 0%, #6366f1 50%, #00C896 100%)',
              }}
            />
          )}

          {/* ③ TRAVELING DOT
               - positioned at the exact center of each static dot as scrollProgress hits 0/0.5/1
               - clamp:false means it glides above the first dot when scrolling UP past the section
                 and below the last dot when scrolling DOWN past the section
               - marginTop: -7 (half dot height) keeps it visually centered on the position
          */}
          {ready && (
            <motion.div
              className="absolute z-30"
              style={{
                left:        'calc(50% - 7px)',
                top:         dotY,
                marginTop:   -7,          // ← center: half of 14px dot height
                width:       14,
                height:      14,
                borderRadius: '50%',
                background:   '#fff',
                boxShadow:    '0 0 0 2.5px #00C896, 0 0 0 5px rgba(0,200,150,0.25), 0 0 20px 6px rgba(0,200,150,0.55)',
                pointerEvents: 'none',
              }}
            />
          )}

          {/* ④ Row items */}
          {education.map((item, i) => (
            <TimelineRow
              key={item.id}
              item={item}
              index={i}
              dotRef={(el) => { dotRefs.current[i] = el; }}
            />
          ))}
        </div>

        {/* ── Mobile ── */}
        <div className="flex flex-col md:hidden">
          {education.map((item, i) => (
            <MobileRow key={item.id} item={item} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
