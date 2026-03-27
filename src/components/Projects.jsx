import { motion } from 'framer-motion';
import { RiGithubFill, RiArrowRightUpLine, RiCalendarLine } from 'react-icons/ri';
import { projects, personal } from '../data/portfolioData';
import { iconMap } from '../utils/iconRegistry';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../utils/animations';

function ProjectCard({ project, index }) {
  const { ref, isInView } = useScrollReveal();
  const isEven = index % 2 === 0;
  const ProjectIcon = iconMap[project.icon];

  return (
    <motion.div
      ref={ref}
      variants={isEven ? fadeInLeft : fadeInRight}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.15 }}
      whileHover={{
        scale: 1.015,
        transition: { type: 'spring', stiffness: 300, damping: 30 },
      }}
      className="card-base group overflow-hidden relative"
    >
      {/* Top gradient bar */}
      <div className={`h-1 -mx-6 -mt-6 mb-6 bg-gradient-to-r ${project.gradient}`} />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {/* Lucide icon in a colored circle */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: isEven
                  ? 'linear-gradient(135deg,#00C89620,#06b6d420)'
                  : 'linear-gradient(135deg,#a855f720,#ec489920)',
              }}
            >
              {ProjectIcon && (
                <ProjectIcon
                  size={18}
                  style={{ color: isEven ? '#00C896' : '#a855f7' }}
                  strokeWidth={2}
                />
              )}
            </div>
            <span className="font-mono text-xs text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full flex items-center gap-1">
              <RiCalendarLine size={10} />
              {project.date}
            </span>
          </div>
          <h3 className="font-heading text-xl font-bold text-primary dark:text-white">
            {project.title}
          </h3>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub — ${project.title}`}
          className="p-2.5 rounded-xl bg-primary/5 dark:bg-white/5 text-secondary dark:text-dark-secondary hover:text-accent hover:bg-accent/10 transition-all duration-200 shrink-0"
        >
          <RiGithubFill size={20} />
        </a>
      </div>

      {/* Description */}
      <p className="font-body text-secondary dark:text-dark-secondary text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      {/* Long desc */}
      <p className="font-body text-secondary/70 dark:text-dark-secondary/70 text-xs leading-relaxed mb-5">
        {project.longDesc}
      </p>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((tech) => (
          <span key={tech} className="tag-pill">{tech}</span>
        ))}
      </div>

      {/* Category tags */}
      <div className="flex flex-wrap gap-2 pt-3 border-t border-border dark:border-dark-border">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-xs font-body text-secondary dark:text-dark-secondary bg-primary/5 dark:bg-white/5"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Hover reveal — links to GitHub */}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        onClick={(e) => e.stopPropagation()}
        aria-label="View on GitHub"
      >
        <div className="p-2 rounded-lg bg-accent text-white">
          <RiArrowRightUpLine size={16} />
        </div>
      </a>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, isInView } = useScrollReveal();

  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-primary/[0.02] dark:bg-white/[0.01]">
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
            // 02 — Projects
          </motion.span>
          <motion.h2 variants={fadeInUp} className="section-title mt-2">
            Things I've Built
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mt-3 text-secondary dark:text-dark-secondary font-body max-w-xl"
          >
            Real-world applications combining ML intelligence with clean, functional UI.
          </motion.p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More projects CTA */}
        <motion.div
          className="mt-10 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-accent-dark transition-colors group"
          >
            <RiGithubFill size={18} />
            See more on GitHub
            <RiArrowRightUpLine
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
