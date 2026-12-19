"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { BUSINESS } from "@/content/business";
import { SERVICES } from "@/content/services";
import { sendToInbox } from "@/lib/formsubmit";

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), "Handyman / Repairs", "Other"];
const inputClass =
  "w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:border-brand-400 focus:bg-white";

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-ink-800 mb-2">
        {label} {required && <span className="text-brand-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [service, setService] = useState(defaultService ?? SERVICE_OPTIONS[1]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setStatus("sending");
    try {
      await sendToInbox(
        `New quote request: ${service}`,
        {
          Name: value("name"),
          Phone: value("phone"),
          Email: value("email"),
          Address: value("address"),
          Service: service,
          Details: value("message"),
          Page: window.location.href,
        },
        value("_honey"),
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center text-center py-12 animate-scale-in" role="status">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600">
          <CircleCheck className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold">Request received!</h3>
        <p className="mt-3 text-ink-600 max-w-sm">
          Thanks for reaching out. We&apos;ll call you soon to schedule your free estimate.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <>
      <h3 className="font-display text-2xl font-semibold">Request your free quote</h3>
      <p className="mt-2 text-sm text-ink-500">Fill out the form and we&apos;ll be in touch soon.</p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name" name="name" placeholder="Jane Doe" required autoComplete="name" />
          <Field label="Phone" name="phone" type="tel" placeholder="(239) 555-0123" required autoComplete="tel" />
        </div>
        <Field label="Email" name="email" type="email" placeholder="jane@email.com" required autoComplete="email" />
        <Field label="Address" name="address" placeholder="123 Main St, Fort Myers FL" autoComplete="street-address" />
        <fieldset>
          <legend className="block text-sm font-semibold text-ink-800 mb-2">Service needed</legend>
          <div className="flex flex-wrap gap-2">
            {SERVICE_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setService(option)}
                aria-pressed={service === option}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  service === option ? "bg-ink-900 text-ink-50" : "bg-ink-100 text-ink-600 hover:bg-ink-200"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-ink-800 mb-2">
            Project details
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Tell us about the rooms, timeline, or any questions you have..."
            className={inputClass}
          />
        </div>
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full text-base py-3.5 group disabled:opacity-70">
          {status === "sending" ? "Sending..." : "Get My Free Quote"}
          <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
        {status === "error" ? (
          <p className="text-center text-sm font-medium text-brand-700" role="alert">
            Sorry, your request didn&apos;t go through. Please call us at{" "}
            <a href={`tel:${BUSINESS.phone.e164}`} className="underline">
              {BUSINESS.phone.display}
            </a>
            .
          </p>
        ) : (
          <p className="text-center text-xs text-ink-400">No obligation. Free estimates.</p>
        )}
      </form>
    </>
  );
}
