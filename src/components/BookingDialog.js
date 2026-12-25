"use client";

import { useEffect, useRef, useState } from "react";
import BookingForm from "./BookingForm";
import { TOPICS } from "../lib/booking";

/**
 * One modal for the whole site. Listens for "vertex:book" events fired by
 * BookCallButton, mounts a fresh BookingForm per opening, and uses the native
 * <dialog> for focus trapping, inert background, and Escape handling.
 */
export default function BookingDialog() {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [session, setSession] = useState(0);

  // Listen for booking requests from any "Book an intro call" button.
  useEffect(() => {
    function onRequest(event) {
      const detail = event.detail || {};
      triggerRef.current = detail.trigger || document.activeElement;
      setTopic(TOPICS.includes(detail.topic) ? detail.topic : TOPICS[0]);
      setSession((count) => count + 1);
      setOpen(true);
    }
    window.addEventListener("vertex:book", onRequest);
    return () => window.removeEventListener("vertex:book", onRequest);
  }, []);

  // Drive the native <dialog>.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("is-locked");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Native close (Escape, close(), backdrop): unlock and restore focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function onClose() {
      setOpen(false);
      document.documentElement.classList.remove("is-locked");
      const trigger = triggerRef.current;
      if (trigger && typeof trigger.focus === "function") {
        trigger.focus({ preventScroll: true });
      }
    }

    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("close", onClose);
      document.documentElement.classList.remove("is-locked");
    };
  }, []);

  function close() {
    setOpen(false);
  }

  function handleBackdrop(event) {
    if (event.target === dialogRef.current) close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="booking"
      aria-labelledby="booking-title"
      onClick={handleBackdrop}
    >
      <div className="booking__panel">
        <header className="booking__head">
          <div>
            <p className="booking__kicker">
              Intro call · 30 minutes · No pitch deck
            </p>
            <h2 className="booking__title" id="booking-title">
              Book an intro call
            </h2>
          </div>
          <button
            type="button"
            className="booking__close"
            onClick={close}
            aria-label="Close booking dialog"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M5 5 L19 19 M19 5 L5 19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        {open ? (
          <BookingForm
            key={session}
            idPrefix="booking"
            initialTopic={topic}
            autoFocus
            onDone={close}
          />
        ) : null}
      </div>
    </dialog>
  );
}
