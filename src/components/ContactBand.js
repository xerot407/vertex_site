import BookCallButton from "./BookCallButton";

export default function ContactBand({
  title = "Let’s find your turning point.",
  copy = "Tell us what’s stuck. We’ll reply with honest thoughts and a time to talk, even if the answer is that you don’t need us yet.",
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
