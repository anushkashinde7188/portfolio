import type { SVGProps } from "react";

interface StarProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Custom 8-point decorative star matching the upper-left portrait accent in the visual reference.
 */
export function EightPointStar({ size = 34, className = "", ...props }: StarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M24 2L27.4 17.8L41.5 8.5L32.2 22.6L46 24L32.2 25.4L41.5 39.5L27.4 30.2L24 46L20.6 30.2L6.5 39.5L15.8 25.4L2 24L15.8 22.6L6.5 8.5L20.6 17.8L24 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Custom curved 4-point sparkle matching the lower-right portrait accent and section embellishments.
 */
export function FourPointSparkle({ size = 42, className = "", ...props }: StarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M24 2C25.3 15.2 32.8 22.7 46 24C32.8 25.3 25.3 32.8 24 46C22.7 32.8 15.2 25.3 2 24C15.2 22.7 22.7 15.2 24 2Z"
        fill="currentColor"
      />
    </svg>
  );
}
