import { ctaText } from "@/lib/site";

export const ctaStyle =
  "inline-flex min-h-15 items-center justify-center rounded-full bg-brand bg-linear-to-b from-[#d92d2d] to-[#c21d1d] px-4 py-4 text-center text-lg font-bold text-white sm:px-8 shadow-[0_10px_24px_-12px_rgb(204_31_31/0.45)] transition-[box-shadow,filter] duration-300 hover:shadow-[0_14px_30px_-12px_rgb(204_31_31/0.6)] hover:brightness-90 active:brightness-85 disabled:cursor-wait disabled:brightness-75";

/** Scrolls to the form. Used everywhere except the form's own submit button. */
export function CTAButton({ href = "#book", className = "" }: { href?: string; className?: string }) {
  return (
    <a href={href} className={`${ctaStyle} ${className}`}>
      {ctaText}
    </a>
  );
}
