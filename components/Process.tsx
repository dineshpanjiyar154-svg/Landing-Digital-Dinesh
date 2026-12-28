import { Swoosh } from "./Swoosh";

const steps = [
  { title: "Fill Out the Form", text: "Tell us about your business and your main problem." },
  { title: "Join Your Free Call", text: "Talk one-to-one for 30 minutes about what isn’t working." },
  { title: "Get Your Strategy", text: "See what to fix and how AI can help." },
];

export function Process() {
  return (
    <section className="bg-mist px-5 py-16 sm:py-28">
      <h2 className="text-center text-[clamp(1.9rem,6vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.02em]">
        Consultation Process
      </h2>
      <div className="mx-auto mt-10 max-w-5xl sm:mt-14">
        <Swoosh className="hidden h-12 w-full md:block" />
        <ol className="grid gap-10 md:mt-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="mx-auto max-w-xs text-center">
              <p className="font-display text-xl font-bold text-brand">Step {index + 1}</p>
              <h3 className="mt-1 text-2xl font-bold tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-2 text-pretty">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
