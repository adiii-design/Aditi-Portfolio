import { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { Button } from './Button';
import { ProjectPreview } from './ProjectCard';
import { GitHubIcon } from './SocialIcons';

export function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal__header">
          <div>
            {project.featured && (
              <span className="project-modal__badge">Featured Project</span>
            )}
            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="project-modal__content">
          <div className="project-modal__media">
            <ProjectPreview project={project} className="project-preview--modal" />
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__label">Overview</h4>
            <p className="project-modal__text">{project.description}</p>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__label">Problem Statement &amp; Purpose</h4>
            <p className="project-modal__text">{project.purpose}</p>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__label">Key Features</h4>
            <ul className="project-modal__features">
              {project.features.map((feature) => (
                <li key={feature} className="project-modal__feature-item">
                  <CheckCircle2
                    size={16}
                    className="project-modal__feature-icon"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__label">Technology Stack</h4>
            <div className="project-modal__tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-modal__footer">
          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              variant="primary"
              size="md"
              aria-label={`Open ${project.title} GitHub repository (opens in a new tab)`}
            >
              <GitHubIcon size={16} />
              View on GitHub
            </Button>
          ) : (
            <span className="project-card__unconfigured">
              <GitHubIcon size={15} />
              GitHub Repository Not Yet Configured
            </span>
          )}

          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              variant="secondary"
              size="md"
              aria-label={`Open ${project.title} live demo (opens in a new tab)`}
            >
              Live Demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          )}

          <Button type="button" variant="ghost" size="md" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
