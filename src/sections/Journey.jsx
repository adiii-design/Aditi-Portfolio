import { SectionHeading } from '../components/SectionHeading';

export function Journey() {
  return (
    <section id="journey" className="section section--alt" aria-labelledby="journey-heading">
      <div className="container">
        <SectionHeading
          id="journey-heading"
          eyebrow="Journey"
          title="Learning Journey"
          subtitle="Milestones across software development and problem solving."
        />

        <div className="phase-placeholder">
          <div className="phase-placeholder__meta">
            <span>Journey section container ready for full implementation.</span>
            <span className="phase-placeholder__status">Phase 1 Foundation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
