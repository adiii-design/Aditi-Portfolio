import { useEffect, useState } from 'react';
import { ArrowUpRight, Eye, ImageOff } from 'lucide-react';
import { Button } from './Button';
import { GitHubIcon } from './SocialIcons';

function useImageAvailability(imagePath) {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkImage() {
      if (!imagePath) {
        if (isMounted) setIsAvailable(false);
        return;
      }

      try {
        const response = await fetch(imagePath, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';
        if (isMounted) {
          setIsAvailable(response.ok && contentType.toLowerCase().startsWith('image/'));
        }
      } catch {
        if (isMounted) setIsAvailable(false);
      }
    }

    checkImage();
    return () => {
      isMounted = false;
    };
  }, [imagePath]);

  return isAvailable;
}

export function ProjectPreview({ project, className = '' }) {
  const hasImage = useImageAvailability(project.image);

  return (
    <div className={`project-preview ${className}`.trim()}>
      {hasImage ? (
        <img
          src={project.image}
          alt={`${project.title} application screenshot`}
          className="project-preview__img"
          loading="lazy"
        />
      ) : (
        <div
          className="project-preview__placeholder"
          role="img"
          aria-label={`Screenshot placeholder for ${project.title}`}
        >
          <div className="project-preview__placeholder-grid" aria-hidden="true" />
          <div className="project-preview__placeholder-content">
            <span className="project-preview__placeholder-icon" aria-hidden="true">
              <ImageOff size={22} />
            </span>
            <span className="project-preview__placeholder-title">{project.title}</span>
            <span className="project-preview__placeholder-note">
              Screenshot preview to be added
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project, index, onViewDetails }) {
  const previewFeatures = project.features.slice(0, project.featured ? 3 : 2);
  const visibleTech = project.technologies.slice(0, project.featured ? 7 : 5);
  const remainingTechCount = project.technologies.length - visibleTech.length;

  return (
    <article
      className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
      style={{ '--project-delay': `${index * 90}ms` }}
    >
      <div className="project-card__media">
        <ProjectPreview project={project} />
        {project.featured && (
          <span className="project-card__featured-badge">Featured Project</span>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>
        </div>

        <div className="project-card__purpose">
          <span className="project-card__label">Purpose</span>
          <p className="project-card__purpose-text">{project.purpose}</p>
        </div>

        <div className="project-card__features">
          <span className="project-card__label">Key Highlights</span>
          <ul className="project-card__feature-list">
            {previewFeatures.map((feature) => (
              <li key={feature} className="project-card__feature-item">
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-card__tech" aria-label={`${project.title} technologies`}>
          {visibleTech.map((tech) => (
            <span key={tech} className="project-tech-badge">
              {tech}
            </span>
          ))}
          {remainingTechCount > 0 && (
            <span className="project-tech-badge project-tech-badge--more">
              +{remainingTechCount} more
            </span>
          )}
        </div>

        <div className="project-card__actions">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => onViewDetails(project)}
          >
            <Eye size={15} aria-hidden="true" />
            View Details
          </Button>

          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              variant="secondary"
              size="sm"
              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
            >
              <GitHubIcon size={15} />
              GitHub
            </Button>
          ) : (
            <span
              className="project-card__unconfigured"
              title="GitHub repository link is not yet configured"
            >
              <GitHubIcon size={14} />
              Repo Unconfigured
            </span>
          )}

          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              variant="ghost"
              size="sm"
              aria-label={`Open ${project.title} live demo (opens in a new tab)`}
            >
              Live Demo
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
