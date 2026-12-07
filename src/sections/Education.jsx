import { useEffect, useRef, useState } from 'react';
import { Award, BookOpen, ExternalLink, FileBadge, GraduationCap } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { certificationsData, educationData } from '../data/education';

const EDUCATION_ICONS = {
  graduation: GraduationCap,
  book: BookOpen,
  award: Award,
};

function CertificationCard({ cert }) {
  const [hasFile, setHasFile] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function checkCertificateFile() {
      try {
        const response = await fetch(cert.filePath, { method: 'HEAD' });
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const isValidAsset =
          response.ok && (contentType.includes('pdf') || contentType.startsWith('image/'));
        if (isMounted) setHasFile(isValidAsset);
      } catch {
        if (isMounted) setHasFile(false);
      }
    }

    checkCertificateFile();
    return () => {
      isMounted = false;
    };
  }, [cert.filePath]);

  const handleMissingClick = () => {
    setNotice(cert.placeholderNote);
  };

  return (
    <article className="cert-card">
      <div className="cert-card__top">
        <div className="cert-card__icon" aria-hidden="true">
          <FileBadge size={22} />
        </div>
        <div>
          <h4 className="cert-card__title">{cert.title}</h4>
          <p className="cert-card__status">
            {hasFile
              ? 'Certificate document ready to view.'
              : 'Placeholder — certificate file will be linked once added.'}
          </p>
        </div>
      </div>

      <div className="cert-card__actions">
        {hasFile ? (
          <Button
            href={cert.filePath}
            target="_blank"
            variant="primary"
            size="sm"
            aria-label={`View ${cert.title} (opens in a new tab)`}
          >
            View Certificate
            <ExternalLink size={15} aria-hidden="true" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleMissingClick}
            aria-label={`View ${cert.title} (certificate file not yet added)`}
          >
            View Certificate
            <ExternalLink size={15} aria-hidden="true" />
          </Button>
        )}

        {!hasFile && notice && (
          <p className="cert-card__notice" aria-live="polite">
            {notice}
          </p>
        )}
      </div>
    </article>
  );
}

export function Education() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return undefined;
    const element = sectionRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className={`section education ${isVisible ? 'education--visible' : ''}`}
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="education__reveal">
          <SectionHeading
            id="education-heading"
            eyebrow="Academic Background"
            title="Education"
            subtitle="My academic journey and foundational qualifications in Computer Engineering."
          />
        </div>

        <ol className="education__timeline" aria-label="Education timeline">
          {educationData.map((item, index) => {
            const Icon = EDUCATION_ICONS[item.iconKey] || GraduationCap;

            return (
              <li
                key={item.id}
                className={`education__item ${item.current ? 'education__item--current' : ''}`}
                style={{ '--edu-delay': `${index * 90}ms` }}
              >
                <div className="education__marker" aria-hidden="true">
                  <Icon size={16} />
                </div>

                <article className="education__card">
                  <div className="education__card-top">
                    <span className="education__level">{item.level}</span>

                    <div className="education__badges">
                      {item.meta && (
                        <span className="education__badge">{item.meta}</span>
                      )}
                      {item.status && (
                        <span className="education__badge education__badge--status">
                          {item.status}
                        </span>
                      )}
                      {item.highlight && (
                        <span className="education__badge education__badge--score">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="education__title">{item.title}</h3>
                  <p className="education__institution">{item.institution}</p>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="certifications education__reveal" aria-labelledby="certifications-heading">
          <div className="certifications__header">
            <span className="certifications__eyebrow">Credentials</span>
            <h3 id="certifications-heading" className="certifications__heading">
              Certifications
            </h3>
            <p className="certifications__subtitle">
              Verified program completions and simulation credentials.
            </p>
          </div>

          <div className="certifications__grid">
            {certificationsData.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
