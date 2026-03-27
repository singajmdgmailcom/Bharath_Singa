import { motion } from 'framer-motion';
import {
  MapPin, GraduationCap, Calendar, Code2, Brain,
  Trophy, FileCheck, Briefcase, ArrowRight, Github, Linkedin,
} from 'lucide-react';
import { personal } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../utils/animations';

/* ── stat card ─────────────────────────────────────────── */
function Stat({ icon: Icon, value, label, color }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border border-border dark:border-dark-border bg-white/60 dark:bg-dark-card/60 backdrop-blur-sm text-center"
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-1" style={{ backgroundColor: `${color}18` }}>
        <Icon size={18} style={{ color }} strokeWidth={1.8} />
      </div>
      <span className="font-heading font-bold text-xl text-primary dark:text-white leading-none">{value}</span>
      <span className="font-mono text-xs text-secondary dark:text-dark-secondary">{label}</span>
    </motion.div>
  );
}

/* ── info chip ─────────────────────────────────────────── */
function Chip({ icon: Icon, text, color }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/5 dark:bg-white/5 border border-border dark:border-dark-border">
      <Icon size={14} style={{ color }} strokeWidth={2} />
      <span className="font-mono text-xs text-primary dark:text-white">{text}</span>
    </div>
  );
}

/* ── main section ─────────────────────────────────────── */
export default function About() {
  const { ref, isInView } = useScrollReveal();

  const stats = [
    { icon: Briefcase,  value: '2+',  label: 'Projects',     color: '#00C896' },
    { icon: FileCheck,  value: '6',   label: 'Certificates', color: '#6366F1' },
    { icon: Trophy,     value: '4',   label: 'Awards',       color: '#F59E0B' },
    { icon: Code2,      value: '5+',  label: 'Languages',    color: '#EC4899' },
  ];

  const chips = [
    { icon: GraduationCap, text: 'B.Tech CSE — LPU (2023–Present)', color: '#00C896' },
    { icon: MapPin,        text: 'Phagwara, Punjab, India',          color: '#6366F1' },
    { icon: Calendar,      text: 'Expected Graduation: 2027',        color: '#F59E0B' },
    { icon: Brain,         text: 'AI / ML & Deep Learning',          color: '#EC4899' },
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Section header */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <motion.span variants={fadeInUp} className="section-tag">// 01 — About</motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">Who I Am</motion.h2>
          <motion.p variants={fadeInUp} className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl">
            A quick look at the person behind the code.
          </motion.p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ── LEFT: Photo + stats ── */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col items-center gap-8"
          >
            {/* Photo frame */}
            <div className="relative">
              {/* glowing ring */}
              <div
                className="absolute -inset-1 rounded-3xl opacity-40 blur-xl"
                style={{ background: 'linear-gradient(135deg, #00C896, #6366F1)' }}
              />
              <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-3xl overflow-hidden border-2 border-border dark:border-dark-border shadow-2xl group cursor-pointer">
                <img
                  src="/assets/profile.jpg"
                  alt="Singa Bharath Kumar Reddy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
                {/* fallback */}
                <div className="w-full h-full hidden items-center justify-center bg-gradient-to-br from-accent to-indigo-500 absolute inset-0">
                  <span className="font-heading font-bold text-white text-6xl">BK</span>
                </div>
              </div>

              {/* Floating name badge */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-dark-card border border-border dark:border-dark-border rounded-2xl px-5 py-2.5 shadow-xl whitespace-nowrap"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
              >
                <p className="font-heading font-bold text-primary dark:text-white text-sm">Singa Bharath Kumar Reddy</p>
                <p className="font-mono text-accent text-xs text-center mt-0.5">AI/ML Engineer · CSE Student</p>
              </motion.div>
            </div>

            {/* Stats row */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 w-full mt-4"
              variants={staggerContainer(0.1)}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {stats.map((s) => <Stat key={s.label} {...s} />)}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Bio + chips ── */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-7"
          >
            {/* About text */}
            <div className="space-y-4">
              <p className="font-body text-primary dark:text-white text-lg leading-relaxed">
                Hi, I'm <span className="font-semibold text-accent">Bharath</span> — a Computer Science student
                at Lovely Professional University with a passion for building intelligent systems and
                clean, impactful web experiences.
              </p>
              <p className="font-body text-secondary dark:text-dark-secondary leading-relaxed">
                {personal.about}
              </p>
              <p className="font-body text-secondary dark:text-dark-secondary leading-relaxed">
                Outside of academics, I compete in hackathons, lead cultural performances, and constantly
                explore the intersection of <span className="text-accent font-medium">AI, data, and design</span>.
                I believe great software isn't just functional — it's thoughtful.
              </p>
            </div>

            {/* Info chips */}
            <div className="flex flex-wrap gap-2">
              {chips.map((c) => <Chip key={c.text} {...c} />)}
            </div>

            {/* Divider */}
            <div className="h-px bg-border dark:bg-dark-border" />

            {/* Open-to-work badge + social CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-mono text-xs font-semibold text-accent">Open to Internships & Opportunities</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* GitHub button */}
              <motion.a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border dark:border-dark-border font-body font-medium text-sm text-primary dark:text-white hover:border-accent hover:text-accent transition-all"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Github size={16} strokeWidth={2} />
                GitHub
              </motion.a>

              {/* LinkedIn button */}
              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border dark:border-dark-border font-body font-medium text-sm text-primary dark:text-white hover:border-[#0077B5] hover:text-[#0077B5] transition-all"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Linkedin size={16} strokeWidth={2} />
                LinkedIn
              </motion.a>

              {/* Scroll to contact */}
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 font-body font-medium text-sm text-secondary dark:text-dark-secondary hover:text-accent transition-colors group"
                whileHover={{ x: 4 }}
              >
                Let's connect
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
