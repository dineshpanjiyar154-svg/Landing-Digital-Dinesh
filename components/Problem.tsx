/** Each line is smaller than the last: the audience shrinking on its way to repeat customers. */
const lines = [
  { text: "You have followers.", size: "text-[clamp(2.1rem,9vw,5.25rem)] text-white" },
  { text: "You get messages.", size: "text-[clamp(1.8rem,7.4vw,4rem)] text-white" },
  { text: "But too few become customers,", size: "text-[clamp(1.3rem,5.4vw,2.6rem)] text-white" },
  { text: "and even fewer come back.", size: "text-[clamp(1.1rem,4.2vw,1.6rem)] text-ember" },
];

export function Problem() {
  return (
    <section className="bg-ink text-center">
      <h2 className="relative z-10 px-5 pt-14 pb-16 font-medium tracking-[-0.015em] text-white sm:pt-20 sm:pb-24">
        {lines.map((line) => (
          <span key={line.text} className={`mt-3 block leading-[1.1] first:mt-0 sm:mt-4 ${line.size}`}>
            {line.text}{" "}
          </span>
        ))}
      </h2>
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mb-px block h-[clamp(44px,10vw,150px)] w-full short:h-11"
      >
        <path d="M0 101V100Q500-100 1000 100V101Z" fill="#fff" />
      </svg>
    </section>
  );
}
