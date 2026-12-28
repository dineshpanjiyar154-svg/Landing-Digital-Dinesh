/**
 * FILL IN THESE THREE LINES BEFORE RUNNING ADS.
 * Leave a value as "" until you have the real one. Do not use fake values.
 */
export const settings = {
  /**
   * Where leads are sent: your email, or (better) the random string that
   * FormSubmit gives you after activation, which keeps your email private.
   */
  formSubmitId: "info@dineshpanjiyar.com.np",
  /** Country code and number, e.g. "977XXXXXXXXXX" */
  whatsappNumber: "+971521082906",
  /**
   * The normal link from Vimeo, e.g. "https://vimeo.com/<video id>".
   * While this is "", the temporary video in public/next-steps.mp4 plays.
   */
  vimeoUrl: "",
};

export const brand = "Digital Dinesh";
export const ctaText = "Book Free Consultation";

export const whatsappMessage =
  "Hi, I just submitted the form for the Free Digital Marketing Consultation. I'd like to know the next steps.";

export function getWhatsappLink(): string | null {
  const digits = settings.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage)}`;
}

/** Supports public links, unlisted links (vimeo.com/id/hash) and player links. */
export function getVimeoEmbed(): string | null {
  const match = settings.vimeoUrl.match(
    /vimeo\.com\/(?:.*\/)?(\d+)(?:\/([0-9a-f]+))?/i,
  );
  if (!match) return null;
  const hash = match[2] ?? settings.vimeoUrl.match(/[?&]h=([0-9a-f]+)/i)?.[1];
  const params = new URLSearchParams({ autoplay: "0", dnt: "1" });
  if (hash) params.set("h", hash);
  return `https://player.vimeo.com/video/${match[1]}?${params}`;
}
