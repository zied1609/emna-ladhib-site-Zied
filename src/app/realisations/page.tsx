import type { Metadata } from "next";
import { Suspense } from "react";
import { testimonials } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CaseStudiesExplorer } from "@/components/realisations/CaseStudiesExplorer";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { CreativeLogoWall } from "@/components/ui/OrganizationLogos";

export const metadata: Metadata = {
  title: "Réalisations — 7 cas concrets tirés du parcours",
  description:
    "Explorez 7 cas concrets d’excellence opérationnelle, Supply Chain, génie manufacturier, expansion multisites, secteur public et formation Lean Six Sigma.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Réalisations" },
            ]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">Preuves &amp; cas terrain</Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Sept réalisations concrètes issues du parcours de notre
              fondatrice.
            </h1>
            <p className="body-18 mt-6 text-fog">
              Filtrez par secteur ou par service pour voir comment les méthodes
              Lean, Six Sigma et la gestion de la performance se traduisent en
              résultats mesurables dans des environnements réels.
            </p>
          </div>
        </Container>
      </section>

      {/* Explorateur filtrable */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-line bg-white p-8 text-ink-70">
                Chargement des réalisations…
              </div>
            }
          >
            <CaseStudiesExplorer />
          </Suspense>
        </Container>
      </section>

      {/* Mur créatif d'organisations & témoignages */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-14">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Organisations du parcours</Eyebrow>
            <h2 className="heading-48 text-ink">
              Une expérience forgée dans des milieux exigeants.
            </h2>
            <p className="body-16 max-w-[680px] text-ink-70">
              Mandats et rôles réalisés par Emna Ladhib en aéronautique,
              dispositifs médicaux, robotique, énergie, secteur public et
              formation certifiante.
            </p>
            <div className="mt-2">
              <CreativeLogoWall />
            </div>
          </div>

          <div className="grid gap-6 border-t border-line pt-12 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <figure
                key={t.id}
                {...reveal(idx * 90)}
                className="flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-sand p-7"
              >
                <blockquote className="body-16 font-medium text-ink">
                  « {t.quote} »
                </blockquote>
                <figcaption className="border-t border-line pt-4">
                  <p className="text-[15px] font-semibold text-ink">
                    {t.author}
                  </p>
                  <p className="text-[13px] text-ink-70">
                    {t.role} · {t.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        title="Vous vivez une situation semblable ?"
        description="Discutons de votre contexte pendant 30 minutes : nous vous indiquerons concrètement comment transposer ces leviers dans votre organisation."
      />
    </>
  );
}
