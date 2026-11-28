export default function Section({ id, eyebrow, title, intro, children, className = '', asH1 = false }) {
  const H = asH1 ? 'h1' : 'h2';
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <H id={`${id}-title`}>{title}</H>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
