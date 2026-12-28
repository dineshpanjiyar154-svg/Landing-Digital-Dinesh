import { settings } from "./site";

export type Lead = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  url: string;
  message: string;
};

export type LeadErrors = Partial<Record<keyof Lead, string>>;

export function validateLead(lead: Lead): LeadErrors {
  const errors: LeadErrors = {};

  if (!lead.fullName) errors.fullName = "Enter your full name.";

  if (!lead.email) errors.email = "Enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email))
    errors.email = "Enter a valid email, like name@example.com.";

  const digits = lead.whatsapp.replace(/\D/g, "");
  if (!lead.whatsapp) errors.whatsapp = "Enter your WhatsApp number.";
  else if (!/^[+\d\s().-]+$/.test(lead.whatsapp) || digits.length < 7 || digits.length > 15)
    errors.whatsapp = "Enter a valid number, using digits only.";

  if (!lead.businessName) errors.businessName = "Enter your business name.";

  return errors;
}

export type SendResult = { ok: true } | { ok: false; error: string };

/** Sends the lead by email. Returns ok only when FormSubmit confirms it. */
export async function sendLead(lead: Lead, honeypot: string): Promise<SendResult> {
  if (!settings.formSubmitId) {
    return {
      ok: false,
      error: "This form isn't connected yet, so your details were not sent.",
    };
  }

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(settings.formSubmitId)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New consultation request: ${lead.businessName}`,
          _template: "table",
          _honey: honeypot,
          "Full Name": lead.fullName,
          email: lead.email,
          "WhatsApp Number": lead.whatsapp,
          "Business Name": lead.businessName,
          "Website or Facebook URL": lead.url || "Not provided",
          "Anything You Want to Say": lead.message || "Not provided",
        }),
        signal: AbortSignal.timeout(20_000),
      },
    );
    const data: { success?: string | boolean; message?: string } = await response.json();
    if (response.ok && String(data.success) === "true") return { ok: true };
    console.error("FormSubmit did not accept the lead:", data.message ?? response.status);
  } catch (error) {
    console.error("Could not reach FormSubmit:", error);
  }

  return {
    ok: false,
    error:
      "We couldn't confirm that your details were sent. Check your connection and try again.",
  };
}

/**
 * Remembers a confirmed submission, so /thank-you never congratulates
 * someone who opened the link without sending the form.
 */
const KEY = "lead-sent";
let sentInThisTab = false;

export function markLeadSent() {
  sentInThisTab = true;
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    // Storage can be blocked. The in-memory flag still covers this visit.
  }
}

export function wasLeadSent(): boolean {
  if (sentInThisTab) return true;
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}
