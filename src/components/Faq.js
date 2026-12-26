/** Accessible FAQ accordion built on native <details>. */
export default function Faq({ items, label = "Frequently asked questions" }) {
  return (
    <div className="faq" role="group" aria-label={label}>
      {items.map((item) => (
        <details className="faq__item" key={item.q}>
          <summary className="faq__q">
            <span>{item.q}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
