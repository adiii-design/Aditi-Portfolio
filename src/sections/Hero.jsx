import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  Download,
  Layers,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { Button } from '../components/Button';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';

const INTEREST_AREAS = [
  { label: 'Artificial Intelligence', icon: Sparkles },
  { label: 'Full Stack Development', icon: Layers },
  { label: 'Software Development', icon: Code2 },
  { label: 'Problem Solving', icon: Cpu },
];

const FLOATING_TECH = [
  { label: 'React', modifier: 'react' },
  { label: 'Python', modifier: 'python' },
  { label: 'JavaScript', modifier: 'js' },
];

const RESUME_PATH = '/documents/resume.pdf';
const PROFILE_IMAGE_PATH = '/images/profile.png';
const CONTACT_EMAIL_HREF = 'mailto:aditi.ksasane@gmail.com';

export function Hero() {
  const [hasProfileImage, setHasProfileImage] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [resumeNotice, setResumeNotice] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function checkAsset(url, expectedMimePrefix) {
      try {
        const response = await fetch(url, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';
        return response.ok && contentType.toLowerCase().includes(expectedMimePrefix);
      } catch {
        return false;
      }
    }

    checkAsset(PROFILE_IMAGE_PATH, 'image/').then((available) => {
      if (isMounted) setHasProfileImage(available);
    });

    checkAsset(RESUME_PATH, 'application/pdf').then((available) => {
      if (isMounted) setHasResume(available);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleExploreProjects = (event) => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      event.preventDefault();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      projectsSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleMissingResumeClick = () => {
    setResumeNotice('Resume PDF will be added soon.');
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__orb hero__orb--purple" />
        <div className="hero__orb hero__orb--blue" />
        <div className="hero__grid-pattern" />
      </div>

      <div className="container hero__container">
        <div className="hero__grid">
          {/* Left Column */}
          <div className="hero__content">
            <div className="hero__status animate-fade-in-up">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>Open to Opportunities &amp; Collaborations</span>
            </div>

            <p className="hero__greeting animate-fade-in-up animate-delay-1">
              Hello, I&apos;m
            </p>

            <h1
              id="hero-heading"
              className="hero__name animate-fade-in-up animate-delay-2"
              aria-label="Aditi Khandu Sasane"
            >
              Aditi Sasane
            </h1>

            <p className="hero__headline gradient-text animate-fade-in-up animate-delay-3">
              Building Ideas Into Digital Experiences.
            </p>

            <p className="hero__role animate-fade-in-up animate-delay-3">
              Computer Engineering Student | Aspiring Software Developer
            </p>

            <p className="hero__intro animate-fade-in-up animate-delay-4">
              I&apos;m a Computer Engineering student passionate about technology, artificial
              intelligence and full-stack development. I enjoy transforming ideas into
              practical digital solutions, exploring new technologies and continuously
              improving my technical skills.
            </p>

            <ul
              className="hero__interests animate-fade-in-up animate-delay-4"
              aria-label="Areas of interest"
            >
              {INTEREST_AREAS.map(({ label, icon: Icon }) => (
                <li key={label} className="hero__interest-badge">
                  <Icon size={14} className="hero__interest-icon" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <div className="hero__actions animate-fade-in-up animate-delay-5">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                onClick={handleExploreProjects}
              >
                Explore My Projects
                <ArrowRight size={17} aria-hidden="true" />
              </Button>

              {hasResume ? (
                <Button
                  href={RESUME_PATH}
                  download="Aditi_Sasane_Resume.pdf"
                  target="_blank"
                  variant="secondary"
                  size="lg"
                >
                  <Download size={17} aria-hidden="true" />
                  Download Resume
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="hero__resume-btn--unavailable"
                  onClick={handleMissingResumeClick}
                  aria-label="Download Resume (to be added)"
                  title="Resume PDF will be added soon"
                >
                  <Download size={17} aria-hidden="true" />
                  Download Resume (Coming Soon)
                </Button>
              )}
            </div>

            {!hasResume && (
              <p className="hero__resume-note animate-fade-in-up animate-delay-5" aria-live="polite">
                {resumeNotice}
              </p>
            )}

            <div
              className="hero__socials animate-fade-in-up animate-delay-6"
              aria-label="Social links"
            >
              <span className="hero__social-label">Connect</span>

              <a
                href="https://github.com/adiii-design"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/aditi-sasane/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href={CONTACT_EMAIL_HREF}
                className="hero__social-link"
                aria-label="Send email to aditi.ksasane@gmail.com"
                title="aditi.ksasane@gmail.com"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="hero__visual animate-fade-in-scale animate-delay-3">
            <div className="hero__visual-glow" aria-hidden="true" />

            <div className="hero__frame-outer">
              <div className="hero__frame-inner">
                {hasProfileImage ? (
                  <img
                    src={PROFILE_IMAGE_PATH}
                    alt="Aditi Khandu Sasane"
                    className="hero__profile-img"
                  />
                ) : (
                  <div
                    className="hero__abstract"
                    role="img"
                    aria-label="Abstract developer visual for Aditi Sasane"
                  >
                    <div className="hero__abstract-ring hero__abstract-ring--outer" aria-hidden="true" />
                    <div className="hero__abstract-ring hero__abstract-ring--inner" aria-hidden="true" />

                    <div className="hero__abstract-topbar" aria-hidden="true">
                      <div className="hero__abstract-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="hero__abstract-file">portfolio.config.js</span>
                    </div>

                    <div className="hero__abstract-center">
                      <div className="hero__abstract-emblem" aria-hidden="true">
                        <Terminal size={36} strokeWidth={1.75} />
                      </div>
                      <span className="hero__abstract-monogram">Aditi Sasane</span>
                      <span className="hero__abstract-caption">
                        AI &bull; Full Stack &bull; Software
                      </span>
                    </div>

                    <div className="hero__abstract-code" aria-hidden="true">
                      <div>
                        <span className="hero__code-key">const</span> developer = {'{'}
                      </div>
                      <div>
                        &nbsp;&nbsp;<span className="hero__code-prop">focus</span>:{' '}
                        <span className="hero__code-str">&apos;AI &amp; Full Stack&apos;</span>,
                      </div>
                      <div>
                        &nbsp;&nbsp;<span className="hero__code-prop">mindset</span>:{' '}
                        <span className="hero__code-str">&apos;Always Building&apos;</span>
                      </div>
                      <div>{'}'};</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {FLOATING_TECH.map(({ label, modifier }) => (
              <div
                key={label}
                className={`hero__float-badge hero__float-badge--${modifier}`}
                aria-hidden="true"
              >
                <span className={`hero__float-dot hero__float-dot--${modifier}`} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
