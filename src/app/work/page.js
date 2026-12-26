import PageHero from "../../components/PageHero";
import WorkFilter from "../../components/WorkFilter";
import ContactBand from "../../components/ContactBand";
import { caseStudies } from "../../lib/work";
import { services } from "../../lib/services";

export const metadata = {
  title: "Work",
  description:
    "Four recent Vertex projects in freight, home care, energy, and retail: what was stuck, what we changed, and what the numbers looked like once it shipped.",
};

const FILTERS = ["All work", ...services.map((service) => service.title)];

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="Selected work"
        title="What changed once it shipped."
        lede="Four recent engagements in freight, home care, energy, and retail. Each started with a problem that may sound familiar. Filter by the one closest to yours."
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
        title="Sound familiar?"
        copy="If your team is living a version of one of these, book a 30-minute call. We’ll tell you where we’d start."
      />
    </>
  );
}
