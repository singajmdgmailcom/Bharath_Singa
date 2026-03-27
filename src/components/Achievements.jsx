import { motion } from 'framer-motion';
import { RiCalendarLine } from 'react-icons/ri';
import { achievements } from '../data/portfolioData';
import { iconMap } from '../utils/iconRegistry';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp } from '../utils/animations';

/* ──────────────────────────────────────────────────────────
   ACHIEVEMENT CARD (unchanged)
────────────────────────────────────────────────────────── */
function AchievementCard({ achievement, index }) {
  const { ref, isInView } = useScrollReveal();
  const Icon = iconMap[achievement.icon];

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, rotateY: 90, scale: 0.9 },
        visible: {
          opacity: 1, rotateY: 0, scale: 1,
          transition: { type: 'spring', stiffness: 120, damping: 20, delay: index * 0.1 },
        },
      }}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 20px 40px -10px ${achievement.color}30`,
        transition: { type: 'spring', stiffness: 300, damping: 30 },
      }}
      style={{ perspective: 1000 }}
      className="card-base cursor-default"
    >
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${achievement.color}18` }}>
          {Icon && <Icon size={26} style={{ color: achievement.color }} strokeWidth={1.8} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${achievement.color}15`, color: achievement.color }}>
              {achievement.type}
            </span>
            <span className="flex items-center gap-1 text-xs font-mono text-secondary dark:text-dark-secondary">
              <RiCalendarLine size={10} />{achievement.date}
            </span>
          </div>
          <h3 className="font-heading font-bold text-primary dark:text-white text-base leading-tight">{achievement.title}</h3>
          <p className="text-xs text-accent font-mono mt-0.5">{achievement.event}</p>
          <p className="text-sm text-secondary dark:text-dark-secondary font-body mt-2 leading-relaxed">{achievement.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────────────
   CERTIFICATE FLIP CARD
   Front : certificate image (large) + "Click to flip" badge
   Back  : lucide icon, full title, issuer, date, link
────────────────────────────────────────────────────────── */
function CertCard({ cert, index }) {
  const { ref, isInView } = useScrollReveal();
  const [flipped, setFlipped] = useState(false);
  const [imgErr,  setImgErr]  = useState(false);
  const Icon = iconMap[cert.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: index * 0.08 }}
      /* perspective lives on the outer wrapper */
      style={{ perspective: '1000px' }}
      className="cursor-pointer"
      onClick={() => setFlipped((f) => !f)}
    >
      {/* Flip container — rotates on click */}
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          height: '340px',
          width: '100%',
        }}
        whileHover={!flipped ? { scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 28 } } : {}}
      >

        {/* ── FRONT ─────────────────────────────────────---- */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-2xl overflow-hidden bg-white dark:bg-dark-card border border-border dark:border-dark-border shadow-md flex flex-col"
        >
          {/* Certificate image — takes most of the card height */}
          <div className="relative flex-1 overflow-hidden bg-gray-100 dark:bg-dark-border">
            {!imgErr ? (
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover object-top"
                onError={() => setImgErr(true)}
              />
            ) : (
              /* Fallback gradient when image is missing */
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${cert.color}20, ${cert.color}08)` }}
              >
                {Icon && <Icon size={56} style={{ color: cert.color, opacity: 0.4 }} strokeWidth={1.2} />}
              </div>
            )}

            {/* "Click to flip" badge — top-right */}
            <div
              className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-white text-xs font-mono font-semibold shadow-lg"
              style={{ background: cert.color }}
            >
              <RiRefreshLine size={12} />
              Click to flip
            </div>

            {/* Bottom gradient fade into the footer */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white dark:from-dark-card to-transparent" />
          </div>

          {/* Footer: title + issuer */}
          <div className="px-4 py-3 border-t border-border dark:border-dark-border shrink-0">
            <h4 className="font-heading font-bold text-primary dark:text-white text-sm leading-tight truncate">
              {cert.title}
            </h4>
            <p className="font-mono text-xs mt-0.5" style={{ color: cert.color }}>
              {cert.issuer} · {cert.date}
            </p>
          </div>
        </div>

        {/* ── BACK ──────────────────────────────────────---- */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border border-border dark:border-dark-border shadow-md flex flex-col items-center justify-center gap-4 px-6 text-center"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(145deg, ${cert.color}12, ${cert.color}04)`,
          }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: cert.color }} />

          {/* Lucide icon */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
            style={{ backgroundColor: `${cert.color}18`, border: `1.5px solid ${cert.color}35` }}
          >
            {Icon && <Icon size={30} style={{ color: cert.color }} strokeWidth={1.6} />}
          </div>

          {/* Title */}
          <div>
            <h4 className="font-heading font-bold text-primary dark:text-white text-base leading-tight">
              {cert.title}
            </h4>
            <p className="font-mono text-sm mt-1" style={{ color: cert.color }}>
              {cert.issuer}
            </p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <RiCalendarLine size={11} className="text-secondary dark:text-dark-secondary" />
              <span className="font-mono text-xs text-secondary dark:text-dark-secondary">{cert.date}</span>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-sm text-secondary dark:text-dark-secondary leading-relaxed">
            {cert.description}
          </p>

          {/* View certificate button */}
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

          {/* Flip back hint */}
          <p className="font-mono text-xs text-secondary dark:text-dark-secondary opacity-60">
            Click to flip back
          </p>
        </div>


      </motion.div>
    </motion.div>
  );
}


/* ──────────────────────────────────────────────────────────
   MAIN SECTION
────────────────────────────────────────────────────────── */
export default function Achievements() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="achievements" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        <motion.div ref={ref} variants={staggerContainer(0.15)} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="mb-10">
          <motion.span variants={fadeInUp} className="section-tag">// 04 — Achievements</motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">Awards & Recognition</motion.h2>
          <motion.p variants={fadeInUp} className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl">
            Competitions won and milestones reached — proof that showing up matters.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((item, i) => (
            <AchievementCard key={item.id} achievement={item} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}


