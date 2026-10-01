"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, TriangleAlert } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export default function RsvpForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      attending: data.get("attending") as "yes" | "no" | null,
      guests: String(data.get("guests") || "1"),
      note: String(data.get("note") || ""),
      company: String(data.get("company") || ""),
    };

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result?.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="corners bg-paper-soft/40 shadow-sage px-8 py-16 text-center"
      >
        <div className="w-14 h-14 rounded-full border border-sage flex items-center justify-center mx-auto mb-6">
          <Check className="text-sage" />
        </div>
        <h3 className="font-display text-3xl text-ink mb-3">
          {attending === "no" ? "We'll miss you" : "You're on the list"}
        </h3>
        <p className="text-ink-dim max-w-sm mx-auto">
          {attending === "no"
            ? "Thank you for letting us know — we'll be thinking of you."
            : "Thank you for your response. We can't wait to celebrate with you."}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Honeypot field — hidden from real visitors via CSS, not display:none
          (which some bots skip when filling forms). */}
      <div className="absolute w-px h-px overflow-hidden -m-px" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className="eyebrow block mb-3">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          required
          type="text"
          className="w-full bg-transparent border-b border-line focus:border-sage outline-none py-3 text-ink placeholder:text-ink-dim/60 transition-colors"
          placeholder="Jordan Avery"
        />
      </div>

      <div>
        <label htmlFor="email" className="eyebrow block mb-3">
          Email
        </label>
        <input
          id="email"
          name="email"
          required
          type="email"
          className="w-full bg-transparent border-b border-line focus:border-sage outline-none py-3 text-ink placeholder:text-ink-dim/60 transition-colors"
          placeholder="you@example.com"
        />
      </div>

      <fieldset>
        <legend className="eyebrow mb-3">Will you be attending?</legend>
        <div className="grid grid-cols-2 gap-4">
          {(["yes", "no"] as const).map((value) => (
            <label
              key={value}
              className={`cursor-pointer border px-6 py-4 text-center transition-colors ${
                attending === value
                  ? "border-sage text-sage bg-sage/5"
                  : "border-line text-ink-dim hover:border-ink-dim"
              }`}
            >
              <input
                type="radio"
                name="attending"
                value={value}
                required
                className="sr-only"
                onChange={() => setAttending(value)}
              />
              {value === "yes" ? "Joyfully Accepts" : "Regretfully Declines"}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="guests" className="eyebrow block mb-3">
          Number of Guests (including you)
        </label>
        <input
          id="guests"
          name="guests"
          type="number"
          min={1}
          max={6}
          defaultValue={1}
          className="w-full bg-transparent border-b border-line focus:border-sage outline-none py-3 text-ink transition-colors"
        />
      </div>

      <div>
        <label htmlFor="note" className="eyebrow block mb-3">
          Dietary Notes or Message (optional)
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          className="w-full bg-transparent border-b border-line focus:border-sage outline-none py-3 text-ink placeholder:text-ink-dim/60 transition-colors resize-none"
          placeholder="Allergies, song requests, well wishes..."
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-3 border border-sage-soft/60 bg-paper-soft/50 px-5 py-4 text-sm text-ink-dim">
          <TriangleAlert size={16} className="text-sage shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-4 border border-sage text-sage py-4 eyebrow hover:bg-sage-deep hover:!text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
      >
        {status === "submitting" && <Loader2 size={14} className="animate-spin" />}
        {status === "submitting" ? "Sending…" : "Send RSVP"}
      </button>
    </form>
  );
}
