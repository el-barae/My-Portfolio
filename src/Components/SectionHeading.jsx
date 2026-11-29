export default function SectionHeading({ section, label, title, description }) {
  return (
    <header className="section-heading" data-reveal>
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={`${section}-title`}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}
