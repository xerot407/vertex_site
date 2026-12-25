import Link from "next/link";
import HeroLine from "./HeroLine";
import BookCallButton from "./BookCallButton";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <HeroLine />

      <div className="hero__content wrap">
        <p className="hero__kicker">
          Independent software consultancy in Rotterdam
        </p>

        <h1 className="hero__title">
          Where stalled
          <br />
          products turn
          <br />
          the corner.
        </h1>

        <p className="hero__lede">
          Vertex is a small senior team that helps established companies
          modernise the products their business runs on, without stopping the
          business to do it.
        </p>

        <div className="hero__actions">
          <BookCallButton className="btn btn--ink" />
          <Link className="link-underline" href="/services">
            See how we work
          </Link>
        </div>

        <p className="hero__note">
          We reply within one working day. No pitch deck required.
        </p>
      </div>
    </section>
  );
}
