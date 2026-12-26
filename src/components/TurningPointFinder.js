"use client";

import { useState } from "react";
import Link from "next/link";
import BookCallButton from "./BookCallButton";

const OPTIONS = [
  {
    id: "slow",
    label: "We can’t ship fast enough.",
    service: "Product engineering",
    why: "A senior product team joins your roadmap and ships working software every week while you catch your breath.",
    href: "/services/product-engineering",
  },
  {
    id: "legacy",
    label: "Our platform fights every change.",
    service: "Platform modernisation",
    why: "We modernise legacy systems one slice at a time, with every change shipped to production while the old system keeps running.",
    href: "/services/platform-modernisation",
  },
  {
    id: "reliability",
    label: "Releases keep breaking, and on-call is burning out.",
    service: "Cloud and reliability",
    why: "Infrastructure, monitoring, and on-call habits that hold up through your busiest week of the year.",
    href: "/services/cloud-reliability",
  },
  {
    id: "unsure",
    label: "Honestly? We’re not sure where to start.",
    service: "Not sure yet",
    why: "That’s the most common place to begin. Tell us what’s stuck on a 30-minute call and we’ll point you to the right place to start, even if that’s not with us.",
    href: "/services",
  },
];

/** Small interactive picker: one question, one suggested place to start. */
export default function TurningPointFinder() {
  const [selected, setSelected] = useState(null);
  const current = OPTIONS.find((option) => option.id === selected) || null;

  return (
    <section className="finder" aria-labelledby="finder-title">
      <div className="wrap">
        <div className="finder__head">
          <div>
            <p className="band-kicker">Find your turning point</p>
            <h2 id="finder-title" className="finder__title">
              What’s slowing you down?
            </h2>
          </div>
          <p className="finder__intro">
            Pick the one that stings most. We’ll point you to the right place to
            start. Nothing is saved or sent.
          </p>
        </div>

        <div className="finder__body">
          <div
            className="finder__options"
            role="group"
            aria-label="What’s slowing you down?"
          >
            {OPTIONS.map((option, index) => {
              const isSelected = selected === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`finder__option${isSelected ? " is-selected" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelected(option.id)}
                >
                  <span className="finder__num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="finder__label">{option.label}</span>
                  <span className="finder__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div className="finder__panel" aria-live="polite">
            <p className="finder__panel-kicker">Your turning point</p>
            {current ? (
              <>
                <h3 className="finder__panel-title">{current.service}</h3>
                <p className="finder__panel-text">{current.why}</p>
                <div className="finder__panel-actions">
                  <BookCallButton
                    className="btn btn--paper"
                    topic={current.service}
                  >
                    Talk about this
                  </BookCallButton>
                  <Link className="link-on-cobalt" href={current.href}>
                    Read the full scope <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h3 className="finder__panel-title">
                  Choose what sounds familiar.
                </h3>
                <p className="finder__panel-text">
                  Pick an option and we’ll suggest where to begin. Change your
                  answer as often as you like.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
