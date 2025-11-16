"use client";

import { FormEvent, useState } from "react";
import { RatingGroup } from "./RatingGroup";

type SubmissionState = "idle" | "submitting" | "success" | "error";

export function FeedbackForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [serviceArea, setServiceArea] = useState("digital-services");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(4);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) {
      setSubmissionState("error");
      return;
    }

    setSubmissionState("submitting");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName,
          email,
          serviceArea,
          message,
          rating,
          newsletterOptIn
        })
      });

      if (!res.ok) {
        throw new Error("Failed request");
      }

      setSubmissionState("success");
      setMessage("");
    } catch (error) {
      console.error(error);
      setSubmissionState("error");
    }
  };

  return (
    <section className="card">
      <header className="card__header">
        <h2>Share your experience</h2>
        <p>
          Tell us how city services are working for you. Your insight guides the improvements that matter.
        </p>
      </header>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form__grid">
          <label className="form__field">
            <span className="form__label">Full name (optional)</span>
            <input
              type="text"
              name="fullName"
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />
          </label>

          <label className="form__field">
            <span className="form__label">Email address (optional)</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
        </div>

        <label className="form__field">
          <span className="form__label">Service area</span>
          <select value={serviceArea} onChange={(event) => setServiceArea(event.target.value)}>
            <option value="digital-services">Digital Services</option>
            <option value="public-safety">Public Safety</option>
            <option value="community-programs">Community Programs</option>
            <option value="transportation">Transportation</option>
            <option value="other">Other</option>
          </select>
        </label>

        <fieldset className="form__field">
          <legend className="form__label">Rate the service</legend>
          <RatingGroup value={rating} onChange={setRating} />
          <p className="form__hint" role="status">
            {rating <= 2 && "We will triage critical issues within 48 hours."}
            {rating === 3 && "Your feedback keeps us on track. Thank you."}
            {rating >= 4 && "Great to hear! Tell us what worked well below."}
          </p>
        </fieldset>

        <label className="form__field">
          <span className="form__label">Share your feedback</span>
          <textarea
            name="message"
            rows={5}
            required
            placeholder="Detail the experience, what helped or what needs attention."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>

        <label className="form__checkbox">
          <input
            type="checkbox"
            checked={newsletterOptIn}
            onChange={(event) => setNewsletterOptIn(event.target.checked)}
          />
          <span>
            Email me quarterly insights and progress updates on the improvements that we build together.
          </span>
        </label>

        <button type="submit" className="primary-button" disabled={submissionState === "submitting"}>
          {submissionState === "submitting" ? "Sending..." : "Submit feedback"}
        </button>

        {submissionState === "success" && (
          <p className="form__status form__status--success" role="status">
            Thank you. Your perspective is now with the city improvement team.
          </p>
        )}
        {submissionState === "error" && (
          <p className="form__status form__status--error" role="status">
            We could not send your feedback right now. Please verify your message and try again.
          </p>
        )}
      </form>
    </section>
  );
}
