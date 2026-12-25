"use client";

import { openBooking } from "../lib/booking";

/**
 * Opens the booking dialog. Pass `topic` to preselect a service in the form.
 */
export default function BookCallButton({
  className = "btn btn--ink",
  topic,
  onClick,
  children = "Book an intro call",
}) {
  function handleClick(event) {
    openBooking({ topic, trigger: event.currentTarget });
    if (onClick) onClick(event);
  }

  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
