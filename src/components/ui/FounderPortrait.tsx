import { siteConfig } from "@/data/site";

/**
 * Emplacement photo professionnelle d'Emna Ladhib (cadre unique épuré, zéro double bordure).
 * Remplacer le <svg> par `<Image src="/images/emna-ladhib.jpg" alt="Portrait professionnel d’Emna Ladhib" fill className="object-cover" />`.
 */
export function FounderPortrait({
  compact = false,
}: {
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="flex items-center gap-4 rounded-[22px] bg-gradient-to-br from-teal-950 via-ink to-night p-5 text-white">
        <div
          aria-label="Emplacement photo professionnelle d’Emna Ladhib"
          className="relative flex size-16 shrink-0 items-end justify-center overflow-hidden rounded-full bg-teal-900/90 ring-1 ring-teal-500/35"
        >
          <svg
            viewBox="0 0 80 80"
            aria-hidden="true"
            className="size-full text-teal-200/80"
          >
            <circle cx="40" cy="30" r="13" fill="currentColor" opacity="0.85" />
            <path
              d="M16 78c2-15 11-24 24-24s22 9 24 24"
              fill="currentColor"
              opacity="0.7"
            />
          </svg>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] font-semibold text-coral-400">
            Votre interlocutrice
          </p>
          <p className="title-20 truncate text-white">
            {siteConfig.founder.name}
          </p>
          <p className="body-14 text-teal-200">
            {siteConfig.founder.credentials} · Polytechnique Montréal
          </p>
        </div>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-[24px] border border-line bg-white">
      {/* Zone photo studio sans cadre interne redondant */}
      <div className="relative aspect-[4/4.1] w-full overflow-hidden bg-gradient-to-br from-teal-900 via-ink to-night">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-teal-400/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-12 size-56 rounded-full bg-coral-500/15 blur-2xl"
        />

        <span className="absolute left-5 top-5 rounded-full bg-night/65 px-3.5 py-1.5 text-[12px] font-medium text-mint backdrop-blur-xs">
          Portrait officiel à venir
        </span>

        <div className="absolute inset-0 flex items-end justify-center px-8 pt-14">
          <svg
            viewBox="0 0 320 340"
            role="img"
            aria-label="Emplacement réservé pour la photo professionnelle d’Emna Ladhib"
            className="h-full max-h-[340px] w-auto text-teal-200/80"
          >
            <defs>
              <linearGradient id="portraitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#abdfd7" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#3bbab5" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <circle cx="160" cy="112" r="52" fill="url(#portraitGrad)" />
            <path
              d="M52 340c10-76 52-118 108-118s98 42 108 118"
              fill="url(#portraitGrad)"
            />
          </svg>
        </div>
      </div>

      {/* Légende éditoriale flush sous le portrait */}
      <figcaption className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-5">
        <div>
          <p className="title-20 text-ink">{siteConfig.founder.name}</p>
          <p className="body-14 text-ink-70">
            {siteConfig.founder.credentials} · Polytechnique Montréal
          </p>
        </div>
        <span className="rounded-full bg-teal-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-teal-800">
          12+ ans d’expérience
        </span>
      </figcaption>
    </figure>
  );
}
