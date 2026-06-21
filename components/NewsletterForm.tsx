"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Submitting...");
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const payload = await response.json();
    setMessage(payload.message || "Subscription request received.");
    if (response.ok) setEmail("");
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">Get clear physics explainers in your inbox</label>
      <div>
        <Mail aria-hidden="true" />
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="reader@example.com"
          pattern="^[^@\s]+@[^@\s]+\.[^@\s]+$"
          required
        />
        <button type="submit">Join</button>
      </div>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
