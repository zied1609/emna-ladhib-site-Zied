import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1380px] px-5 sm:px-8 md:px-10 xl:px-16 ${className}`}
    >
      {children}
    </div>
  );
}

/** Refined sentence-case editorial kicker used above major headings. */
export function Eyebrow({
  children,
  className = "text-teal-700",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`eyebrow-label ${className}`}>{children}</p>;
}
