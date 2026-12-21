import Link from "next/link";
import { caseStudies, sectorLabels } from "@/data/cases";
import { reveal } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { CaseVisualPlaceholder } from "@/components/ui/CaseVisualPlaceholder";
import { Container, Eyebrow } from "@/components/ui/Container";
import { IconArrowRight } from "@/components/ui/Icons";

export function FeaturedCases() {
  const featured = caseStudies.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <section className="border-t border-line bg-white py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Résultats concrets</Eyebrow>
            <h2 className="heading-48 max-w-[660px] text-ink">
              Des réalisations mesurables tirées de plus de 12 ans de terrain.
            </h2>
          </div>
          <div {...reveal(100)}>
            <Button href="/realisations" variant="outline">
              Voir les 7 réalisations
            </Button>
          </div>
        </div>

        {/* Cartes sans double cadre : bandeau visuel bord à bord en haut + contenu en bas */}
        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/realisations#${item.slug}`}
              {...reveal(idx * 90)}
              className="card-lift group flex flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-white hover:border-teal-600/60"
            >
              <div>
                <CaseVisualPlaceholder
                  sector={item.sector}
                  metric={item.headlineMetric}
                  metricLabel={item.headlineMetricLabel}
                  organization={item.organization}
                  flush
                />

                <div className="flex flex-col gap-2.5 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                    <span className="font-semibold text-teal-800">
                      {sectorLabels[item.sector]}
                    </span>
                    <span className="font-medium text-ink-40">
                      {item.organization}
                    </span>
                  </div>
                  <h3 className="title-20 text-ink transition-colors group-hover:text-teal-800">
                    {item.title}
                  </h3>
                  <p className="body-14 text-ink-70">{item.summary}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line px-6 py-4 sm:px-7">
                <span className="text-[14px] font-semibold text-teal-800 group-hover:text-coral-600">
                  Lire le cas complet
                </span>
                <IconArrowRight className="size-4 text-teal-800 transition-transform group-hover:translate-x-1 group-hover:text-coral-600" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
