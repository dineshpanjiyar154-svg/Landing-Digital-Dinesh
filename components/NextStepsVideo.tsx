"use client";

import { useRef, useState } from "react";
import { getVimeoEmbed } from "@/lib/site";

const frame = "video-frame mx-auto mt-10 max-w-3xl rounded-3xl p-1.5 sm:max-w-[clamp(28rem,calc((100svh-35rem)*1.78),48rem)] sm:p-2";
const screen = "relative aspect-video overflow-hidden rounded-[1.125rem] bg-ink sm:rounded-2xl";

/**
 * Plays your Vimeo video once vimeoUrl is set in lib/site.ts.
 * Until then, it plays the temporary video in public/next-steps.mp4.
 */
export function NextStepsVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const vimeo = getVimeoEmbed();

  if (vimeo) {
    return (
      <div className={frame}>
        <div className={screen}>
          <iframe
            src={vimeo}
            title="What happens next"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={frame}>
      <div className={screen}>
        <video
          ref={video}
          src="/next-steps.mp4"
          poster="/next-steps.jpg"
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          onPlay={() => setStarted(true)}
          aria-label="What happens next. Silent 1-minute video. Step 1: message us on WhatsApp so we can plan your call. Step 2: join your free 30-minute, one-to-one call to see what to fix first and how AI can help. Step 3: get your strategy."
          className="size-full"
        />
        {!started && (
          <button
            type="button"
            aria-label="Play video: What happens next"
            onClick={() => {
              video.current?.play().catch(() => setStarted(true));
              video.current?.focus();
            }}
            className="group absolute inset-0 cursor-pointer focus-visible:-outline-offset-4"
          >
            <span className="absolute top-[76%] left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:scale-110 sm:size-20">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 size-7 fill-current sm:size-9">
                <path d="M6 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 6 3.5Z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
