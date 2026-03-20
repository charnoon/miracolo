import Link from "next/link";

interface LogoProps {
  /** Link to home. Omit to render as non-link (e.g. in footer) */
  href?: string;
  /** Optional className for the wrapper */
  className?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl" | "hero" | "display";
  /** Use light/white variant for dark backgrounds */
  variant?: "default" | "light" | "gold";
}

const sizeClasses = {
  sm: "h-6 w-auto",
  md: "h-8 w-auto",
  lg: "h-12 w-auto md:h-16",
  xl: "h-20 w-auto md:h-28 lg:h-32",
  hero: "h-16 w-auto md:h-24 lg:h-32",
  /** Footer: large wordmark; use with a right-aligned wrapper for bottom-right placement */
  display:
    "block h-auto w-auto max-h-[38vh] max-w-[min(100%,100vw)] object-contain object-right object-bottom sm:max-h-[44vh] md:max-h-[50vh] lg:max-h-[54vh] xl:max-h-[58vh]",
};

export function Logo({ href = "/", className = "", size = "md", variant = "default" }: LogoProps) {
  const img = (
    <img
      src="/logo.svg"
      alt="MIRACOLO"
      className={`${sizeClasses[size]} ${variant === "light" ? "invert" : ""} ${variant === "gold" ? "[filter:brightness(0)_saturate(100%)_invert(58%)_sepia(44%)_saturate(1234%)_hue-rotate(14deg)_brightness(92%)_contrast(89%)]" : ""}`}
      width={1882}
      height={595}
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`block ${className}`}
      >
        {img}
      </Link>
    );
  }

  return <span className={`block ${className}`}>{img}</span>;
}
