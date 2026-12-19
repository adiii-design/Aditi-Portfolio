import { motion } from 'motion/react';
import BlurText from '../components/reactbits/BlurText';
import { useMotionPreference } from '../context/MotionContext';

const REVEAL_TRANSITION = { duration: 0.55, ease: [0.22, 1, 0.36, 1] };

export function About() {
  const { motionEnabled } = useMotionPreference();

  const getRevealProps = (delay = 0) =>
    motionEnabled
      ? {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { ...REVEAL_TRANSITION, delay },
        }
      : {};

  return (
    <section
      id="about"
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="about__ambient" aria-hidden="true" />

      <div className="about__inner">
        <h2 id="about-heading" className="about__heading">
          {motionEnabled ? (
            <BlurText
              text="ABOUT ME"
              animateBy="words"
              direction="bottom"
              delay={90}
              stepDuration={0.38}
              className="about__heading-blur"
            />
          ) : (
            'ABOUT ME'
          )}
        </h2>

        <div className="about__paragraphs">
          <motion.p className="about__paragraph" {...getRevealProps(0.08)}>
            I&apos;m a{' '}
            <strong className="about__accent-purple">Computer Engineering student</strong> at
            Smt. Indira Gandhi College of Engineering, passionate about{' '}
            <strong className="about__accent-cyan">programming</strong>,{' '}
            <strong className="about__accent-purple">software development</strong>, and
            exploring new technologies.
          </motion.p>

          <motion.p className="about__paragraph" {...getRevealProps(0.14)}>
            My technical interests include{' '}
            <strong className="about__accent-cyan">
              C, Python, JavaScript, HTML, CSS, and full-stack development
            </strong>
            . I enjoy turning ideas into{' '}
            <strong className="about__accent-purple">practical projects</strong>, understanding
            how applications work, and solving problems through code. Through projects like{' '}
            <strong className="about__accent-purple">CivicLens AI</strong> and{' '}
            <strong className="about__accent-cyan">VenueVault</strong>, I&apos;m continuously
            improving my development skills and gaining practical experience.
          </motion.p>

          <motion.p className="about__paragraph" {...getRevealProps(0.2)}>
            I believe in <strong className="about__accent-cyan">learning by building</strong>,
            accepting challenges, and improving through mistakes. I&apos;m currently focused on
            becoming a{' '}
            <strong className="about__accent-purple">skilled software developer</strong>,
            strengthening my technical knowledge, and developing the confidence to build{' '}
            <strong className="about__accent-cyan">meaningful, real-world solutions</strong>.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
