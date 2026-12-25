"use client";

import { useEffect, useRef, useState } from "react";
import {
  TIME_WINDOWS,
  TOPICS,
  buildMailto,
  buildMessage,
  buildSubject,
} from "../lib/booking";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = "We need an email address to reply to.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "That address doesn’t look right — check for typos.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "A sentence or two helps us come prepared.";
  }
  return errors;
}

/**
 * The booking form + composed-message confirmation. Used inside BookingDialog
 * and inline on the Contact page (with a different idPrefix so ids stay unique).
 */
export default function BookingForm({
  idPrefix = "booking",
  initialTopic = TOPICS[0],
  autoFocus = false,
  onDone = null,
}) {
  const [values, setValues] = useState(() => ({
    name: "",
    email: "",
    company: "",
    topic: TOPICS.includes(initialTopic) ? initialTopic : TOPICS[0],
    time: TIME_WINDOWS[0],
    message: "",
  }));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef(null);
  const sentTitleRef = useRef(null);

  const fieldId = (field) => `${idPrefix}-${field}`;

  useEffect(() => {
    if (autoFocus) {
      requestAnimationFrame(() => nameRef.current?.focus());
    }
  }, [autoFocus]);

  // Move focus to the confirmation heading once the message is composed.
  useEffect(() => {
    if (sent && sentTitleRef.current) sentTitleRef.current.focus();
  }, [sent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = ["name", "email", "message"].find(
      (key) => nextErrors[key]
    );
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setSent({
      mailto: buildMailto(values),
      subject: buildSubject(values),
      message: buildMessage(values),
    });
    setCopied(false);
  }

  function editDetails() {
    setSent(null);
    requestAnimationFrame(() => nameRef.current?.focus());
  }

  async function copyMessage() {
    if (!sent) return;
    const text = `Subject: ${sent.subject}\n\n${sent.message}`;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      try {
        const holder = document.createElement("textarea");
        holder.value = text;
        holder.setAttribute("readonly", "");
        holder.style.position = "fixed";
        holder.style.opacity = "0";
        (document.querySelector(".booking[open]") || document.body).appendChild(
          holder
        );
        holder.select();
        ok = document.execCommand("copy");
        holder.remove();
      } catch {
        ok = false;
      }
    }
    setCopied(ok);
  }

  const describedBy = (field) =>
    errors[field] ? `${fieldId(field)}-error` : undefined;

  if (sent) {
    return (
      <div className="booking__sent" role="status">
        <h3 className="booking__sent-title" ref={sentTitleRef} tabIndex={-1}>
          Ready to send
        </h3>
        <p className="booking__lead">
          Your message is composed. Open your email app to send it to us, or
          copy it into a new email.
        </p>

        <pre className="booking__summary" aria-label="Message preview">
          {`Subject: ${sent.subject}\n\n${sent.message}`}
        </pre>

        <p className="booking__hint">
          Nothing happens when you click? Copy the message, then paste it into
          a new email to us.
        </p>

        <div className="booking__actions">
          <a className="btn btn--ink" href={sent.mailto}>
            Open email app
          </a>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={copyMessage}
          >
            {copied ? "Copied to clipboard" : "Copy message"}
          </button>
          <button
            type="button"
            className="booking__linkbtn"
            onClick={editDetails}
          >
            Edit details
          </button>
        </div>

        {onDone ? (
          <div className="booking__sent-foot">
            <button type="button" className="booking__linkbtn" onClick={onDone}>
              Done — close
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form className="booking__form" onSubmit={handleSubmit} noValidate>
      <div className="booking__grid">
        <div className="field">
          <label htmlFor={fieldId("name")}>Name</label>
          <input
            ref={nameRef}
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={describedBy("name")}
          />
          {errors.name ? (
            <p className="field__error" id={`${fieldId("name")}-error`}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={fieldId("email")}>Work email</label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={describedBy("email")}
          />
          {errors.email ? (
            <p className="field__error" id={`${fieldId("email")}-error`}>
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={fieldId("company")}>
            Company <span className="field__optional">(optional)</span>
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Where you work"
            value={values.company}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor={fieldId("time")}>Preferred time</label>
          <select
            id={fieldId("time")}
            name="time"
            value={values.time}
            onChange={handleChange}
          >
            {TIME_WINDOWS.map((window) => (
              <option key={window} value={window}>
                {window}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor={fieldId("topic")}>What do you need help with?</label>
          <select
            id={fieldId("topic")}
            name="topic"
            value={values.topic}
            onChange={handleChange}
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor={fieldId("message")}>What’s stuck?</label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={4}
            placeholder="A sentence or two about the product, the deadline, or the thing that keeps breaking."
            value={values.message}
            onChange={handleChange}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={describedBy("message")}
          />
          {errors.message ? (
            <p className="field__error" id={`${fieldId("message")}-error`}>
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="booking__foot">
        <button type="submit" className="btn btn--ink">
          Compose my request
        </button>
        <p className="booking__fineprint">
          Nothing is sent from this page. Next, you’ll send the composed message
          from your own email app.
        </p>
      </div>
    </form>
  );
}
