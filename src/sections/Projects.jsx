import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { GitHubIcon } from '../components/SocialIcons';
import { useMotionPreference } from '../context/MotionContext';
import { projectsData } from '../data/projects';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="work"
      className="projects"
      aria-labelledby="projects-heading"
    >
      <div className="projects__ambient" aria-hidden="true" />

      <div className="projects__inner">
        <motion.header
          className="projects__header"
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="projects__eyebrow">04 / WHAT I&apos;VE BUILT</span>

          <h2 id="projects-heading" className="projects__heading">
            FEATURED <span className="projects__heading-grad">PROJECTS</span>
          </h2>

          <p className="projects__subtitle">
            A selection of projects where I turn ideas into practical digital solutions.
          </p>

          <div className="projects__divider" aria-hidden="true" />
        </motion.header>

        <div className="projects__showcase-list">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        <motion.div
          className="projects__closing"
          initial={motionEnabled ? { opacity: 0, y: 16 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="projects__closing-text">MORE PROJECTS COMING SOON.</p>
          <a
            href="https://github.com/adiii-design"
            target="_blank"
            rel="noopener noreferrer"
            className="projects__closing-btn"
            aria-label="Visit Aditi Sasane's GitHub profile (opens in a new tab)"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
