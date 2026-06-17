"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subscribers = JSON.parse(localStorage.getItem("physiquest-newsletter") || "[]");
    localStorage.setItem(
      "physiquest-newsletter",
      JSON.stringify(Array.from(new Set([...subscribers, email])))
    );
    setEmail("");
    setMessage("You are on the PhysiQuest reading list.");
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
          required
        />
        <button type="submit">Join</button>
      </div>
      {message ? <p role="status">{message}</p> : null}
    </form>
  );
}
