"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Copy } from "lucide-react";
import { enquiry, selection, todayInIndia, whatsappLink } from "@/lib/enquiry";
import { events, packages, rupees } from "@/lib/studio";

export function Booking({ number }: { number: string }) {
  const params = useSearchParams();
  const defaults = selection(params.get("event"), params.get("package"));
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const message = enquiry(new FormData(e.currentTarget));
      const url = whatsappLink(number, message);
      if (url) window.location.assign(url);
      else {
        setDraft(message);
        requestAnimationFrame(() => result.current?.focus());
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please check your details.");
      requestAnimationFrame(() => feedback.current?.focus());
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setError("Select the enquiry below and copy it manually.");
    }
  }

  return (
    <form
      className="booking-form"
      onSubmit={submit}
      key={params.toString()}
      onChange={() => {
        setError("");
        setDraft("");
        setCopied(false);
      }}
    >
      <label>
        Full name
        <input name="name" required autoComplete="name" minLength={2} maxLength={80} />
      </label>
      <label>
        Phone number
        <input name="phone" required type="tel" autoComplete="tel" maxLength={22} />
      </label>
      <label>
        Email address
        <input name="email" required type="email" autoComplete="email" maxLength={120} />
      </label>
      <label>
        Event type
        <select name="event" required defaultValue={defaults.eventId}>
          <option value="" disabled>
            Select an event
          </option>
          {events.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Selected package
        <select name="package" defaultValue={defaults.packageId}>
          <option value="">No package selected</option>
          {packages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} · {rupees(p.price)}
            </option>
          ))}
        </select>
      </label>
      <label>
        Event date
        <input name="date" type="date" required min={todayInIndia()} max="9999-12-31" />
      </label>
      <label className="full">
        Event location
        <input name="location" required placeholder="City and venue" maxLength={140} />
      </label>
      <label className="full">
        Additional requirements (optional)
        <textarea
          rows={4}
          name="notes"
          maxLength={650}
          placeholder="Tell us about the ceremonies, timing or shots you have in mind."
        />
      </label>
      <p className="full">
        {number
          ? "Review and send your enquiry in WhatsApp. Your date is subject to studio confirmation."
          : "WhatsApp enquiries are not connected yet. Prepare a copy of your enquiry here. No message will be sent or date reserved."}
      </p>
      {error && (
        <p className="full error" role="alert" tabIndex={-1} ref={feedback}>
          {error}
        </p>
      )}
      <button type="submit" className="btn full">
        {number ? "Continue to WhatsApp" : "Prepare Enquiry"} <ArrowRight />
      </button>
      {draft && (
        <div className="draft full" role="status" tabIndex={-1} ref={result}>
          <p>{draft}</p>
          <button type="button" className="text-link" onClick={copy}>
            <Copy />
            {copied ? "Copied" : "Copy enquiry"}
          </button>
        </div>
      )}
    </form>
  );
}
