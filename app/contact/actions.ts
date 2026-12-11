"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";

export type ContactResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContact(input: unknown): Promise<ContactResult> {
  // Honeypot: pretend success for bots so they don't retry
  if (typeof input === "object" && input !== null && "fax" in input && (input as { fax?: string }).fax) {
    return { ok: true };
  }

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }
  const data = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL");
    return { ok: false, error: "not_configured" };
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Brand", data.brand],
    ["Website / Instagram", data.website || "—"],
    ["Country", data.country],
    ["Services", data.services.join(", ")],
    ["Monthly budget", data.budget],
    ["Message", data.message || "—"],
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New enquiry: ${data.brand} (${data.country}, ${data.budget})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:sans-serif">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 16px 6px 0;color:#6b6b6b;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table>`,
    });
    if (error) {
      console.error("[contact] Resend error", error);
      return { ok: false, error: "send_failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] Unexpected error", err);
    return { ok: false, error: "send_failed" };
  }
}
