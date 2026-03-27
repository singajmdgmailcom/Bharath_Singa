import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import HeroCanvas from './components/HeroCanvas';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <div className={`relative min-h-screen bg-bg dark:bg-dark-bg transition-colors duration-500`}>
        {/* Page load overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="overlay"
              className="fixed inset-0 z-[9999] bg-accent flex flex-col items-center justify-center gap-4 overflow-hidden"
              initial={{ scaleX: 1, transformOrigin: 'left' }}
              exit={{
                scaleX: 0,
                transformOrigin: 'right',
                transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] },
              }}
            >
              {/* Particle network behind the BK text */}
              <HeroCanvas color="rgba(255,255,255,0.9)" color2="rgba(255,255,255,0.6)" opacity={0.45} />

              {/* BK heading */}
              <motion.span
                className="relative z-10 font-heading text-white text-6xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                &lt;SBKR /&gt;
              </motion.span>

              {/* Tagline */}
              <motion.p
                className="relative z-10 font-body text-white/80 text-lg tracking-wide"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                Always keep smiling&nbsp;😊
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Noise overlay */}
        <div className="noise" />

        {/* Custom cursor */}
        <CustomCursor />

        {/* Animated background shapes */}
        <AnimatedBackground />

        {/* Navbar */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Main content */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Achievements />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
