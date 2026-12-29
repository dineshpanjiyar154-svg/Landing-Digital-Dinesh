import { CTAButton } from "./CTAButton";
import { Horizon } from "./Horizon";
import { LostChat } from "./LostChat";
import { Swoosh } from "./Swoosh";
import { Tick } from "./Tick";

const facts = ["Free", "30 minutes", "One-to-one"];

export function Hero() {
  return (
    <section className="bg-[radial-gradient(75%_55%_at_50%_100%,rgb(204_31_31/0.07),transparent)] text-center">
      <div className="px-5 pt-2 pb-12 sm:pt-4 short:pt-1">
        <LostChat />
        <h1 className="mx-auto mt-5 max-w-5xl font-bold short:mt-0">
          <span className="block text-[clamp(2.1rem,min(11.6vw,6.4svh),3.6rem)] leading-none tracking-[-0.03em] sm:text-[min(9.4vw,10.5svh,5.5rem)] short:text-[2.1rem]">
            <span className="block">People Message You.</span>{" "}
            <span className="relative inline-block pb-[0.22em] text-brand">
              Why Don&rsquo;t They Buy?
              <Swoosh className="swoosh-draw absolute bottom-0 left-0 h-[0.18em] w-full" />
            </span>
          </span>
          <span className="mt-4 block text-[clamp(1.3rem,4.6vw,2.1rem)] leading-tight tracking-[-0.01em] sm:mt-5 short:mt-2 short:text-xl">
            Find out on a free 30-minute call.
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty sm:text-xl short:mt-1 short:text-base">
          See what&rsquo;s stopping them, and how modern AI can help you turn them into repeat customers.
        </p>
        <CTAButton className="mt-6 w-full max-w-sm sm:mt-7 sm:w-auto sm:px-12 sm:text-xl short:mt-3" />
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 text-base font-semibold text-ink max-[350px]:gap-x-2.5 max-[350px]:text-sm">
          {facts.map((fact) => (
            <li key={fact} className="flex items-center gap-1.5">
              <Tick />
              {fact}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-2 max-w-md text-base text-pretty">For small and medium businesses.</p>
      </div>
      <Horizon />
    </section>
  );
}
