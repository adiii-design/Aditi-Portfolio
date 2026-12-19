import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import { useMotionPreference } from '../context/MotionContext';
import { educationData } from '../data/education';

const JOURNEY_ICONS = {
  graduation: GraduationCap,
  book: BookOpen,
  award: Award,
};

export function Journey() {
  const { motionEnabled, isTouchDevice } = useMotionPreference();
  const interactiveMotion = motionEnabled && !isTouchDevice;

  return (
    <section
      id="journey"
      className="journey"
      aria-labelledby="journey-heading"
    >
      <div className="journey__ambient" aria-hidden="true" />

      <div className="journey__inner">
        <motion.header
          className="journey__header"
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="journey__eyebrow">02 / MY JOURNEY</span>
          <h2 id="journey-heading" className="journey__heading">
            THE PATH <span className="journey__heading-grad">SO FAR</span>
          </h2>
          <p className="journey__subtitle">
            Every step, every challenge, and every experience shapes the developer I&apos;m
            becoming.
          </p>
        </motion.header>

        <div className="journey__timeline">
          <div className="journey__line" aria-hidden="true" />

          <ol className="journey__list" aria-label="Educational timeline">
            {educationData.map((item, index) => {
              const Icon = JOURNEY_ICONS[item.iconKey] || GraduationCap;
              const sideClass =
                index % 2 === 0 ? 'journey__item--left' : 'journey__item--right';

              return (
                <motion.li
                  key={item.id}
                  className={`journey__item ${sideClass}`}
                  initial={motionEnabled ? { opacity: 0, y: 20 } : false}
                  whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="journey__indicator" aria-hidden="true" />

                  <SpotlightCard
                    className="journey__card"
                    spotlightColor="rgba(139, 92, 246, 0.2)"
                    intensity={interactiveMotion ? 0.14 : 0}
                    borderGlow={interactiveMotion ? 0.45 : 0}
                  >
                    <div className="journey__card-head">
                      <span className="journey__step">{item.step}</span>
                      <span className="journey__badge">{item.meta}</span>
                      <span className="journey__icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                    </div>

                    <h3 className="journey__title">{item.title}</h3>
                    <p className="journey__institution">{item.institution}</p>
                    <p className="journey__desc">{item.description}</p>
                  </SpotlightCard>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
