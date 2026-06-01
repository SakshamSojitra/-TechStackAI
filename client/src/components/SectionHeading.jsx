export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-accent">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-subtitle mx-auto">{description}</p>}
    </div>
  );
}
