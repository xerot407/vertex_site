"use client";

import { useState } from "react";
import Link from "next/link";
import BookCallButton from "./BookCallButton";

const OPTIONS = [
  {
    id: "slow",
    label: "We can’t ship fast enough.",
    service: "Product engineering",
    why: "A senior product team can plug into your roadmap and get working software out every week — while you catch your breath.",
    href: "/services/product-engineering",
  },
  {
    id: "legacy",
    label: "Our platform fights every change.",
    service: "Platform modernisation",
    why: "We untangle legacy systems in slices small enough to ship and safe enough to keep running in production.",
    href: "/services/platform-modernisation",
  },
  {
    id: "reliability",
    label: "Releases keep breaking, and on-call is burning out.",
    service: "Cloud and reliability",
    why: "Infrastructure, monitoring, and on-call habits that hold up on your quietest night and your loudest launch.",
    href: "/services/cloud-reliability",
  },
  {
    id: "unsure",
    label: "Honestly? We’re not sure where to start.",
    service: "Not sure yet",
    why: "That’s the most common place to begin. A 30-minute intro call is usually enough to find the first crack of light.",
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
            start — no form required, nothing tracked.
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
                <h3 className="finder__panel-title">Start with what hurts.</h3>
                <p className="finder__panel-text">
                  Choose an option on the left and we’ll suggest where to begin.
                  You can change your answer as many times as you like.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
