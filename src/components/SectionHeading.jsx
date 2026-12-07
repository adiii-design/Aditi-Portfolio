export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  id,
}) {
  const alignmentClass =
    align === 'center' ? 'section-heading section-heading--center' : 'section-heading';

  return (
    <div className={alignmentClass}>
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
