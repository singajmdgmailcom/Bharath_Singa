import { motion } from 'framer-motion';
import { RiDownloadLine, RiArrowRightLine, RiMailSendLine } from 'react-icons/ri';
import { Bot, Zap } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { staggerContainer, letterVariant, fadeInLeft, fadeInRight, fadeInUp } from '../utils/animations';
import HeroCanvas from './HeroCanvas';

const firstName = "Singa Bharath";
const lastName = "Kumar Reddy";

function AnimatedLetters({ text, className }) {
  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={staggerContainer(0.04, 0)}
      initial="hidden"
      animate="visible"
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          variants={letterVariant}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const flagTextStyle = {
    background: 'linear-gradient(to bottom, #FF9933 0%, #FF9933 33%, #FFFFFF 33%, #FFFFFF 67%, #138808 67%, #138808 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent',
    display: 'inline-block',
    lineHeight: 1.15,
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-4 md:px-8 overflow-hidden"
    >
      {/* Particle network canvas background */}
      <HeroCanvas />
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Avatar */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate="visible"
            className="flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #00C896, #6366F1, #00C896)',
                  padding: '3px',
                  borderRadius: '50%',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />

              {/* Avatar container */}
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-bg dark:border-dark-bg shadow-2xl group cursor-pointer">
                <img
                  src="/assets/profile.jpg"
                  alt="Singa Bharath Kumar Reddy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to initials if image not found
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback initials shown only if image fails */}
                <div className="w-full h-full bg-gradient-to-br from-accent via-cyan-400 to-indigo-500 items-center justify-center hidden absolute inset-0">
                  <span className="font-heading font-bold text-white text-5xl md:text-7xl select-none">BK</span>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-2 -right-2 bg-white dark:bg-dark-card border border-border dark:border-dark-border rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Bot size={18} className="text-accent" strokeWidth={1.8} />
                <span className="font-mono text-xs text-primary dark:text-white font-medium">AI/ML</span>
              </motion.div>

              <motion.div
                className="absolute -top-2 -left-4 bg-white dark:bg-dark-card border border-border dark:border-dark-border rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Zap size={18} className="text-yellow-400" strokeWidth={1.8} />
                <span className="font-mono text-xs text-primary dark:text-white font-medium">React Dev</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            className="flex flex-col gap-5 order-1 lg:order-2"
            variants={staggerContainer(0.15, 0.3)}
            initial="hidden"
            animate="visible"
          >
            {/* Greeting tag */}
            <motion.div variants={fadeInRight} className="flex items-center gap-3">
              <div className="h-px w-10 bg-accent" />
              <span className="font-mono text-accent text-sm font-semibold tracking-widest">
                // Hello, I'm
              </span>
            </motion.div>

            {/* Animated name */}
            <div className="font-heading font-bold leading-tight">
              {/* Line 1: Singa + Bharath (flag-filled) */}
              <div className="flex flex-wrap items-baseline gap-x-3">
                <motion.div
                  className="text-4xl md:text-5xl lg:text-6xl text-primary dark:text-white"
                  variants={staggerContainer(0.04, 0.5)}
                  initial="hidden"
                  animate="visible"
                >
                  <AnimatedLetters
                    text="Singa"
                    className="text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl"
                  />
                </motion.div>

                {/* Bharath — Indian flag gradient text + Ashoka Chakra centred on top */}
                <motion.span
                  className="relative inline-block text-4xl md:text-5xl lg:text-6xl font-bold"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.5 }}
                >
                  {/* 🇮🇳 flag emoji floating above */}
                  <motion.span
                    className="absolute -top-6 right-0 text-2xl"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 18 }}
                    title="Proud Indian 🇮🇳"
                  >
                    🇮🇳
                  </motion.span>

                  {/* Bha */}
                  <span style={flagTextStyle}>Bha</span>

                  {/* Ashoka Chakra — inline, same height as the letters */}
                  <motion.svg
                    width="0.78em"
                    height="0.78em"
                    viewBox="0 0 100 100"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ display: 'inline', verticalAlign: 'middle', marginBottom: '0.08em', opacity: 0.88 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  >
                    <circle cx="50" cy="50" r="44" fill="none" stroke="#000080" strokeWidth="5.5" />
                    <circle cx="50" cy="50" r="8"  fill="#000080" />
                    {Array.from({ length: 24 }).map((_, i) => {
                      const rad = ((i * 360) / 24) * (Math.PI / 180);
                      return (
                        <line
                          key={i}
                          x1="50" y1="50"
                          x2={(50 + 36 * Math.sin(rad)).toFixed(2)}
                          y2={(50 - 36 * Math.cos(rad)).toFixed(2)}
                          stroke="#000080"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      );
                    })}
                  </motion.svg>

                  {/* rath */}
                  <span style={flagTextStyle}>rath</span>
                </motion.span>
              </div>

              {/* Line 2: Kumar Reddy */}
              <motion.div
                className="mt-1"
                variants={staggerContainer(0.04, 0.9)}
                initial="hidden"
                animate="visible"
              >
                <AnimatedLetters
                  text="Kumar Reddy"
                  className="text-accent text-4xl md:text-5xl lg:text-6xl"
                />
              </motion.div>
            </div>

            {/* Subtitle */}
            <motion.p
              variants={fadeInRight}
              className="font-body text-secondary dark:text-dark-secondary text-lg max-w-md leading-relaxed"
            >
              {personal.title}
            </motion.p>

            {/* Code snippet */}
            <motion.div
              variants={fadeInRight}
              className="inline-flex items-center gap-2 bg-primary/5 dark:bg-white/5 border border-border dark:border-dark-border rounded-xl px-4 py-3 max-w-fit"
            >
              <span className="text-accent font-mono text-xs">❯</span>
              <code className="font-mono text-xs md:text-sm text-primary dark:text-white/90">
                const passion ={' '}
                <span className="text-accent">"building things"</span>;
              </code>
              <motion.span
                className="inline-block w-2 h-4 bg-accent ml-1 rounded-sm"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeInRight}
              className="font-body text-secondary dark:text-dark-secondary text-sm italic"
            >
              "{personal.tagline}"
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.button
                onClick={scrollToContact}
                id="hero-contact-btn"
                className="btn-primary flex items-center gap-2 group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <RiMailSendLine size={18} />
                Get in Touch
                <motion.span
                  className="group-hover:translate-x-1 transition-transform duration-200"
                >
                  <RiArrowRightLine size={16} />
                </motion.span>
              </motion.button>

              <motion.button
                onClick={scrollToProjects}
                id="hero-projects-btn"
                className="btn-outline flex items-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
              </motion.button>

              <motion.a
                href="/assets/resume.pdf"
                download
                id="hero-cv-btn"
                className="btn-outline flex items-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <RiDownloadLine size={18} />
                Download CV
              </motion.a>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="flex items-center gap-3 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            >
              <motion.div
                className="w-6 h-10 border-2 border-secondary/30 dark:border-dark-secondary/30 rounded-full flex justify-center items-start pt-1.5"
              >
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
              <span className="text-xs font-mono text-secondary/60 dark:text-dark-secondary/60">scroll to explore</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
