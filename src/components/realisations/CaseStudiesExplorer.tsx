"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { caseStudies, sectorLabels, type CaseSector } from "@/data/cases";
import { services, type ServiceSlug } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { CaseVisualPlaceholder } from "@/components/ui/CaseVisualPlaceholder";
import { IconArrowRight, IconCheck } from "@/components/ui/Icons";

const sectorOptions: { value: "all" | CaseSector; label: string }[] = [
  { value: "all", label: "Tous les secteurs" },
  { value: "manufacturier", label: sectorLabels.manufacturier },
  { value: "sante", label: sectorLabels.sante },
  { value: "public", label: sectorLabels.public },
  { value: "services", label: sectorLabels.services },
];

export function CaseStudiesExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [anonymized, setAnonymized] = useState(false);

  const rawSector = searchParams.get("secteur") ?? "all";
  const activeSector: "all" | CaseSector = sectorOptions.some(
    (s) => s.value === rawSector,
  )
    ? (rawSector as "all" | CaseSector)
    : "all";

  const rawService = searchParams.get("service") ?? "all";
  const activeService: "all" | ServiceSlug = services.some(
    (s) => s.slug === rawService,
  )
    ? (rawService as ServiceSlug)
    : "all";

  function updateFilter(key: "secteur" | "service", value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function resetFilters() {
    router.replace(pathname, { scroll: false });
  }

  const filtered = caseStudies.filter((item) => {
    const matchesSector =
      activeSector === "all" || item.sector === activeSector;
    const matchesService =
      activeService === "all" || item.serviceSlugs.includes(activeService);
    return matchesSector && matchesService;
  });

  return (
    <div className="flex flex-col gap-10">
      {/* Barre de filtres + mode anonymisable */}
      <div className="flex flex-col gap-6 rounded-[22px] border border-line bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="eyebrow-label text-ink-70">Filtrer par secteur</p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtre par secteur"
            >
              {sectorOptions.map((option) => {
                const selected = activeSector === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateFilter("secteur", option.value)}
                    className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                      selected
                        ? "bg-ink text-white"
                        : "border border-line bg-sand text-ink hover:border-teal-600 hover:bg-teal-50"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2">
            <p className="meta-label text-ink-40">Affichage maquette</p>
            <button
              type="button"
              aria-pressed={anonymized}
              onClick={() => setAnonymized((v) => !v)}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                anonymized
                  ? "border-coral-500 bg-coral-50 text-coral-700"
                  : "border-line bg-sand text-ink hover:border-teal-600"
              }`}
            >
              {anonymized ? "Vue anonymisée active" : "Tester la vue anonymisée"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5">
          <p className="eyebrow-label text-ink-70">Filtrer par service</p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtre par service"
          >
            <button
              type="button"
              aria-pressed={activeService === "all"}
              onClick={() => updateFilter("service", "all")}
              className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                activeService === "all"
                  ? "bg-teal-700 text-white"
                  : "border border-line bg-white text-ink hover:border-teal-600 hover:bg-teal-50"
              }`}
            >
              Tous les services
            </button>
            {services.map((service) => {
              const selected = activeService === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateFilter("service", service.slug)}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                    selected
                      ? "bg-teal-700 text-white"
                      : "border border-line bg-white text-ink hover:border-teal-600 hover:bg-teal-50"
                  }`}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"
        >
          <p className="body-14 text-ink-70">
            <strong className="font-semibold text-ink">
              {filtered.length}
            </strong>{" "}
            {filtered.length > 1
              ? "réalisations affichées"
              : "réalisation affichée"}{" "}
            sur {caseStudies.length}
          </p>
          {activeSector !== "all" || activeService !== "all" ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[14px] font-semibold text-coral-600 underline underline-offset-4 transition-colors hover:text-coral-700"
            >
              Réinitialiser les filtres
            </button>
          ) : null}
        </div>
      </div>

      {/* Fiches de cas sans double cadre : bandeau flush + 2 colonnes propres */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-[22px] border border-line bg-white p-8 sm:p-10">
          <p className="eyebrow-label text-coral-600">
            Aucun cas pour cette combinaison
          </p>
          <h3 className="heading-28 text-ink">
            Aucun cas publié ne combine exactement ce secteur et ce service.
          </h3>
          <p className="body-16 max-w-[580px] text-ink-70">
            Nos méthodes Lean, gestion de la performance, coaching et formation
            s’adaptent à l’ensemble des secteurs manufacturiers, de santé,
            publics et de services.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full border border-teal-600 px-6 py-3 text-[14px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
            >
              Afficher les 7 réalisations
            </button>
            <Button href="/consultation" variant="coral" size="sm">
              Discuter de votre contexte
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-7">
          {filtered.map((item) => {
            const displayOrg = anonymized
              ? item.anonymousLabel
              : item.organization;

            return (
              <article
                key={item.slug}
                id={item.slug}
                className="card-lift overflow-hidden rounded-[24px] border border-line bg-white hover:border-teal-600/60"
              >
                {/* Bandeau visuel bord à bord (zéro double cadre) */}
                <CaseVisualPlaceholder
                  sector={item.sector}
                  metric={item.headlineMetric}
                  metricLabel={item.headlineMetricLabel}
                  organization={displayOrg}
                  flush
                />

                <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.75fr)]">
                  <div className="flex flex-col gap-6 p-7 sm:p-9">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
                        <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800">
                          {sectorLabels[item.sector]}
                        </span>
                        <span className="font-medium text-ink-40">
                          {item.industryTag}
                        </span>
                      </div>
                      <h3 className="heading-36 mt-1 text-ink">{item.title}</h3>
                    </div>

                    {/* Contexte / Défi / Démarche structurés par filets (pas de 3 boîtes imbriquées) */}
                    <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                      <div>
                        <dt className="eyebrow-label text-teal-700">Contexte</dt>
                        <dd className="body-14 mt-1.5 text-ink-70">
                          {item.context}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow-label text-coral-600">Défi</dt>
                        <dd className="body-14 mt-1.5 text-ink-70">
                          {item.challenge}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow-label text-teal-700">Démarche</dt>
                        <dd className="body-14 mt-1.5 text-ink-70">
                          {item.approach}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
                      {item.serviceSlugs.map((slug) => {
                        const srv = services.find((s) => s.slug === slug);
                        if (!srv) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/services/${slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[13px] font-semibold text-teal-800 transition-colors hover:border-teal-600 hover:bg-teal-50"
                          >
                            <span>{srv.shortTitle}</span>
                            <IconArrowRight className="size-3.5" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Panneau résultats flush à droite (sans boîte flottante dans la carte) */}
                  <div className="flex flex-col justify-between gap-6 border-t border-line bg-ink p-7 text-white sm:p-9 lg:border-l lg:border-t-0 lg:border-teal-900">
                    <div>
                      <p className="eyebrow-label text-coral-400">
                        Résultats clés
                      </p>
                      <ul className="mt-4 flex flex-col gap-3">
                        {item.results.map((res) => (
                          <li
                            key={res}
                            className="body-14 flex items-start gap-2.5 text-teal-100"
                          >
                            <IconCheck className="mt-0.5 size-[18px] text-mint" />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <blockquote className="border-t border-teal-800 pt-5">
                      <p className="body-14 italic text-white">
                        « {item.quote.text} »
                      </p>
                      <footer className="meta-label mt-2 text-teal-300">
                        {item.quote.attribution}
                      </footer>
                    </blockquote>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
