"use client";

import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState("");

  return (
    <form
      className={`newsletter-form ${compact ? "compact" : ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        setMessage("Welcome to Vitora. Watch your inbox for new routines and product stories.");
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
          <option>Daily Core</option>
          <option>Women&apos;s Metabolic Hormone Rhythm</option>
          <option>Vitora Shilajit</option>
        </select>
      </label>
      <button className="btn btn-primary" type="submit">
        Join Vitora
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
        setMessage("Thank you. The Vitora team will respond using the email you provided.");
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
