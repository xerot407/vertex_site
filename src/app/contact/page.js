import PageHero from "../../components/PageHero";
import BookingForm from "../../components/BookingForm";
import Faq from "../../components/Faq";

export const metadata = {
  title: "Contact",
  description:
    "Tell Vertex what’s stuck. Book a 30-minute intro call and we’ll reply within one working day.",
};

const facts = [
  { label: "Studio", value: "Rotterdam, Netherlands" },
  { label: "Hours", value: "Mon–Fri, 9:00–17:30 CET" },
  { label: "Response", value: "Within one working day" },
  { label: "Call", value: "30 minutes, video or phone" },
];

const steps = [
  {
    title: "We reply",
    body: "Within one working day. You’ll get our first honest read on the problem, and a time to talk.",
  },
  {
    title: "A 30-minute call",
    body: "We listen, ask the awkward questions, and tell you where we think you should start.",
  },
  {
    title: "A short proposal",
    body: "If we’re a fit, you get a one-page plan with a scope, a price, and a first slice. If not, we’ll say so.",
  },
];

const faq = [
  {
    q: "What happens to the details I type in?",
    a: "What you type stays in your browser. The form composes a message locally and hands it to your own email app, which you send yourself. We never receive the details until you send that email.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, before the first call if you need one. We can also keep the first conversation entirely general.",
  },
  {
    q: "Do you work outside the Netherlands?",
    a: "Most clients are in the Benelux, but we run remote engagements across Europe. We write and speak English and Dutch.",
  },
  {
    q: "What size projects do you take on?",
    a: "Typically engagements of eight weeks to nine months with a team of two to four senior people. If your project needs something different, we’ll say so and, where we can, point you to someone who fits better.",
  },
  {
    q: "Can you start next week?",
    a: "Usually not. We keep a limited number of clients so the senior people stay on the work. We’ll give you an honest start date, and if it’s urgent, tell you what we could do sooner.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title={
          <>
            Let’s find your
            <br />
            turning point.
          </>
        }
        lede="Tell us what’s stuck. We’ll reply with honest thoughts and a time to talk, even if the answer is that you don’t need us yet."
      />

      <section className="section section--paper">
        <div className="wrap">
          <div className="contact-layout">
            <div className="contact-info">
              <p className="band-kicker band-kicker--ink">Talk to us</p>
              <h2 className="contact-info__title">
                A person reads every message.
              </h2>
              <p className="contact-info__note">
                Fill in the form and we’ll prepare an email for you to send
                from your own email app. We reply within one working day.
              </p>

              <ul className="contact-facts">
                {facts.map((fact) => (
                  <li key={fact.label}>
                    <span className="contact-facts__label">{fact.label}</span>
                    <span>{fact.value}</span>
                  </li>
                ))}
              </ul>

              <h2 className="contact-next__title">What happens next</h2>
              <ol className="steps">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span className="steps__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="contact-panel" id="book">
              <header className="contact-panel__head">
                <p className="booking__kicker">
                  Intro call · 30 minutes · No pitch deck
                </p>
                <h2 className="booking__title">Book an intro call</h2>
              </header>
              <BookingForm idPrefix="enquiry" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper section--tight section--ruled">
        <div className="wrap">
          <div className="split">
            <div className="split__aside">
              <p className="band-kicker band-kicker--ink">Good to know</p>
              <h2 className="split__title">Before you write.</h2>
            </div>
            <Faq items={faq} label="Contact questions" />
          </div>
        </div>
      </section>
    </>
  );
}
