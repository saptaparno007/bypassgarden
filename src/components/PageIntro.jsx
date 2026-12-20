export default function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-shell pb-12 pt-36 md:pb-16 md:pt-44">
      <p className="eyebrow text-text-muted">{eyebrow}</p>
      <h1 className="editorial-heading mt-4 max-w-4xl text-5xl leading-[0.98] text-text-heading sm:text-6xl md:text-7xl">{title}</h1>
      {description && <p className="mt-6 max-w-2xl text-sm leading-7 text-text-muted md:text-base">{description}</p>}
    </section>
  );
}
