import { ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__name">
              Aditi Khandu Sasane<span className="navbar__logo-dot">.</span>
            </span>
            <p className="footer__role">
              Computer Engineering Student | Aspiring Software Developer
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <span className="footer__section-label">Quick Links</span>
            <ul className="footer__nav-list">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__connect">
            <span className="footer__section-label">Connect</span>
            <div className="footer__links" aria-label="Social links">
              <a
                href="https://github.com/adiii-design"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/aditi-sasane/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {CURRENT_YEAR} Aditi Khandu Sasane. All rights reserved.</p>

          <button
            type="button"
            className="footer__top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
