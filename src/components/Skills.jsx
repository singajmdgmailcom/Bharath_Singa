import { motion } from 'framer-motion';
import {
  RiCodeSSlashLine, RiGlobalLine, RiBrainLine,
  RiDatabase2Line, RiLightbulbFlashLine, RiTeamLine
} from 'react-icons/ri';
import { skills } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp, scaleIn } from '../utils/animations';

const iconMap = {
  RiCodeSSlashLine,
  RiGlobalLine,
  RiBrainLine,
  RiDatabase2Line,
  RiLightbulbFlashLine,
  RiTeamLine,
};

function SkillCard({ skill, index }) {
  const Icon = iconMap[skill.icon];
  const { ref, isInView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 20px 40px -10px rgba(0,200,150,0.18)',
        transition: { type: 'spring', stiffness: 300, damping: 30 },
      }}
      className="card-base group cursor-default"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="p-2.5 rounded-xl"
          style={{ backgroundColor: `${skill.color}15` }}
        >
          <Icon size={22} style={{ color: skill.color }} />
        </div>
        <h3 className="font-heading font-semibold text-primary dark:text-white text-base">
          {skill.title}
        </h3>
      </div>

      {/* Skill tags */}
      <motion.div
        className="flex flex-wrap gap-2"
        variants={staggerContainer(0.06, 0.1)}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {skill.items.map((item, i) => (
          <motion.span
            key={i}
            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200"
            style={{
              backgroundColor: `${skill.color}12`,
              color: skill.color,
              border: `1px solid ${skill.color}30`,
            }}
            variants={{
              hidden: { opacity: 0, scale: 0.7, y: 10 },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: 'spring', stiffness: 300, damping: 25 },
              },
            }}
            whileHover={{ scale: 1.08, backgroundColor: `${skill.color}25` }}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="skills" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={ref}
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mb-14"
        >
          <motion.span variants={fadeInUp} className="section-tag">
            // 01 — Skills
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">
            What I Work With
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl"
          >
            A toolkit built through coursework, projects, and competitive coding — constantly evolving.
          </motion.p>
        </motion.div>

        {/* 3×2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <SkillCard key={skill.title} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
