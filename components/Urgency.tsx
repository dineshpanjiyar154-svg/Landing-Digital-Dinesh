import { CTAButton } from "./CTAButton";

export function Urgency() {
  return (
    <section className="px-5 py-16 text-center sm:py-28">
      <h2 className="mx-auto max-w-3xl text-[clamp(1.75rem,6vw,3.25rem)] leading-[1.1] font-bold tracking-[-0.02em]">
        Every message you don&rsquo;t follow up could be{" "}
        <span className="text-brand">a customer you lose.</span>
      </h2>
      <p className="mt-4 sm:text-xl">Book your free call today.</p>
      <CTAButton className="mt-7 w-full max-w-sm sm:w-auto" />
    </section>
  );
}
