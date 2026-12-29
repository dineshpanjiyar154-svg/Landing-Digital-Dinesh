"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { markLeadSent, sendLead, validateLead, type Lead, type LeadErrors } from "@/lib/lead";
import { ctaText, getWhatsappLink } from "@/lib/site";
import { ctaStyle } from "./CTAButton";
import { FormField } from "./FormField";
import { Horizon } from "./Horizon";
import { Tick } from "./Tick";

const included = [
  "Free 30-minute call",
  "One-to-One Consultation",
  "Customized Strategy for Your Business",
];

function readLead(form: HTMLFormElement): Lead {
  const data = new FormData(form);
  const get = (name: keyof Lead) => String(data.get(name) ?? "").trim();
  return {
    fullName: get("fullName"),
    email: get("email"),
    whatsapp: get("whatsapp"),
    businessName: get("businessName"),
    url: get("url"),
    message: get("message"),
  };
}

export function CTAForm() {
  const router = useRouter();
  const sending = useRef(false);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [sendError, setSendError] = useState("");
  const [whatsapp, setWhatsapp] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const lead = readLead(form);
    const found = validateLead(lead);
    setErrors(found);
    setSendError("");

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const field = form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      field?.focus({ preventScroll: true });
      // Centers the field so its label and error message are both on screen.
      field?.scrollIntoView({ block: "center" });
      return;
    }

    sending.current = true;
    setStatus("sending");
    const botcheck = String(new FormData(form).get("botcheck") ?? "");
    const result = await sendLead(lead, botcheck);

    if (result.ok) {
      markLeadSent();
      router.push("/thank-you");
      return;
    }
    sending.current = false;
    setStatus("idle");
    setSendError(result.error);
    setWhatsapp(
      getWhatsappLink(
        `Hi, I'm ${lead.fullName} from ${lead.businessName}. I'd like to book the Free Digital Marketing Consultation.`,
      ),
    );
  }

  /** Clears a field's error as soon as the visitor fixes it. */
  function handleInput(event: FormEvent<HTMLFormElement>) {
    if (Object.keys(errors).length === 0) return;
    const name = (event.target as HTMLInputElement).name as keyof Lead;
    if (errors[name] && !validateLead(readLead(event.currentTarget))[name]) {
      setErrors(({ [name]: _fixed, ...rest }) => rest);
    }
  }

  return (
    <>
      <Horizon />
      <section
        id="book"
        className="bg-blush px-5 pt-8 pb-20 sm:pt-12 sm:pb-24 short:pt-3"
      >
        <h2 className="text-center text-[clamp(2.25rem,8vw,4rem)] leading-none font-extrabold tracking-[-0.025em] text-ink short:text-3xl">
          Book the <span className="text-brand">Call</span>
        </h2>
        <ul className="mx-auto mt-5 flex w-fit flex-col gap-2 font-medium text-ink lg:flex-row lg:gap-7 short:mt-2 short:gap-0">
          {included.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Tick />
              {item}
            </li>
          ))}
        </ul>

        <form
          noValidate
          onSubmit={handleSubmit}
          onInput={handleInput}
          className="mx-auto mt-8 grid max-w-2xl gap-5 overflow-hidden rounded-3xl border-t-4 border-brand bg-white p-5 shadow-[0_20px_60px_-24px_rgb(204_31_31/0.28)] sm:mt-12 sm:gap-x-6 sm:gap-y-7 sm:grid-cols-2 sm:p-10 short:mt-3 short:p-5"
        >
          <FormField label="Full Name" name="fullName" placeholder="Your full name" autoComplete="name" required error={errors.fullName} />
          <FormField label="Active Email" name="email" type="email" placeholder="name@example.com" autoComplete="email" required error={errors.email} />
          <FormField label="WhatsApp Number" name="whatsapp" type="tel" placeholder="Your WhatsApp number" autoComplete="tel" required error={errors.whatsapp} />
          <FormField label="Business Name" name="businessName" placeholder="Your business name" autoComplete="organization" required error={errors.businessName} />
          <FormField label="Website or Facebook URL" name="url" inputMode="url" placeholder="Website or Facebook link" autoComplete="url" wide />
          <FormField label="Anything You Want to Say" name="message" placeholder="What is your biggest problem with getting customers?" multiline wide />

          {/* Hidden from people. Bots that fill it in are rejected by Web3Forms. */}
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className={`${ctaStyle} w-full`}>
              {status === "sending" ? "Sending…" : ctaText}
            </button>
            <p role="alert" className="text-center text-base font-medium text-brand not-empty:mt-4">
              {sendError}
            </p>
            {sendError && whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-15 items-center justify-center rounded-full bg-whatsapp px-4 py-4 text-lg font-bold text-ink hover:brightness-95"
              >
                Message Us on WhatsApp
              </a>
            )}
            <p className="mt-4 text-center text-base">We respect your privacy. No spam.</p>
          </div>
        </form>
      </section>
    </>
  );
}
