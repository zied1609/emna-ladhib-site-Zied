/* LeanON logo — assembled from the exported Figma vector layers. */

type Piece = { src: string; x: number; y: number; w: number; h: number };

const header: { w: number; h: number; pieces: Piece[] } = {
  w: 183,
  h: 39.06,
  pieces: [
    { src: "logo-layer1", x: 0, y: 0.27, w: 38.738, h: 38.449 },
    { src: "logo-v5", x: 48.05, y: 0.61, w: 16.944, h: 27.423 },
    { src: "logo-v2", x: 66.08, y: 7.18, w: 18.841, h: 20.821 },
    { src: "logo-v1", x: 87.84, y: 7.17, w: 16.504, h: 20.818 },
    { src: "logo-v3", x: 109.21, y: 7.17, w: 16.148, h: 20.389 },
    { src: "logo-wordmark", x: 129.19, y: 0, w: 53.813, h: 27.644 },
    { src: "logo-underline", x: 48.63, y: 33.03, w: 133.435, h: 6.028 },
  ],
};

const footer: { w: number; h: number; pieces: Piece[] } = {
  w: 276,
  h: 58.91,
  pieces: [
    { src: "layer2", x: 0, y: 0.4, w: 58.424, h: 57.988 },
    { src: "icon-v11", x: 72.48, y: 0.92, w: 25.555, h: 41.36 },
    { src: "icon-v7", x: 99.67, y: 10.83, w: 28.416, h: 31.403 },
    { src: "icon-v6", x: 132.49, y: 10.81, w: 24.892, h: 31.398 },
    { src: "icon-v8", x: 164.7, y: 10.81, w: 24.355, h: 30.751 },
    { src: "icon-v9", x: 194.84, y: 0, w: 81.16, h: 41.693 },
    { src: "icon-v10", x: 73.35, y: 49.82, w: 201.246, h: 9.091 },
  ],
};

export function Logo({
  variant = "header",
  className = "",
}: {
  variant?: "header" | "footer";
  className?: string;
}) {
  const { w, h, pieces } = variant === "header" ? header : footer;
  return (
    <span
      role="img"
      aria-label="LeanON conseil — Coaching, conseil, formation"
      translate="no"
      className={`relative block shrink-0 ${className}`}
      style={{ width: w, height: h }}
    >
      {pieces.map((p) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={p.src}
          src={`/figma/${p.src}.svg`}
          alt=""
          aria-hidden="true"
          width={Math.round(p.w)}
          height={Math.round(p.h)}
          className="absolute block max-w-none"
          style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
        />
      ))}
    </span>
  );
}
