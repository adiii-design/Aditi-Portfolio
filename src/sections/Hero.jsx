import { ArrowRight, Mail, Play } from 'lucide-react';
import { motion } from 'motion/react';
import LetterGlitch from '../components/LetterGlitch/LetterGlitch';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import TrueFocus from '../components/TrueFocus/TrueFocus';
import { useMotionPreference } from '../context/MotionContext';

const GLITCH_COLORS = ['#8B5CF6', '#A855F7', '#06B6D4'];

export function Hero() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section id="home" className="hero" aria-label="Introduction">
      {/* Full-screen React Bits LetterGlitch Background */}
      <LetterGlitch
        glitchColors={GLITCH_COLORS}
        glitchSpeed={55}
        centerVignette
        outerVignette
        smooth
        reducedMotion={!motionEnabled}
      />

      <div className="hero__inner">
        <div className="hero__split">
          {/* LEFT COLUMN — Personal Introduction (~52%) */}
          <motion.div
            className="hero__content"
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero__badge">
              <span className="hero__badge-star" aria-hidden="true">
                &#10022;
              </span>
              <span>Hello, I&apos;m</span>
            </span>

            <h1 className="hero__name-heading" aria-label="Aditi Khandu Sasane">
              <TrueFocus
                sentence="ADITI KHANDU|SASANE"
                lineSeparator="|"
                separator=" "
                focusStyle="brackets"
                manualMode={false}
                easing="smooth"
                order="sequential"
                blurAmount={5}
                focusScale={1}
                borderColor="#8B5CF6"
                glowColor="rgba(139, 92, 246, 0.45)"
                cornerSize={20}
                borderWidth={3}
                animationDuration={0.5}
                pauseBetweenAnimations={1}
                wordVariants={['solid', 'solid', 'purple']}
                reducedMotion={!motionEnabled}
                className="hero__true-focus"
              />
            </h1>

            <div className="hero__role-row">
              <p className="hero__role">Computer Engineering Student</p>
              <span className="hero__role-line" aria-hidden="true" />
            </div>

            <p className="hero__intro">
              Aspiring Software Developer{' '}
              <span className="hero__intro-dot" aria-hidden="true">
                &bull;
              </span>{' '}
              Building practical technology projects
            </p>

            <div className="hero__actions">
              <a href="#work" className="hero__cta-primary">
                <span>Explore My Work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a href="#about" className="hero__cta-secondary">
                <span className="hero__play-circle" aria-hidden="true">
                  <Play size={10} fill="currentColor" />
                </span>
                <span>Watch Intro</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — Extracted Reference Laptop Artwork (~48%) */}
          <motion.div
            className="hero__visual"
            initial={motionEnabled ? { opacity: 0, scale: 0.94 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`hero__laptop-asset-wrap ${motionEnabled ? 'hero__laptop--float' : ''}`}>
              <img
                src="/images/hero-laptop.png"
                alt="3D developer laptop surrounded by purple and cyan orbital rings and floating React, Python, code, and terminal icons"
                className="hero__laptop-asset"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom Elements: Socials Bottom-Left + Scroll Bottom-Center */}
        <div className="hero__bottom">
          <div className="hero__socials" aria-label="Social links">
            <a
              href="https://github.com/adiii-design"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-circle"
              aria-label="GitHub profile (opens in a new tab)"
              title="GitHub"
            >
              <GitHubIcon size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/aditi-sasane/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-circle"
              aria-label="LinkedIn profile (opens in a new tab)"
              title="LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href="mailto:aditi.ksasane@gmail.com"
              className="hero__social-circle"
              aria-label="Send email to aditi.ksasane@gmail.com"
              title="Email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>

          <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
            <span className="hero__scroll-label">SCROLL</span>
            <span className="hero__scroll-track" aria-hidden="true">
              <span className={`hero__scroll-dot ${motionEnabled ? 'hero__scroll-dot--anim' : ''}`} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
