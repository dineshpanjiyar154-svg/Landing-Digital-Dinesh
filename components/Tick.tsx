export function Tick({ className = "stroke-brand" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 shrink-0 fill-none stroke-[3] ${className}`}>
      <path d="m3.5 10.5 4.5 4.5 8.5-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
