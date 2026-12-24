// Explicit decorative fallback for audited missing illustrations, not a replacement photograph.
export default function IllustrationFallback({ className = '' }) {
  return (
    <svg className={`illustration-fallback ${className}`.trim()} viewBox="0 0 640 400" width="640" height="400" aria-hidden="true" focusable="false">
      <rect width="640" height="400" rx="24" fill="var(--paper)" />
      <circle cx="320" cy="200" r="112" fill="var(--navy)" />
      <path d="m224 180 96-48 96 48-96 48-96-48Zm28 18v58q68 44 136 0v-58M416 180v82" fill="none" stroke="var(--gold2)" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}
