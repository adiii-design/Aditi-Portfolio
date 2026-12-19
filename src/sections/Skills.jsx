import { motion } from 'motion/react';
import { SkillCard } from '../components/SkillCard';
import { useMotionPreference } from '../context/MotionContext';
import { skillCategoriesData } from '../data/skills';

const BENTO_SPAN = {
  programming: 'skills__slot--wide',
  frontend: 'skills__slot--wide',
  backend: 'skills__slot--standard',
  databases: 'skills__slot--compact',
  'developer-tools': 'skills__slot--standard',
  'core-concepts': 'skills__slot--full',
};

export function Skills() {
  const { motionEnabled } = useMotionPreference();

  return (
    <section
      id="skills"
      className="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills__ambient" aria-hidden="true" />

      <div className="skills__inner">
        <motion.header
          className="skills__header"
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="skills__eyebrow">03 / MY TOOLKIT</span>
          <h2 id="skills-heading" className="skills__heading">
            SKILLS &amp; <span className="skills__heading-grad">TECHNOLOGIES</span>
          </h2>
          <p className="skills__subtitle">
            Technologies and concepts I explore and use to build practical solutions.
          </p>
        </motion.header>

        <div className="skills__bento">
          {skillCategoriesData.map((category, index) => (
            <motion.div
              key={category.id}
              className={BENTO_SPAN[category.id] || 'skills__slot--standard'}
              initial={motionEnabled ? { opacity: 0, y: 20 } : false}
              whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SkillCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
