import Link from "next/link";
import VertexMark from "./VertexMark";
import { services } from "../lib/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid wrap">
        <div className="footer__brand-col">
          <Link href="/" className="footer__brand" aria-label="Vertex, home">
            <VertexMark className="footer__mark" size={28} />
            Vertex
          </Link>
          <p className="footer__blurb">
            An independent software consultancy in Rotterdam. Eleven senior
            designers and engineers who modernise the software your business
            runs on.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <div>
            <p className="footer__heading">Explore</p>
            <ul className="footer__list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/work">Work</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__heading">Services</p>
            <ul className="footer__list">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__heading">Studio</p>
            <ul className="footer__list">
              <li>Rotterdam, Netherlands</li>
              <li>Mon–Fri, 9:00–17:30 CET</li>
              <li>Replies within one working day</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="footer__base wrap">
        <span>&copy; 2026 Vertex Software B.V.</span>
        <span>Rotterdam, Netherlands</span>
        <a className="footer__top" href="#main">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
