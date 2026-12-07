import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { skillsData } from '../data/skills';

export function Skills() {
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
      id="skills"
      className={`section skills ${isVisible ? 'skills--visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills__reveal">
          <SectionHeading
            id="skills-heading"
            eyebrow="MY TECHNICAL EXPERTISE"
            title="Skills & Technologies"
            subtitle="Technologies and tools I explore and use to build practical digital solutions."
          />
        </div>

        <div className="skills__grid">
          {skillsData.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
