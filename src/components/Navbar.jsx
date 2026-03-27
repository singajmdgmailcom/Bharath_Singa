import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { RiGithubFill, RiLinkedinFill, RiMailLine, RiMenuLine, RiCloseLine, RiMoonLine, RiSunLine } from 'react-icons/ri';
import { navLinks, personal } from '../data/portfolioData';

export default function Navbar({ darkMode, setDarkMode }) {
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const lastScrollY = useRef(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setAtTop(latest < 20);
    if (latest < lastScrollY.current || latest < 80) {
      setVisible(true);
    } else {
      setVisible(false);
    }
    lastScrollY.current = latest;
  });

  // Active section tracking
  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          atTop ? 'py-5' : 'py-3'
        }`}
      >
        <div className={`mx-auto max-w-6xl px-4 md:px-8 rounded-2xl ${
          atTop ? '' : 'glass shadow-lg shadow-black/5'
        }`}>
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-heading text-xl font-bold text-primary dark:text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-accent">&lt;</span>
              SBKR
              <span className="text-accent"> /&gt;</span>
            </motion.button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`nav-link text-sm ${activeSection === link.href.slice(1) ? 'text-accent' : ''}`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Desktop icons */}
            <div className="hidden md:flex items-center gap-3">
              {[
                { icon: RiGithubFill, href: personal.github, label: 'GitHub' },
                { icon: RiLinkedinFill, href: personal.linkedin, label: 'LinkedIn' },
                { icon: RiMailLine, href: `mailto:${personal.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg text-secondary dark:text-dark-secondary hover:text-accent dark:hover:text-accent hover:bg-accent/10 transition-all duration-200"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}

              {/* Dark mode toggle */}
              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-secondary dark:text-dark-secondary hover:text-accent dark:hover:text-accent hover:bg-accent/10 transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle dark mode"
              >
                {darkMode ? <RiSunLine size={18} /> : <RiMoonLine size={18} />}
              </motion.button>
            </div>

            {/* Mobile menu */}
            <div className="flex md:hidden items-center gap-2">
              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-secondary dark:text-dark-secondary"
                whileTap={{ scale: 0.9 }}
              >
                {darkMode ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
              </motion.button>
              <motion.button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-lg text-secondary dark:text-dark-secondary hover:text-accent"
                whileTap={{ scale: 0.9 }}
                aria-label="Menu"
              >
                {menuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-20 left-4 right-4 z-40 glass rounded-2xl shadow-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`text-left font-body font-medium text-lg py-2 border-b border-border dark:border-dark-border last:border-0 transition-colors ${
                    activeSection === link.href.slice(1)
                      ? 'text-accent'
                      : 'text-primary dark:text-white'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <span className="text-accent font-mono text-sm mr-2">
                    0{i + 1}.
                  </span>
                  {link.label}
                </motion.button>
              ))}
              <div className="flex gap-4 pt-2">
                {[
                  { icon: RiGithubFill, href: personal.github },
                  { icon: RiLinkedinFill, href: personal.linkedin },
                  { icon: RiMailLine, href: `mailto:${personal.email}` },
                ].map(({ icon: Icon, href }, i) => (
                  <motion.a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-accent/10 text-accent"
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
