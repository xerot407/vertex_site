/** Shared paper-colour hero for inner pages. */
export default function PageHero({ kicker, title, lede, children }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="hero__kicker">{kicker}</p>
        <h1 className="page-hero__title">{title}</h1>
        {lede ? <p className="page-hero__lede">{lede}</p> : null}
        {children}
      </div>
    </section>
  );
}
