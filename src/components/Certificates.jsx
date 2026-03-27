import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiCalendarLine, RiExternalLinkLine, RiRefreshLine } from 'react-icons/ri';
import { certificates } from '../data/portfolioData';
import { iconMap } from '../utils/iconRegistry';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp } from '../utils/animations';

/* ── single flip card ─────────────────────────────────── */
function CertCard({ cert, index }) {
  const { ref, isInView } = useScrollReveal();
  const [flipped, setFlipped] = useState(false);
  const [imgErr, setImgErr]   = useState(false);
  const Icon = iconMap[cert.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: index * 0.08 }}
      style={{ perspective: '1000px' }}
      className="cursor-pointer"
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        style={{ transformStyle: 'preserve-3d', position: 'relative', height: '340px', width: '100%' }}
        whileHover={!flipped ? { scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 28 } } : {}}
      >

        {/* ── FRONT ── */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-2xl overflow-hidden bg-white dark:bg-dark-card border border-border dark:border-dark-border shadow-md flex flex-col"
        >
          <div className="relative flex-1 overflow-hidden bg-gray-100 dark:bg-dark-border">
            {!imgErr ? (
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover object-top"
                onError={() => setImgErr(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg,${cert.color}20,${cert.color}08)` }}>
                {Icon && <Icon size={56} style={{ color: cert.color, opacity: 0.4 }} strokeWidth={1.2} />}
              </div>
            )}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-white text-xs font-mono font-semibold shadow-lg" style={{ background: cert.color }}>
              <RiRefreshLine size={12} />
              Click to flip
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-dark-card to-transparent" />
          </div>

          <div className="px-4 py-3 border-t border-border dark:border-dark-border shrink-0">
            <h4 className="font-heading font-bold text-primary dark:text-white text-sm leading-tight truncate">{cert.title}</h4>
            <p className="font-mono text-xs mt-0.5" style={{ color: cert.color }}>{cert.issuer} · {cert.date}</p>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border border-border dark:border-dark-border shadow-md flex flex-col items-center justify-center gap-4 px-6 text-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(145deg, ${cert.color}12, ${cert.color}04)`,
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: cert.color }} />

          <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: `${cert.color}18`, border: `1.5px solid ${cert.color}35` }}>
            {Icon && <Icon size={30} style={{ color: cert.color }} strokeWidth={1.6} />}
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary dark:text-white text-base leading-tight">{cert.title}</h4>
            <p className="font-mono text-sm mt-1" style={{ color: cert.color }}>{cert.issuer}</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <RiCalendarLine size={11} className="text-secondary dark:text-dark-secondary" />
              <span className="font-mono text-xs text-secondary dark:text-dark-secondary">{cert.date}</span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-sm text-secondary dark:text-dark-secondary leading-relaxed">
            {cert.description}
          </p>

          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${cert.title}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-white text-sm font-semibold font-body shadow-md hover:opacity-90 transition-opacity"
            style={{ background: cert.color }}
          >
            <RiExternalLinkLine size={15} />
            View Certificate
          </a>

          <p className="font-mono text-xs text-secondary dark:text-dark-secondary opacity-60">Click to flip back</p>
        </div>

      </motion.div>
    </motion.div>
  );
}

/* ── main section ─────────────────────────────────────── */
export default function Certificates() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="certificates" className="py-24 px-4 md:px-8 bg-primary/[0.02] dark:bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">

        <motion.div
          ref={ref}
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-12"
        >
          <motion.span variants={fadeInUp} className="section-tag">// 03 — Certificates</motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">Certifications</motion.h2>
          <motion.p variants={fadeInUp} className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl">
            Verified credentials from top platforms — click any card to see details.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
