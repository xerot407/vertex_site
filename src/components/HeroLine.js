"use client";

import { useEffect, useRef } from "react";

/**
 * The hero line: enters flat from the left, bends at the vertex, and climbs
 * out of the top-right corner. The vertex leans toward the pointer on
 * fine-pointer devices and settles back when the pointer leaves.
 */
export default function HeroLine() {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const path = svg.querySelector(".hero-line__path");
    const dot = svg.querySelector(".hero-line__dot");
    const label = svg.querySelector(".hero-line__label");
    const hero = svg.parentElement;
    if (!path || !dot || !label || !hero) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;
    let running = false;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    function draw() {
      const { width, height } = svg.getBoundingClientRect();
      if (!width || !height) return;

      const narrow = width < 860;
      const start = { x: -10, y: height * (narrow ? 0.9 : 0.86) };
      const end = { x: width + 10, y: narrow ? height * 0.58 : -10 };
      const vertex = narrow
        ? { x: width * 0.64, y: height * 0.87 }
        : { x: width * 0.7, y: height * 0.82 };

      const vx = vertex.x + current.x;
      const vy = vertex.y + current.y;

      path.setAttribute(
        "d",
        `M ${start.x} ${start.y} L ${vx} ${vy} L ${end.x} ${end.y}`
      );
      dot.setAttribute("cx", vx);
      dot.setAttribute("cy", vy);
      // Sit the label above the flat segment, left of the dot, clear of the
      // rising diagonal. text-anchor: end is set in CSS.
      label.setAttribute("x", vx - 24);
      label.setAttribute("y", vy - 16);
    }

    function tick() {
      current.x += (target.x - current.x) * 0.14;
      current.y += (target.y - current.y) * 0.14;
      draw();

      const settled =
        Math.abs(target.x - current.x) < 0.05 &&
        Math.abs(target.y - current.y) < 0.05;

      if (settled) {
        current.x = target.x;
        current.y = target.y;
        draw();
        running = false;
        return;
      }

      raf = requestAnimationFrame(tick);
    }

    function kick() {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    }

    function onPointerMove(event) {
      if (reduceMotion.matches || !finePointer.matches) return;
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      target.x = clamp(nx * 150, -72, 72);
      target.y = clamp(ny * 60, -30, 30);
      kick();
    }

    function onPointerLeave() {
      target.x = 0;
      target.y = 0;
      kick();
    }

    draw();

    // One orchestrated entrance: draw the line, then the vertex appears.
    const startFrame = requestAnimationFrame(() => {
      requestAnimationFrame(() => svg.classList.add("is-ready"));
    });

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(startFrame);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="hero-line"
      aria-hidden="true"
      focusable="false"
    >
      <path className="hero-line__path" pathLength="1" />
      <circle className="hero-line__dot" r="13" />
      <text className="hero-line__label">the vertex</text>
    </svg>
  );
}
