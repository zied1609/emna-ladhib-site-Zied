import Link from "next/link";
import type { ReactNode } from "react";

type Variant =
  | "coral"
  | "outline"
  | "outline-light"
  | "ink"
  | "chip-teal"
  | "chip-coral";

const variants: Record<Variant, string> = {
  coral: "bg-coral-500 text-night hover:bg-coral-400",
  outline:
    "border-[1.5px] border-teal-600 text-teal-800 hover:bg-teal-50",
  "outline-light":
    "border-[1.5px] border-teal-300/60 text-mist hover:border-mint hover:bg-teal-900/60",
  ink: "bg-ink text-white hover:bg-teal-900",
  "chip-teal": "bg-teal-100 text-teal-800 hover:bg-teal-200",
  "chip-coral": "bg-coral-100 text-coral-700 hover:bg-coral-200/70",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  size?: "md" | "sm";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "coral",
  arrow = true,
  size = "md",
  className = "",
}: ButtonProps) {
  const isExternal =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  const sizeClass =
    size === "sm"
      ? "px-5 py-3 text-[14px]"
      : "px-7 py-[16px] text-[15px] sm:text-[16px]";

  const baseClass = `inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold leading-none transition-colors ${sizeClass} ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={baseClass}
      >
        <span>{children}</span>
        {arrow ? <span aria-hidden="true">→</span> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass}>
      <span>{children}</span>
      {arrow ? <span aria-hidden="true">→</span> : null}
    </Link>
  );
}
