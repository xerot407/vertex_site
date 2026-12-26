import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="wrap">
        <p className="hero__kicker">Error 404 · Page not found</p>
        <h1 className="page-hero__title">This page took a wrong turn.</h1>
        <p className="page-hero__lede">
          The address doesn’t exist, or it moved. Let’s get you back to
          something useful.
        </p>
        <div className="page-hero__actions">
          <Link className="btn btn--ink" href="/">
            Back to home
          </Link>
          <Link className="link-underline" href="/services">
            See how we work
          </Link>
        </div>
      </div>
    </section>
  );
}
