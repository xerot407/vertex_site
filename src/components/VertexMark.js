/**
 * Vertex's friendly line-art mascot mark: a rounded triangle with a face.
 * Inherits currentColor so it works on light and dark surfaces.
 */
export default function VertexMark({ className = "nav__mark", size = 34 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 5.5 C22.6 5.5 24.2 7.2 25.5 9.6 L33.6 24.4 C35.8 28.2 33.8 32.2 29.4 32.2 H10.6 C6.2 32.2 4.2 28.2 6.4 24.4 L14.5 9.6 C15.8 7.2 17.4 5.5 20 5.5 Z" />
      <circle cx="15.7" cy="22" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="24.3" cy="22" r="1.5" fill="currentColor" stroke="none" />
      <path d="M17.4 25.6 C18.8 27.3 21.2 27.3 22.6 25.6" />
      <path d="M20 10.4 L20 13.2" />
    </svg>
  );
}
