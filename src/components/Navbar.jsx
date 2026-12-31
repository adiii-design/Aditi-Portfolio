import { useEffect, useRef, useState } from 'react';
import { Plus, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPreference } from '../context/MotionContext';

const MENU_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const { motionEnabled, toggleMotion } = useMotionPreference();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = MENU_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter(Boolean);

    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header ref={headerRef} className={`navbar-wrap ${isScrolled ? 'navbar-wrap--scrolled' : ''}`}>
      <div className="navbar">
        <a
          href="#home"
          className="navbar__logo"
          onClick={() => handleNavClick('home')}
          aria-label="AS. — Home"
        >
          <span>AS</span>
          <span className="navbar__logo-dot" aria-hidden="true" />
        </a>

        <div className="navbar__actions">
          <button
            ref={menuBtnRef}
            type="button"
            className="navbar__menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="floating-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            {menuOpen ? <X size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Clean Floating Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="floating-navigation"
            className="navbar__drawer navbar__drawer--open"
            initial={motionEnabled ? { opacity: 0, y: -10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={motionEnabled ? { opacity: 0, y: -10 } : undefined}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container navbar__drawer-inner">
              <nav aria-label="Primary navigation" className="navbar__drawer-nav">
                <ul className="navbar__drawer-list">
                  {MENU_LINKS.map((link, index) => (
                    <li key={link.id}>
                      <a
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={`#${link.id}`}
                        className={`navbar__drawer-link ${
                          activeSection === link.id ? 'navbar__drawer-link--active' : ''
                        }`}
                        onClick={() => handleNavClick(link.id)}
                        aria-current={activeSection === link.id ? 'location' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`navbar__motion-btn ${motionEnabled ? '' : 'navbar__motion-btn--off'}`}
                  onClick={toggleMotion}
                  aria-pressed={motionEnabled}
                  aria-label={`Motion animations ${motionEnabled ? 'enabled' : 'disabled'}. Click to toggle.`}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Motion: {motionEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
