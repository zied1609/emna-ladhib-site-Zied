import type { CSSProperties } from "react";

export type RevealVariant = "up" | "left" | "right" | "scale";

/**
 * Spread on any element to animate it into place when it scrolls into view.
 * Handled by <ScrollReveal /> (IntersectionObserver) + styles in globals.css.
 */
export function reveal(delay = 0, variant: RevealVariant = "up") {
  return {
    "data-reveal": variant,
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}
