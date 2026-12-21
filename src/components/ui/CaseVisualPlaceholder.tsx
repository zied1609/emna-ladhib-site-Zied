import type { CaseSector } from "@/data/cases";

const sectorThemes: Record<
  CaseSector,
  { bg: string; accent: string; grid: string; label: string }
> = {
  manufacturier: {
    bg: "from-teal-950 via-ink to-night",
    accent: "text-coral-400",
    grid: "rgba(171, 223, 215, 0.11)",
    label: "Atelier & flux industriel",
  },
  sante: {
    bg: "from-teal-900 via-teal-950 to-night",
    accent: "text-mint",
    grid: "rgba(111, 208, 200, 0.12)",
    label: "Dispositifs médicaux",
  },
  public: {
    bg: "from-ink via-teal-900 to-teal-950",
    accent: "text-coral-300",
    grid: "rgba(255, 122, 82, 0.11)",
    label: "Services publics",
  },
  services: {
    bg: "from-teal-950 via-teal-900 to-ink",
    accent: "text-mint",
    grid: "rgba(201, 239, 234, 0.11)",
    label: "Formation & compétences",
  },
};

/**
 * Bandeau visuel créatif pour chaque réalisation — s'intègre bord à bord (`flush`)
 * dans la carte parente pour éviter tout double cadre, prêt pour vos futures photos terrain.
 */
export function CaseVisualPlaceholder({
  sector,
  metric,
  metricLabel,
  organization,
  flush = true,
}: {
  sector: CaseSector;
  metric: string;
  metricLabel: string;
  organization: string;
  flush?: boolean;
}) {
  const theme = sectorThemes[sector];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.bg} p-6 text-white sm:px-7 sm:py-6 ${
        flush ? "" : "rounded-2xl"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.grid} 1px, transparent 1px), linear-gradient(to bottom, ${theme.grid} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <svg
        viewBox="0 0 320 120"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-0 h-28 w-64 opacity-25"
      >
        <path
          d="M10 95 L75 95 L110 45 L185 45 L220 20 L310 20"
          fill="none"
          stroke="#abdfd7"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="45" r="4.5" fill="#ff5a36" />
        <circle cx="220" cy="20" r="4.5" fill="#abdfd7" />
      </svg>

      <div className="relative flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <span className="font-medium text-teal-200">{theme.label}</span>
          <span translate="no" className="font-semibold text-white/90">
            {organization}
          </span>
        </div>

        <div className="pt-1">
          <p className={`heading-48 tabular-nums ${theme.accent}`}>{metric}</p>
          <p className="body-14 mt-1 max-w-[320px] text-teal-100">
            {metricLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
