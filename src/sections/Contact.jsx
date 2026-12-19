import { ArrowUpRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import BlurText from '../components/reactbits/BlurText';
import Magnet from '../components/reactbits/Magnet';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { useMotionPreference } from '../context/MotionContext';

const CONTACT_EMAIL = 'aditi.ksasane@gmail.com';

const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
    external: false,
    ariaLabel: `Send an email to ${CONTACT_EMAIL}`,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: 'github.com/adiii-design',
    href: 'https://github.com/adiii-design',
    icon: GitHubIcon,
    external: true,
    ariaLabel: 'GitHub profile (opens in a new tab)',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'linkedin.com/in/aditi-sasane',
    href: 'https://www.linkedin.com/in/aditi-sasane/',
    icon: LinkedInIcon,
    external: true,
    ariaLabel: 'LinkedIn profile (opens in a new tab)',
  },
];

export function Contact() {
  const { motionEnabled, isTouchDevice } = useMotionPreference();
  const interactiveMotion = motionEnabled && !isTouchDevice;

  return (
    <section
      id="contact"
      className="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact__ambient" aria-hidden="true" />

      <div className="contact__inner">
        <div className="contact__grid">
          {/* LEFT SIDE — Introduction */}
          <motion.div
            className="contact__intro"
            initial={motionEnabled ? { opacity: 0, y: 18 } : false}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="contact__eyebrow">LET&apos;S CONNECT</span>

            <h2 id="contact-heading" className="contact__heading">
              {motionEnabled ? (
                <BlurText
                  text="Have an Idea? Let's Connect."
                  animateBy="words"
                  direction="bottom"
                  delay={80}
                  stepDuration={0.35}
                  className="contact__heading-blur"
                />
              ) : (
                "Have an Idea? Let's Connect."
              )}
            </h2>

            <p className="contact__subtitle">
              I&apos;m always open to meaningful conversations, new opportunities,
              collaborations, and connecting with people who share an interest in
              technology and innovation.
            </p>
          </motion.div>

          {/* RIGHT SIDE — Contact Links */}
          <motion.div
            className="contact__links"
            initial={motionEnabled ? { opacity: 0, y: 20 } : false}
            whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {CONTACT_LINKS.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="contact__row"
                  aria-label={item.ariaLabel}
                >
                  <span className="contact__row-icon" aria-hidden="true">
                    <IconComponent size={19} />
                  </span>

                  <div className="contact__row-body">
                    <span className="contact__row-label">{item.label}</span>
                    <span className="contact__row-value">{item.value}</span>
                  </div>

                  <Magnet
                    disabled={!interactiveMotion}
                    magnetStrength={4}
                    padding={28}
                  >
                    <span className="contact__row-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </Magnet>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Closing Statement */}
        <motion.div
          className="contact__closing"
          initial={motionEnabled ? { opacity: 0, y: 14 } : false}
          whileInView={motionEnabled ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="contact__closing-text">
            GOOD IDEAS START WITH A CONVERSATION.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
