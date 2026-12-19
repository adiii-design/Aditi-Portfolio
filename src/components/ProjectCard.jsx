import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import Magnet from './reactbits/Magnet';
import SpotlightCard from './reactbits/SpotlightCard';
import { useMotionPreference } from '../context/MotionContext';

export function ProjectPreview({ project, className = '' }) {
  return (
    <div className={`project-preview ${className}`.trim()}>
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} application screenshot`}
          className="project-preview__img"
          loading="lazy"
        />
      ) : null}
    </div>
  );
}

export function ProjectCard({ project, index, onViewDetails }) {
  const { motionEnabled, isTouchDevice } = useMotionPreference();
  const interactiveMotion = motionEnabled && !isTouchDevice;
  const isReversed = index % 2 === 1;
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={motionEnabled ? { opacity: 0, y: 24 } : false}
      whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        className={`project-showcase ${isReversed ? 'project-showcase--reverse' : ''}`}
        spotlightColor="rgba(139, 92, 246, 0.2)"
        intensity={interactiveMotion ? 0.14 : 0}
        borderGlow={interactiveMotion ? 0.45 : 0}
      >
      {/* Preview Side */}
      <div className="project-showcase__media">
        <div className="project-showcase__window">
          <div className="project-showcase__window-bar" aria-hidden="true">
            <div className="project-showcase__dots">
              <span />
              <span />
              <span />
            </div>
            <span className="project-showcase__window-title">
              {project.title.toLowerCase().replace(/\s+/g, '-')}.app
            </span>
            <span className="project-showcase__num">{projectNumber}</span>
          </div>

          <ProjectPreview project={project} className="project-showcase__preview" />
        </div>
      </div>

      {/* Info Side */}
      <div className="project-showcase__info">
        <span className="project-showcase__category">{project.category}</span>

        <h3 className="project-showcase__title">{project.title}</h3>

        <p className="project-showcase__desc">{project.description}</p>

        <ul className="project-showcase__features" aria-label={`${project.title} key features`}>
          {project.features.map((feature) => (
            <li key={feature} className="project-showcase__feature">
              <CheckCircle2 size={15} className="project-showcase__feature-icon" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="project-showcase__tech" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech, techIdx) => (
            <motion.span
              key={tech}
              className="project-showcase__tag"
              initial={motionEnabled ? { opacity: 0, y: 8 } : false}
              whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: techIdx * 0.04 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="project-showcase__actions">
          <Magnet disabled={!interactiveMotion} magnetStrength={4} padding={40}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-showcase__btn-primary"
              aria-label={`View ${project.title} project repository (opens in a new tab)`}
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Magnet>

          <button
            type="button"
            className="project-showcase__details-btn"
            onClick={() => onViewDetails(project)}
          >
            DETAILS
          </button>
        </div>
      </div>
      </SpotlightCard>
    </motion.div>
  );
}
