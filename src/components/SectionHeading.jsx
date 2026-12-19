export default function SectionHeading({ eyebrow, title, intro, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'text-center mx-auto' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
