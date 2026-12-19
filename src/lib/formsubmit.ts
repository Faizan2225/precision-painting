/**
 * Sends a website form to the business inbox through FormSubmit.
 *
 * The first-ever submission to an inbox triggers a one-time activation email;
 * until it is confirmed, nothing is delivered. Throws when no inbox is set or
 * FormSubmit does not confirm delivery, so callers can show an error instead
 * of a false success.
 */
import { BUSINESS } from "@/content/business";

const SUBMIT_TIMEOUT_MS = 15_000;

export type FormFields = Record<string, string>;

export async function sendToInbox(subject: string, fields: FormFields, honeypot: string): Promise<void> {
  if (!BUSINESS.email) throw new Error("No inbox configured for form submissions");
  const response = await fetch(`https://formsubmit.co/ajax/${BUSINESS.email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...fields, _subject: subject, _template: "table", _honey: honeypot }),
    signal: AbortSignal.timeout(SUBMIT_TIMEOUT_MS),
  });
  const result: { success?: string | boolean; message?: string } = await response.json().catch(() => ({}));
  if (!response.ok || String(result.success) !== "true") {
    throw new Error(`Form not delivered (HTTP ${response.status}): ${result.message ?? "no message"}`);
  }
}
