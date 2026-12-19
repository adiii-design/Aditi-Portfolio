import { ArrowUp } from 'lucide-react';
import { useMotionPreference } from '../context/MotionContext';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { motionEnabled } = useMotionPreference();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: motionEnabled ? 'smooth' : 'auto',
    });
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          &copy; {CURRENT_YEAR} <span className="footer__name">Aditi Khandu Sasane</span>
        </p>

        <div className="footer__actions">
          <div className="footer__socials" aria-label="Social links">
            <a
              href="https://github.com/adiii-design"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="GitHub profile (opens in a new tab)"
              title="GitHub"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/aditi-sasane/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="LinkedIn profile (opens in a new tab)"
              title="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="footer__top-btn"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} className="footer__top-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
