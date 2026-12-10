// Monogram for the Retail Ops Workspace demo.
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Retail Ops Workspace">
      <rect width="40" height="40" rx="9" fill="currentColor" />
      <path d="M14 30 V10 H21.5 a5.5 5.5 0 0 1 0 11 H14 M20.5 21 L27 30" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
