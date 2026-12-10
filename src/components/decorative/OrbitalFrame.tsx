export function OrbitalAccentLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 94C64 26 154 14 238 46C296 68 332 42 352 16"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
    </svg>
  );
}
