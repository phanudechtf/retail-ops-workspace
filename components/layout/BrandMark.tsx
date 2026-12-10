// Monogram for the fictional demo brand "ACME Fashion".
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="ACME">
      <rect width="40" height="40" rx="9" fill="currentColor" />
      <path d="M12 30 L20 10 L28 30 M15.2 22.5 H24.8" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
