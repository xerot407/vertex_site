"use client";

import { useState } from "react";
import Link from "next/link";

const ALL = "All work";

export default function WorkFilter({ items, filters }) {
  const [filter, setFilter] = useState(ALL);

  const matches = (item, value) =>
    value === ALL || item.services.includes(value);

  const visible = items.filter((item) => matches(item, filter));

  return (
    <div className="work-filter">
      <div
        className="work-filter__bar"
        role="group"
        aria-label="Filter case studies by service"
      >
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            className={`work-filter__chip${filter === value ? " is-active" : ""}`}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value}
            <span className="work-filter__count">
              {items.filter((item) => matches(item, value)).length}
            </span>
          </button>
        ))}
      </div>

      <ul className="work-list">
        {visible.map((item) => (
          <li key={`${filter}-${item.slug}`} className="work-card">
            <Link href={`/work/${item.slug}`} className="work-card__link">
              <p className="work-card__meta">
                {item.sector} · {item.year}
              </p>
              <h3 className="work-card__client">{item.client}</h3>
              <p className="work-card__title">{item.title}</p>
              <p className="work-card__metric">
                <span className="work-card__metric-value">
                  {item.headline.value}
                </span>
                <span className="work-card__metric-label">
                  {item.headline.label}
                </span>
              </p>
              <p className="work-card__summary">{item.summary}</p>
              <span className="work-card__cta">
                Read the case <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="work-filter__status" role="status">
        Showing {visible.length}{" "}
        {visible.length === 1 ? "case study" : "case studies"}
        {filter === ALL ? "" : ` in ${filter}`}.
      </p>
    </div>
  );
}
