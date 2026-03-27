import { motion } from 'framer-motion';
import { RiGithubFill, RiLinkedinFill, RiMailLine, RiHeartFill, RiArrowUpLine } from 'react-icons/ri';
import { personal, navLinks } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-border dark:border-dark-border bg-white/50 dark:bg-dark-card/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <motion.button
              onClick={scrollToTop}
              className="font-heading text-2xl font-bold text-primary dark:text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-accent">&lt;</span>
              SBKR
              <span className="text-accent"> /&gt;</span>
            </motion.button>
            <p className="font-mono text-xs text-secondary dark:text-dark-secondary">
              {personal.title}
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                className="font-body text-sm text-secondary dark:text-dark-secondary hover:text-accent transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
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
                className="p-2.5 rounded-xl bg-primary/5 dark:bg-white/5 text-secondary dark:text-dark-secondary hover:text-accent hover:bg-accent/10 transition-all duration-200"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border dark:border-dark-border mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-secondary dark:text-dark-secondary text-center sm:text-left">
            © {new Date().getFullYear()} Singa Bharath Kumar Reddy. All rights reserved.
          </p>

        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollToTop}
        id="scroll-to-top"
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 p-3 rounded-full bg-accent text-white shadow-lg shadow-accent/30 z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        <RiArrowUpLine size={20} />
      </motion.button>
    </footer>
  );
}
