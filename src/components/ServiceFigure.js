const figures = {
  pipeline: (
    <>
      <polyline points="8,100 42,100 42,64 74,64 74,30 112,30" />
      <circle className="fig-dot" cx="42" cy="100" r="5.5" />
      <circle className="fig-dot" cx="74" cy="64" r="5.5" />
    </>
  ),
  grid: (
    <>
      <rect x="10" y="14" width="42" height="42" />
      <rect x="68" y="14" width="42" height="42" />
      <rect x="10" y="70" width="42" height="42" />
      <rect className="fig-block" x="70" y="72" width="38" height="38" />
    </>
  ),
  pulse: (
    <polyline points="6,64 34,64 46,28 62,100 76,48 86,64 114,64" />
  ),
};

/** Line-art figure for a service. Decorative. */
export default function ServiceFigure({ kind, className = "service__figure" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {figures[kind] || figures.pipeline}
    </svg>
  );
}
