/**
 * Hand-drawn line-art scene for the home hero: two little Vertex mascots
 * getting work done at a desk. Decorative, inherits currentColor.
 */
export default function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 720 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* desk */}
      <path d="M 74 260 H 646" />

      {/* floating star, left */}
      <g strokeWidth="3.2">
        <path d="M 132 78 V 104 M 119 91 H 145" />
        <path d="M 108 118 V 128 M 103 123 H 113" />
      </g>

      {/* left mascot */}
      <g className="hero-art__mascot hero-art__mascot--left">
        <path
          d="M 238 78 C 248 78 256 83 261 93 L 318 200 C 330 222 317 260 288 260 H 188 C 159 260 146 222 158 200 L 215 93 C 220 83 228 78 238 78 Z"
          fill="#ffffff"
        />
        <path d="M 232 98 C 236 94 240 94 244 98" strokeWidth="3" />
        <circle cx="220" cy="180" r="4.6" fill="currentColor" stroke="none" />
        <circle cx="256" cy="180" r="4.6" fill="currentColor" stroke="none" />
        <path d="M 227 197 C 233 204 243 204 249 197" strokeWidth="3.6" />
        {/* arm resting toward the desk */}
        <path d="M 190 214 C 172 226 162 242 158 252" strokeWidth="3.6" />
      </g>

      {/* mug + steam */}
      <g strokeWidth="3.6">
        <rect x="116" y="216" width="36" height="44" rx="7" fill="#ffffff" />
        <path d="M 116 228 C 98 228 98 248 116 248" />
        <path d="M 132 204 C 128 196 138 192 134 184" strokeWidth="3" />
        <path d="M 144 204 C 140 196 150 192 146 184" strokeWidth="3" />
      </g>

      {/* plant */}
      <g strokeWidth="3.6">
        <path d="M 352 260 L 346 232 H 390 L 384 260 Z" fill="#ffffff" />
        <path d="M 368 232 V 196" />
        <path
          d="M 368 212 C 350 212 342 202 340 190 C 356 190 368 198 368 212 Z"
          fill="#ffffff"
        />
        <path
          d="M 368 204 C 386 204 394 194 396 182 C 380 182 368 190 368 204 Z"
          fill="#ffffff"
        />
        <path
          d="M 368 198 C 368 182 368 174 368 166 C 358 174 358 188 368 198 Z"
          fill="#ffffff"
        />
      </g>

      {/* right mascot */}
      <g className="hero-art__mascot hero-art__mascot--right">
        <path
          d="M 508 116 C 516 116 522 120 526 128 L 570 208 C 579 226 569 252 548 252 H 468 C 447 252 437 226 446 208 L 490 128 C 494 120 500 116 508 116 Z"
          fill="#ffffff"
        />
        <circle cx="494" cy="192" r="4.2" fill="currentColor" stroke="none" />
        <circle cx="522" cy="192" r="4.2" fill="currentColor" stroke="none" />
        <path d="M 500 205 C 505 210 511 210 516 205" strokeWidth="3.4" />
        {/* waving arm */}
        <path d="M 562 198 C 578 190 588 174 590 158" strokeWidth="3.6" />
        <path d="M 600 150 C 606 146 610 142 612 136" strokeWidth="3" />
        <path d="M 606 166 C 612 164 616 162 620 158" strokeWidth="3" />
      </g>

      {/* laptop */}
      <g>
        <rect x="482" y="192" width="104" height="62" rx="8" fill="#ffffff" />
        <path d="M 470 254 H 598 L 610 262 H 458 Z" fill="#ffffff" />
        <path d="M 534 210 L 545 230 H 523 Z" strokeWidth="3.4" />
        <circle cx="530" cy="225" r="1.6" fill="currentColor" stroke="none" />
        <circle cx="538" cy="225" r="1.6" fill="currentColor" stroke="none" />
      </g>

      {/* floating check bubble, right */}
      <g strokeWidth="3.4">
        <path
          d="M 602 74 H 654 C 664 74 672 82 672 92 V 106 C 672 116 664 124 654 124 H 630 L 614 138 V 124 H 602 C 592 124 584 116 584 106 V 92 C 584 82 592 74 602 74 Z"
          fill="#ffffff"
        />
        <path d="M 616 99 L 626 109 L 642 91" />
      </g>

      {/* ground marks */}
      <g strokeWidth="3.2" opacity="0.7">
        <path d="M 96 280 H 118" />
        <path d="M 598 280 H 628" />
        <path d="M 330 282 H 342" />
      </g>
    </svg>
  );
}
