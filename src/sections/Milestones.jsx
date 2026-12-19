import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import Magnet from '../components/reactbits/Magnet';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import { useMotionPreference } from '../context/MotionContext';
import { certificationsData } from '../data/education';

export function Milestones() {
  const { motionEnabled, isTouchDevice } = useMotionPreference();
  const interactiveMotion = motionEnabled && !isTouchDevice;

  return (
    <section
      id="certificates"
      className="certificates"
      aria-labelledby="certificates-heading"
    >
      <div className="certificates__ambient" aria-hidden="true" />

      <div className="certificates__inner">
        <motion.header
          className="certificates__header"
          initial={motionEnabled ? { opacity: 0, y: 18 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="certificates__eyebrow">05 / ACHIEVEMENTS</span>
          <h2 id="certificates-heading" className="certificates__heading">
            CERTIFICATES &amp; <span className="certificates__heading-grad">RECOGNITION</span>
          </h2>
          <p className="certificates__subtitle">
            Learning, exploring, and strengthening my technical foundation.
          </p>
        </motion.header>

        <div className="certificates__grid">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="certificate-card__wrap"
              initial={motionEnabled ? { opacity: 0, y: 20 } : false}
              whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                className="certificate-card"
                spotlightColor="rgba(6, 182, 212, 0.22)"
                intensity={interactiveMotion ? 0.14 : 0}
                borderGlow={interactiveMotion ? 0.45 : 0}
              >
                <div className="certificate-card__body">
                  <div className="certificate-card__top">
                    <div className="certificate-card__issuer-row">
                      <span className="certificate-card__issuer-icon" aria-hidden="true">
                        <Award size={18} />
                      </span>
                      <span className="certificate-card__issuer">
                        {cert.issuer} &middot; {cert.platform}
                      </span>
                    </div>

                    <span className="certificate-card__verified">
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>VERIFIED</span>
                    </span>
                  </div>

                  <h3 className="certificate-card__title">{cert.title}</h3>

                  {cert.date && (
                    <p className="certificate-card__date">Completed {cert.date}</p>
                  )}

                  {cert.skills?.length > 0 && (
                    <div className="certificate-card__skills">
                      {cert.skills.map((skill) => (
                        <span key={skill} className="certificate-card__skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {cert.filePath && (
                    <div className="certificate-card__footer">
                      <Magnet disabled={!interactiveMotion} magnetStrength={4} padding={36}>
                        <a
                          href={cert.filePath}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="certificate-card__view-btn"
                          aria-label={`View ${cert.issuer} ${cert.title} certificate (opens in a new tab)`}
                        >
                          <span>VIEW CERTIFICATE</span>
                          <ArrowUpRight size={15} className="certificate-card__arrow" aria-hidden="true" />
                        </a>
                      </Magnet>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
