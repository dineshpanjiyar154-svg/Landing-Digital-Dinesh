const benefits = [
  { title: "Find the problem", text: "See what may be stopping people from buying." },
  { title: "Know what to fix first", text: "Stop guessing about your next step." },
  { title: "Use AI with a purpose", text: "Learn where it can help your business." },
  { title: "Focus on repeat customers", text: "Get ideas to bring buyers back." },
  { title: "Leave with direction", text: "Get a strategy made for your business." },
];

export function Benefits() {
  return (
    <section className="px-5 py-16 sm:py-28">
      <h2 className="mx-auto max-w-2xl text-center text-[clamp(1.9rem,6vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.02em]">
        How You <span className="text-brand">Benefit</span> From This Consultation
      </h2>
      <ul className="mx-auto mt-8 max-w-4xl divide-y divide-line sm:mt-14">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="grid gap-1 py-5 sm:grid-cols-2 sm:items-baseline sm:gap-10 sm:py-7">
            <h3 className="text-2xl font-bold tracking-[-0.01em] sm:text-3xl">{benefit.title}</h3>
            <p className="sm:text-xl">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
