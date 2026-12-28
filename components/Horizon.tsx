import { useId } from "react";

/** The logo's swoosh as a still horizon with a soft glow. Sits above a black section. */
export function Horizon() {
  const id = useId();

  return (
    <div aria-hidden="true" className="pointer-events-none relative h-[clamp(44px,10vw,150px)] short:h-11">
      <div className="absolute inset-x-[8%] -top-[85%] h-[170%] bg-[radial-gradient(closest-side,rgb(240_0_0/0.3),transparent)]" />
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id={id}>
            <stop offset="0.1" stopColor="#0c0c0c" />
            <stop offset="0.45" stopColor="#d80000" />
            <stop offset="0.7" stopColor="#ff1a1a" />
            <stop offset="1" stopColor="#d80000" />
          </linearGradient>
        </defs>
        <path d="M0 101V100Q500-100 1000 100V101Z" fill="#0c0c0c" />
        <path d="M0 100Q500-100 1000 100 500-88 0 100Z" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
