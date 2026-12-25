export const CONTACT_EMAIL = "hello@vertex.studio";

export const TOPICS = [
  "Not sure yet",
  "Product engineering",
  "Platform modernisation",
  "Cloud and reliability",
];

export const TIME_WINDOWS = [
  "This week",
  "Next week",
  "Flexible — suggest a time",
];

/** Ask the BookingDialog (mounted once in page.js) to open. */
export function openBooking(detail = {}) {
  window.dispatchEvent(new CustomEvent("vertex:book", { detail }));
}

function clean(values) {
  return {
    name: String(values.name || "").trim(),
    email: String(values.email || "").trim(),
    company: String(values.company || "").trim(),
    topic: String(values.topic || TOPICS[0]),
    time: String(values.time || TIME_WINDOWS[0]),
    message: String(values.message || "").trim(),
  };
}

export function buildSubject(values) {
  const v = clean(values);
  return `Intro call — ${v.name}${v.company ? ` (${v.company})` : ""}`;
}

export function buildMessage(values) {
  const v = clean(values);
  const lines = [`Name: ${v.name}`, `Email: ${v.email}`];
  if (v.company) lines.push(`Company: ${v.company}`);
  lines.push(
    `Topic: ${v.topic}`,
    `Preferred time: ${v.time}`,
    "",
    "What's stuck:",
    v.message
  );
  return lines.join("\n");
}

export function buildMailto(values) {
  const subject = encodeURIComponent(buildSubject(values));
  const body = encodeURIComponent(buildMessage(values));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
