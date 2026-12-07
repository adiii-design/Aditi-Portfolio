import { useEffect, useRef, useState } from 'react';
import {
  Code,
  Compass,
  GraduationCap,
  Lightbulb,
  MapPin,
  Plane,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const HIGHLIGHT_CARDS = [
  {
    tag: 'Education',
    title: 'Computer Engineering',
    description: 'Second-Year Student',
    icon: GraduationCap,
  },
  {
    tag: 'Technical Interests',
    title: 'Technology',
    description: 'AI, Full Stack Development and Software Development.',
    icon: Code,
  },
  {
    tag: 'Personality',
    title: 'Growth Mindset',
    description:
      'Quick learner, dedicated, adaptable and always ready to learn from challenges.',
    icon: Lightbulb,
  },
  {
    tag: 'Goals',
    title: 'My Vision',
    description:
      'Build practical knowledge and create innovative solutions for real-world problems.',
    icon: Target,
  },
];

const BEYOND_CODING = [
  { label: 'Travelling', icon: Plane },
  { label: 'Exploring new places', icon: MapPin },
  { label: 'Spending time with friends', icon: Users },
  { label: 'Discovering new experiences', icon: Compass },
];

export function About() {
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
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`section section--alt about ${isVisible ? 'about--visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about__reveal">
          <SectionHeading
            id="about-heading"
            eyebrow="GET TO KNOW ME"
            title="About Me"
            subtitle="A little introduction to who I am, what I enjoy and where I'm heading."
          />
        </div>

        <div className="about__grid">
          {/* Main Biography & Beyond Coding */}
          <div className="about__bio-card about__reveal">
            <div className="about__bio-paragraphs">
              <p className="about__bio-text">
                I&apos;m <span className="about__highlight">Aditi Khandu Sasane</span>, a
                Second-Year Computer Engineering student with a strong interest in
                technology, software development and emerging innovations.
              </p>

              <p className="about__bio-text">
                I enjoy exploring new technologies, developing practical solutions and
                turning creative ideas into meaningful digital experiences. My interests
                include{' '}
                <span className="about__highlight">Artificial Intelligence</span>,{' '}
                <span className="about__highlight">Full Stack Development</span> and
                problem solving.
              </p>

              <p className="about__bio-text">
                I&apos;m a quick learner who enjoys taking on challenges, learning from
                mistakes and continuously improving my technical abilities. Beyond coding,
                I love travelling, exploring new places and spending time with friends.
              </p>

              <p className="about__bio-text">
                My goal is to become a skilled{' '}
                <span className="about__highlight">Computer Engineer</span> with strong
                practical knowledge, build innovative real-world projects and continuously
                grow both technically and professionally.
              </p>
            </div>

            <div className="about__beyond" aria-labelledby="beyond-coding-heading">
              <div className="about__beyond-header">
                <span className="about__beyond-dot" aria-hidden="true" />
                <h3 id="beyond-coding-heading" className="about__beyond-title">
                  Beyond Coding
                </h3>
                <Sparkles size={15} className="hero__interest-icon" aria-hidden="true" />
              </div>

              <ul className="about__beyond-list" aria-label="Personal interests">
                {BEYOND_CODING.map(({ label, icon: Icon }) => (
                  <li key={label} className="about__beyond-item">
                    <span className="about__beyond-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Four Highlight Cards */}
          <div className="about__cards" aria-label="Key highlights">
            {HIGHLIGHT_CARDS.map(({ tag, title, description, icon: Icon }, index) => (
              <article
                key={tag}
                className={`about__card about__card--delay-${index + 1}`}
              >
                <div className="about__card-top">
                  <div className="about__card-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <span className="about__card-tag">{tag}</span>
                </div>

                <h3 className="about__card-title">{title}</h3>
                <p className="about__card-desc">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
