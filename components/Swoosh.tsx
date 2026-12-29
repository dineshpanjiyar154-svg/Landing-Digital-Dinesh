import { useId } from "react";

/** The tapered black-to-red arc from the logo. */
export function Swoosh({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 600 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={id}>
          <stop offset="0.15" stopColor="#1f1b1b" />
          <stop offset="0.6" stopColor="#cc1f1f" />
          <stop offset="1" stopColor="#dc3a3a" />
        </linearGradient>
      </defs>
      <path d="M0 40C150 4 420-14 600 37 420 4 170 14 0 40Z" fill={`url(#${id})`} />
    </svg>
  );
}
