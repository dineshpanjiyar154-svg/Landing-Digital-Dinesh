"use client";

import { useSyncExternalStore } from "react";
import { wasLeadSent } from "@/lib/lead";
import { getWhatsappLink } from "@/lib/site";
import { BlackBar } from "./BlackBar";
import { CTAButton } from "./CTAButton";
import { Horizon } from "./Horizon";
import { NextStepsVideo } from "./NextStepsVideo";
import { Swoosh } from "./Swoosh";

const isDev = process.env.NODE_ENV === "development";
const subscribe = () => () => {};

export function ThankYou() {
  const sent = useSyncExternalStore(subscribe, wasLeadSent, () => null);
  const whatsapp = getWhatsappLink();

  if (sent === null) return null;

  if (!sent) {
    return (
      <section className="px-5 py-12 text-center sm:py-24">
        <h1 className="text-[clamp(2.1rem,8vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.025em]">
          We don&rsquo;t have your details yet
        </h1>
        <p className="mt-5 sm:text-xl">Fill out the form to book your free call.</p>
        <CTAButton href="/#book" className="mt-8" />
      </section>
    );
  }

  return (
    <section className="flex flex-1 flex-col bg-[radial-gradient(75%_55%_at_50%_100%,rgb(204_31_31/0.07),transparent)] text-center">
      <div className="px-5 pt-8 pb-24 sm:pt-6">
        <h1 className="text-[clamp(2.4rem,11vw,6rem)] leading-none font-extrabold tracking-[-0.03em]">
          <span className="relative inline-block pb-[0.24em]">
            Congratulations!
            <Swoosh className="swoosh-draw absolute bottom-0 left-0 h-[0.18em] w-full" />
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-xl text-pretty text-ink sm:text-2xl">
          We&rsquo;ve received your details. Next: watch the short video below{whatsapp && ", then message us on WhatsApp"}.
        </p>

        <NextStepsVideo />

        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-button mt-10 inline-flex min-h-17 w-full max-w-sm items-center justify-center gap-3 rounded-full px-3 py-3 text-lg font-bold whitespace-nowrap text-ink max-[359px]:gap-2 max-[359px]:text-base sm:w-auto sm:pr-9 sm:pl-5 sm:text-xl"
          >
            <span className="flex size-11 max-[359px]:size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_3px_0_rgb(11_107_49/0.55)]">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-[#0f8a3f]">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3l-.5-.6Z" />
              </svg>
            </span>
            Message Us on WhatsApp
          </a>
        ) : (
          isDev && (
            <SetupNote className="max-w-sm py-4">
              WhatsApp button goes here. Add whatsappNumber in lib/site.ts.
            </SetupNote>
          )
        )}
      </div>
      <div className="mt-auto">
        <Horizon />
        <div className="h-12 bg-blush" />
        <BlackBar />
      </div>
    </section>
  );
}

/** Shown only with `npm run dev`, never on the live site. */
function SetupNote({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div
      className={`mx-auto mt-10 flex items-center justify-center rounded-3xl border-2 border-dashed border-field px-6 text-base ${className}`}
    >
      {children}
    </div>
  );
}
