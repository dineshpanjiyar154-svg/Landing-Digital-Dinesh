import { useId } from "react";

/** The logo's swoosh as a still horizon with a soft glow. Sits above a blush section. */
export function Horizon() {
  const id = useId();

  return (
    <div aria-hidden="true" className="pointer-events-none relative h-[clamp(44px,10vw,150px)] short:h-11">
      <div className="absolute inset-x-[8%] -top-[85%] h-[170%] bg-[radial-gradient(closest-side,rgb(204_31_31/0.13),transparent)]" />
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id={id}>
            <stop offset="0.1" stopColor="#1f1b1b" />
            <stop offset="0.45" stopColor="#cc1f1f" />
            <stop offset="0.7" stopColor="#e04848" />
            <stop offset="1" stopColor="#cc1f1f" />
          </linearGradient>
        </defs>
        <path d="M0 101V100Q500-100 1000 100V101Z" fill="#fdf3f3" />
        <path d="M0 100Q500-100 1000 100 500-88 0 100Z" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
