"use client";

import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState("");

  return (
    <form
      className={`newsletter-form ${compact ? "compact" : ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("Saved locally for prototype review. Connect CRM before launch.");
      }}
    >
      <label>
        Email
        <input required type="email" placeholder="you@example.com" />
      </label>
      <label>
        Country
        <input required type="text" placeholder="Country" />
      </label>
      <label>
        System interest
        <select defaultValue="">
          <option value="" disabled>
            Choose a system
          </option>
          <option>Vitora Ready</option>
          <option>Daily Foundation</option>
          <option>Women&apos;s Metabolic Hormone Rhythm</option>
          <option>Vitora Shilajit</option>
        </select>
      </label>
      <button className="btn btn-primary" type="submit">
        Join the early list
      </button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}

export function ContactForm() {
  const [message, setMessage] = useState("");
  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("Message captured for prototype review. Connect support inbox before launch.");
      }}
    >
      <label>
        Name
        <input required type="text" />
      </label>
      <label>
        Email
        <input required type="email" />
      </label>
      <label>
        Topic
        <select defaultValue="Product information">
          <option>Product information</option>
          <option>Wholesale or distribution</option>
          <option>Press</option>
          <option>Support</option>
        </select>
      </label>
      <label>
        Message
        <textarea required rows={5} />
      </label>
      <button className="btn btn-dark" type="submit">
        Send message
      </button>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
