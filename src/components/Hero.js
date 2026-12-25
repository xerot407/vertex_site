import Link from "next/link";
import HeroArt from "./HeroArt";
import BookCallButton from "./BookCallButton";

const PROOF = [
  { value: "38", label: "Products shipped and handed over" },
  { value: "82%", label: "Of clients come back for a second project" },
  { value: "11", label: "Senior people, no juniors on your project" },
];

const CLIENTS = [
  { name: "Kade Logistics", className: "hero__logo--caps" },
  { name: "Noordwijk Zorg", className: "hero__logo--serif" },
  { name: "Delta Energie", className: "hero__logo--wide" },
  { name: "Lumen Retail", className: "hero__logo--round" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero__content">
        <HeroArt />

        <h1 className="hero__title">Ready for what&rsquo;s next.</h1>

        <p className="hero__lede">
          The practical way to modernise the products your business runs on.
          <br />
          Ship every week, stay calm while you do it.
        </p>

        <div className="hero__actions">
          <BookCallButton className="btn btn--ink" />
          <Link className="btn btn--ghost" href="/services">
            See how we work
          </Link>
        </div>
      </div>

      <div className="wrap hero__proof" aria-label="Vertex in numbers">
        {PROOF.map((item) => (
          <div className="proof" key={item.label}>
            <p className="proof__value">{item.value}</p>
            <p className="proof__label">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="wrap hero__logos" aria-label="Selected clients">
        {CLIENTS.map((client) => (
          <span
            className={`hero__logo ${client.className}`}
            key={client.name}
          >
            {client.name}
          </span>
        ))}
      </div>
    </section>
  );
}
