import BookCallButton from "./BookCallButton";

export default function ContactBand({
  title = "Tell us what’s stuck.",
  copy = "Book a 30-minute intro call. We’ll reply within one working day with honest first thoughts and a time to talk.",
  topic,
}) {
  return (
    <section id="contact" className="cta">
      <div className="cta__inner wrap">
        <div className="cta__grid">
          <h2 className="cta__title">{title}</h2>

          <div className="cta__side">
            <p>{copy}</p>
            <BookCallButton className="btn btn--ink" topic={topic} />
          </div>
        </div>
      </div>
    </section>
  );
}
