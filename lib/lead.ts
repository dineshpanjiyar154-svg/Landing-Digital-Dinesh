import { brand, settings } from "./site";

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

/** Sends the lead by email. Returns ok only when Web3Forms confirms it. */
export async function sendLead(lead: Lead, botcheck: string): Promise<SendResult> {
  if (!settings.web3FormsKey) {
    return {
      ok: false,
      error: "This form isn't connected yet, so your details were not sent.",
    };
  }

  const body = new FormData();
  body.set("access_key", settings.web3FormsKey);
  body.set("subject", `New consultation request: ${lead.businessName}`);
  body.set("from_name", brand);
  if (botcheck) body.set("botcheck", botcheck);
  body.set("Full Name", lead.fullName);
  body.set("email", lead.email);
  body.set("WhatsApp Number", lead.whatsapp);
  body.set("Business Name", lead.businessName);
  body.set("Website or Facebook URL", lead.url || "Not provided");
  body.set("Anything You Want to Say", lead.message || "Not provided");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(20_000),
    });
    const data: { success?: boolean; message?: string } = await response.json();
    if (response.ok && data.success === true) return { ok: true };
    console.error("Web3Forms did not accept the lead:", data.message ?? response.status);
  } catch (error) {
    console.error("Could not reach Web3Forms:", error);
  }

  return { ok: false, error: "We couldn't confirm that your details were sent. Please try again." };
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
