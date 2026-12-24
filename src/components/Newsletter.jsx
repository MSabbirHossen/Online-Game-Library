import { useState } from "react";
import { Link } from "react-router";

const formId = import.meta.env.VITE_FORMSPREE_ID;

/** Only appears once a real sign-up form is configured, so no address is ever dropped. */
export default function Newsletter() {
  const [status, setStatus] = useState("idle");
  if (!formId) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Sign-up failed: ${response.status}`);
      form.reset();
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="wrap mt-16" aria-labelledby="newsletter">
      <h2 id="newsletter" className="heading text-3xl">
        Hear about new additions
      </h2>
      <form onSubmit={handleSubmit} className="mt-4 max-w-xl">
        <label htmlFor="newsletter-email" className="font-semibold">
          Email
        </label>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row">
          <input
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field"
          />
          <button type="submit" disabled={status === "sending"} className="btn btn-primary shrink-0">
            {status === "sending" ? "Signing up…" : "Sign up"}
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">
          Used only for these emails. <Link to="/privacy" className="link">Privacy</Link>
        </p>
        <p role="status" className="mt-2 font-semibold">
          {status === "done" && "You're signed up."}
          {status === "failed" && "That didn't go through. Try again in a moment."}
        </p>
      </form>
    </section>
  );
}
