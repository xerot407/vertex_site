import PageHero from "../../components/PageHero";
import WorkFilter from "../../components/WorkFilter";
import ContactBand from "../../components/ContactBand";
import { caseStudies } from "../../lib/work";
import { services } from "../../lib/services";

export const metadata = {
  title: "Work",
  description:
    "Selected case studies from Vertex: product engineering, platform modernisation, and cloud reliability in production.",
};

const FILTERS = ["All work", ...services.map((service) => service.title)];

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Selected work"
        title="Proof, not promises."
        lede="Four recent engagements — what was stuck, what we moved, and what changed once it shipped. Filter by the problem that looks most like yours."
      />

      <section className="work-band" aria-labelledby="work-title">
        <div className="wrap">
          <h2 id="work-title" className="sr-only">
            Case studies
          </h2>
          <WorkFilter items={caseStudies} filters={FILTERS} />
        </div>
      </section>

      <ContactBand
        title="Your project could be next."
        copy="Tell us what’s stuck. We’ll reply with honest thoughts and a time to talk — even if the answer is that you don’t need us yet."
      />
    </>
  );
}
