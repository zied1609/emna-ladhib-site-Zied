import type { CaseSector } from "@/data/cases";

export type OrganizationLogoItem = {
  id: string;
  name: string;
  sector: string;
  caseSector: CaseSector;
  note: string;
  logoSrc: string;
  width: number;
  height: number;
  /** Hauteur optique calibrée pour un poids visuel harmonieux sur le ruban défilant */
  marqueeHeightClass: string;
  /** Hauteur optique calibrée pour la grille de références (/realisations) */
  wallHeightClass: string;
};

export const organizationLogos: OrganizationLogoItem[] = [
  {
    id: "bombardier",
    name: "Bombardier",
    sector: "Aéronautique",
    caseSector: "manufacturier",
    note: "Sourcing & Supply Chain",
    logoSrc: "/logos/bombardier.svg",
    width: 220,
    height: 40,
    marqueeHeightClass: "h-[22px]",
    wallHeightClass: "h-[22px]",
  },
  {
    id: "safran",
    name: "Safran",
    sector: "Aéronautique",
    caseSector: "manufacturier",
    note: "Site 1 000+ employés · S&OP",
    logoSrc: "/logos/safran.svg",
    width: 1000,
    height: 210,
    marqueeHeightClass: "h-[26px]",
    wallHeightClass: "h-[26px]",
  },
  {
    id: "kinova",
    name: "Kinova Robotics",
    sector: "Robotique",
    caseSector: "manufacturier",
    note: "Production en cellules (COS)",
    logoSrc: "/logos/kinova.png",
    width: 780,
    height: 145,
    marqueeHeightClass: "h-[21px]",
    wallHeightClass: "h-[22px]",
  },
  {
    id: "medtronic",
    name: "Medtronic",
    sector: "Dispositifs médicaux",
    caseSector: "sante",
    note: "Pilote adopté sur 7 sites",
    logoSrc: "/logos/medtronic.svg",
    width: 200,
    height: 34,
    marqueeHeightClass: "h-[21px]",
    wallHeightClass: "h-[22px]",
  },
  {
    id: "xnrgy",
    name: "XNRGY Climate Systems",
    sector: "Énergie & CVAC",
    caseSector: "manufacturier",
    note: "Québec & Arizona (É.-U.)",
    logoSrc: "/logos/xnrgy.svg",
    width: 178,
    height: 182,
    marqueeHeightClass: "h-[38px]",
    wallHeightClass: "h-[38px]",
  },
  {
    id: "mcn",
    name: "Ministère de la Cybersécurité et du Numérique",
    sector: "Secteur public",
    caseSector: "public",
    note: "Direction pilote SAFe",
    logoSrc: "/logos/mcn-quebec.svg",
    width: 907,
    height: 347,
    marqueeHeightClass: "h-[40px]",
    wallHeightClass: "h-[40px]",
  },
  {
    id: "montreal",
    name: "Ville de Montréal",
    sector: "Secteur public",
    caseSector: "public",
    note: "Offre de service & standards",
    logoSrc: "/logos/ville-de-montreal.svg",
    width: 375,
    height: 81,
    marqueeHeightClass: "h-[28px]",
    wallHeightClass: "h-[28px]",
  },
  {
    id: "afi",
    name: "Afi U.",
    sector: "Formation",
    caseSector: "services",
    note: "Lean Six Sigma (2025–2026)",
    logoSrc: "/logos/afi.svg",
    width: 240,
    height: 40,
    marqueeHeightClass: "h-[28px]",
    wallHeightClass: "h-[28px]",
  },
  {
    id: "leannovation",
    name: "LEANnovation",
    sector: "Formation & Conseil",
    caseSector: "services",
    note: "Ceintures blanche à verte",
    logoSrc: "/logos/leannovation.png",
    width: 500,
    height: 116,
    marqueeHeightClass: "h-[28px]",
    wallHeightClass: "h-[28px]",
  },
];

function LogoReferenceItem({ org }: { org: OrganizationLogoItem }) {
  return (
    <div className="group flex shrink-0 items-center justify-center px-8 py-2 sm:px-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={org.logoSrc}
        alt={org.name}
        width={org.width}
        height={org.height}
        loading="lazy"
        decoding="async"
        className={`${org.marqueeHeightClass} w-auto max-w-[180px] object-contain opacity-75 grayscale transition-[opacity,filter,transform] duration-300 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0`}
      />
    </div>
  );
}

/**
 * Bandeau horizontal de logos officiels défilants (Accueil) — uniquement les références.
 * Pause au survol et repli statique si prefers-reduced-motion est actif.
 */
export function CreativeLogoRibbon() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-center text-[13px] font-medium text-ink-70 sm:text-left">
        Une expertise développée au fil de mandats réalisés chez
      </p>

      <div
        className="marquee-viewport relative overflow-hidden py-1"
        aria-label="Organisations de référence"
      >
        <div className="marquee-track items-center">
          <ul className="flex shrink-0 items-center divide-x divide-line/70">
            {organizationLogos.map((org) => (
              <li key={org.id} className="shrink-0">
                <LogoReferenceItem org={org} />
              </li>
            ))}
          </ul>
          <ul
            aria-hidden="true"
            className="flex shrink-0 items-center divide-x divide-line/70"
          >
            {organizationLogos.map((org) => (
              <li key={`dup-${org.id}`} className="shrink-0">
                <LogoReferenceItem org={org} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Grille de références officielles pour la page Réalisations.
 */
export function CreativeLogoWall({
  anonymized = false,
}: {
  anonymized?: boolean;
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {organizationLogos.map((org, idx) => (
        <li
          key={org.id}
          className="card-lift group flex flex-col justify-between gap-4 rounded-[20px] border border-line bg-white p-6 hover:border-teal-600/60"
        >
          {anonymized ? (
            <p className="text-[16px] font-bold tracking-tight text-ink">
              Organisation {String(idx + 1).padStart(2, "0")} — {org.sector}
            </p>
          ) : (
            <div className="flex h-11 items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={org.logoSrc}
                alt={org.name}
                width={org.width}
                height={org.height}
                loading="lazy"
                decoding="async"
                className={`${org.wallHeightClass} w-auto max-w-[190px] object-contain opacity-85 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0`}
              />
            </div>
          )}
          <p className="body-14 border-t border-line/70 pt-3 text-ink-70">
            <span className="font-semibold text-teal-800">{org.sector}</span> ·{" "}
            {org.note}
          </p>
        </li>
      ))}
    </ul>
  );
}
