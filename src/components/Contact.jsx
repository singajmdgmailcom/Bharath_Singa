import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RiMailSendLine, RiGithubFill, RiLinkedinFill,
  RiCheckLine, RiLoader4Line, RiArrowRightUpLine
} from 'react-icons/ri';
import { MapPin } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, scaleIn } from '../utils/animations';

const contactCards = [
  {
    id: 'email',
    icon: RiMailSendLine,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    color: '#00C896',
    desc: 'Best for project inquiries',
  },
  {
    id: 'github',
    icon: RiGithubFill,
    label: 'GitHub',
    value: 'bharath-singa',
    href: personal.github,
    color: '#6366F1',
    desc: 'Browse my repositories',
  },
  {
    id: 'linkedin',
    icon: RiLinkedinFill,
    label: 'LinkedIn',
    value: 'Connect with me',
    href: personal.linkedin,
    color: '#0A66C2',
    desc: 'Professional networking',
  },
  {
    id: 'location',
    icon: MapPin,
    label: 'Location',
    value: 'Nandyal, Andhra Pradesh',
    href: 'https://maps.google.com/?q=Nandyal,Andhra+Pradesh,India',
    color: '#00C896',
    desc: 'India 🇮🇳',
  },
];

function ContactCard({ card, index }) {
  const { ref, isInView } = useScrollReveal();
  const Icon = card.icon;

  return (
    <motion.a
      ref={ref}
      href={card.href}
      target={card.id !== 'email' ? '_blank' : undefined}
      rel="noopener noreferrer"
      id={`contact-${card.id}`}
      variants={scaleIn}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.03,
        boxShadow: `0 20px 40px -10px ${card.color}30`,
        transition: { type: 'spring', stiffness: 300, damping: 30 },
      }}
      whileTap={{ scale: 0.98 }}
      className="card-base group cursor-pointer block"
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${card.color}15` }}
        >
          <Icon size={22} style={{ color: card.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-mono text-xs text-secondary dark:text-dark-secondary mb-0.5">{card.label}</p>
          <p className="font-heading font-semibold text-primary dark:text-white text-sm truncate">
            {card.value}
          </p>
          <p className="font-body text-xs text-secondary dark:text-dark-secondary mt-0.5">{card.desc}</p>
        </div>

        <RiArrowRightUpLine
          size={18}
          className="text-secondary dark:text-dark-secondary group-hover:text-accent transition-colors shrink-0"
        />
      </div>
    </motion.a>
  );
}

// ── Web3Forms access key ────────────────────────────────────
// Get your FREE key in 30 seconds:
// 1. Go to https://web3forms.com
// 2. Enter:  singajmd@gmail.com → click "Create Access Key"
// 3. Check your inbox → copy the key → paste it below
const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY_HERE';
// ───────────────────────────────────────────────────────────

export default function Contact() {
  const { ref, isInView } = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key:  WEB3FORMS_KEY,
          subject:     `Portfolio message from ${formData.name}`,
          from_name:   formData.name,
          replyto:     formData.email,
          name:        formData.name,
          email:       formData.email,
          message:     formData.message,
          botcheck:    '',           // honeypot
        }),
      });

      const json = await res.json();

      if (json.success) {
        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error('Web3Forms error:', json);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      console.error('Network error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-14 text-center"
        >
          <motion.span variants={fadeInUp} className="section-tag">
            // 05 — Contact
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">
            Let's Connect
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-lg mx-auto"
          >
            Open to internships, projects, and collaborations. Drop a message and let's build something great.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Contact cards */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <h3 className="font-heading font-bold text-xl text-primary dark:text-white mb-4">
              Reach Out
            </h3>
            {contactCards.map((card, i) => (
              <ContactCard key={card.id} card={card} index={i} />
            ))}

            {/* Availability badge */}
            <motion.div
              className="flex items-center gap-3 p-4 rounded-2xl bg-accent/5 border border-accent/20 mt-2"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-40" />
              </div>
              <p className="font-body text-sm text-primary dark:text-white">
                <span className="font-semibold text-accent">Available</span> for internships & freelance projects
              </p>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="font-heading font-bold text-xl text-primary dark:text-white mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="font-mono text-xs text-secondary dark:text-dark-secondary mb-1.5 block">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border border-border dark:border-dark-border text-primary dark:text-white placeholder:text-secondary/50 dark:placeholder:text-dark-secondary/50 font-body text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="font-mono text-xs text-secondary dark:text-dark-secondary mb-1.5 block">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border border-border dark:border-dark-border text-primary dark:text-white placeholder:text-secondary/50 dark:placeholder:text-dark-secondary/50 font-body text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="font-mono text-xs text-secondary dark:text-dark-secondary mb-1.5 block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hey Bharath, I'd like to talk about..."
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-card border border-border dark:border-dark-border text-primary dark:text-white placeholder:text-secondary/50 dark:placeholder:text-dark-secondary/50 font-body text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-200 resize-none"
                />
              </div>

              <motion.button
                id="contact-submit"
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className={`btn-primary flex items-center justify-center gap-2 w-full ${
                  status === 'sent'  ? 'bg-green-500'  : ''
                } ${status === 'error' ? 'bg-red-500' : ''}`}
                whileHover={status === 'idle' ? { scale: 1.02 } : {}}
                whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              >
                {status === 'idle' && (
                  <>
                    <RiMailSendLine size={18} />
                    Send Message
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <RiLoader4Line size={18} />
                    </motion.div>
                    Sending...
                  </>
                )}
                {status === 'sent' && (
                  <>
                    <RiCheckLine size={18} />
                    Message Sent! ✓
                  </>
                )}
                {status === 'error' && (
                  <>
                    <RiMailSendLine size={18} />
                    Failed — Try Again
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
