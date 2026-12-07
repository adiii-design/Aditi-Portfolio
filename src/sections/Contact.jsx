import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';

const CONTACT_EMAIL = 'aditi.ksasane@gmail.com';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  }

  return errors;
}

function buildMailtoHref(values) {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Name: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const sectionRef = useRef(null);
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [preparedMailto, setPreparedMailto] = useState('');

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateContactForm(formValues);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusMessage({
        type: 'error',
        text: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});

    // No backend email service is configured yet; open a pre-filled mailto draft instead.
    const mailtoHref = buildMailtoHref(formValues);
    setPreparedMailto(mailtoHref);

    window.setTimeout(() => {
      window.location.href = mailtoHref;
      setIsSubmitting(false);
      setStatusMessage({
        type: 'success',
        text: 'Your email application has been opened with your message filled in. Please review and click Send in your email client to deliver it.',
      });
    }, 250);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`section section--alt contact ${isVisible ? 'contact--visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact__reveal">
          <SectionHeading
            id="contact-heading"
            eyebrow="Get In Touch"
            title="Let's Build Something Meaningful Together."
            subtitle="I'm always interested in exploring new opportunities, collaborating on innovative ideas and connecting with people in technology. Feel free to reach out!"
          />
        </div>

        <div className="contact__grid contact__reveal">
          {/* Contact Information Cards */}
          <div className="contact__info" aria-label="Direct contact channels">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact__card"
              aria-label={`Send email to ${CONTACT_EMAIL}`}
            >
              <div className="contact__card-left">
                <span className="contact__card-icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <div className="contact__card-text">
                  <span className="contact__card-label">Email</span>
                  <span className="contact__card-value">{CONTACT_EMAIL}</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="contact__card-arrow" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/adiii-design"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__card"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <div className="contact__card-left">
                <span className="contact__card-icon" aria-hidden="true">
                  <GitHubIcon size={20} />
                </span>
                <div className="contact__card-text">
                  <span className="contact__card-label">GitHub</span>
                  <span className="contact__card-value">github.com/adiii-design</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="contact__card-arrow" aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/aditi-sasane/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__card"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <div className="contact__card-left">
                <span className="contact__card-icon" aria-hidden="true">
                  <LinkedInIcon size={20} />
                </span>
                <div className="contact__card-text">
                  <span className="contact__card-label">LinkedIn</span>
                  <span className="contact__card-value">linkedin.com/in/aditi-sasane</span>
                </div>
              </div>
              <ArrowUpRight size={18} className="contact__card-arrow" aria-hidden="true" />
            </a>

            <div className="contact__note-box">
              Submitting the form prepares a pre-filled email draft in your default email
              application. You will need to send the email from your email client to
              complete delivery.
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="contact-fullName" className="contact__label">
                    Full Name<span className="contact__required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    value={formValues.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={`contact__input ${
                      fieldErrors.fullName ? 'contact__input--error' : ''
                    }`}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={
                      fieldErrors.fullName ? 'contact-fullName-error' : undefined
                    }
                    required
                  />
                  {fieldErrors.fullName && (
                    <span id="contact-fullName-error" className="contact__field-error">
                      {fieldErrors.fullName}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email" className="contact__label">
                    Email Address<span className="contact__required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formValues.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`contact__input ${
                      fieldErrors.email ? 'contact__input--error' : ''
                    }`}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'contact-email-error' : undefined
                    }
                    required
                  />
                  {fieldErrors.email && (
                    <span id="contact-email-error" className="contact__field-error">
                      {fieldErrors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  Subject<span className="contact__required" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={handleChange}
                  placeholder="Collaboration, project inquiry, or hello"
                  className={`contact__input ${
                    fieldErrors.subject ? 'contact__input--error' : ''
                  }`}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? 'contact-subject-error' : undefined
                  }
                  required
                />
                {fieldErrors.subject && (
                  <span id="contact-subject-error" className="contact__field-error">
                    {fieldErrors.subject}
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">
                  Message<span className="contact__required" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`contact__textarea ${
                    fieldErrors.message ? 'contact__textarea--error' : ''
                  }`}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'contact-message-error' : undefined
                  }
                  required
                />
                {fieldErrors.message && (
                  <span id="contact-message-error" className="contact__field-error">
                    {fieldErrors.message}
                  </span>
                )}
              </div>

              {statusMessage && (
                <div
                  className={`contact__alert ${
                    statusMessage.type === 'error'
                      ? 'contact__alert--error'
                      : 'contact__alert--success'
                  }`}
                  role={statusMessage.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {statusMessage.type === 'error' ? (
                    <AlertCircle size={18} className="contact__alert-icon" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 size={18} className="contact__alert-icon" aria-hidden="true" />
                  )}
                  <div>
                    <p>{statusMessage.text}</p>
                    {statusMessage.type === 'success' && preparedMailto && (
                      <p>
                        If your email app did not open automatically,{' '}
                        <a href={preparedMailto} className="contact__alert-link">
                          click here to open the pre-filled email draft
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="contact__form-footer">
                <span className="contact__helper-text">
                  Opens your email app with fields pre-filled
                </span>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="contact__submit-btn"
                  disabled={isSubmitting}
                >
                  <Send size={16} aria-hidden="true" />
                  {isSubmitting ? 'Opening Email App...' : 'Open in Email App'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
