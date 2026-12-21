import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { IconArrowRight, IconCheck, IconClock } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Services — Diagnostic, Performance, Lean, Coaching et Formation",
  description:
    "Découvrez les 5 services de LeanON conseil pour améliorer vos opérations : Diagnostic à prix fixe, Gestion de la performance, Transformation Lean, Coaching et Formation Lean Six Sigma.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Accueil", href: "/" }, { label: "Services" }]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">Nos accompagnements</Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Des services bâtis autour de vos problèmes terrain.
            </h1>
            <p className="body-18 mt-6 text-fog">
              Que vous cherchiez une première vue claire grâce au Diagnostic à
              prix fixe, une refonte de vos flux ou la montée en compétences de
              vos équipes, chaque mandat vise des gains mesurables et votre
              autonomie durable.
            </p>
          </div>
        </Container>
      </section>

      {/* Tableau « Votre situation -> le service adapté » */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Trouver votre point d’entrée</Eyebrow>
            <h2 className="heading-48 text-ink">
              Votre situation → le service adapté.
            </h2>
          </div>

          <div
            {...reveal(100)}
            className="overflow-hidden rounded-[22px] border border-line bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-paper/70">
                    <th className="eyebrow-label px-6 py-4 text-ink-70">
                      Votre situation actuelle
                    </th>
                    <th className="eyebrow-label px-6 py-4 text-ink-70">
                      Service recommandé
                    </th>
                    <th className="eyebrow-label px-6 py-4 text-ink-70">
                      Durée typique
                    </th>
                    <th className="eyebrow-label px-6 py-4 text-right text-ink-70">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {services.map((service) => (
                    <tr
                      key={service.slug}
                      className="group transition-colors hover:bg-teal-50/50"
                    >
                      <td className="body-16 px-6 py-5 font-medium text-ink">
                        {service.situationMatch}
                      </td>
                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-2.5 font-semibold text-teal-800">
                          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-coral-50 text-[12px] font-bold tabular-nums text-coral-600">
                            {service.number}
                          </span>
                          <span>{service.shortTitle}</span>
                        </span>
                      </td>
                      <td className="body-14 whitespace-nowrap px-6 py-5 text-ink-70">
                        {service.mandateOverview.duration}
                      </td>
                      <td className="whitespace-nowrap px-6 py-5 text-right">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal-800 transition-colors hover:text-coral-600"
                        >
                          <span>Voir ce service</span>
                          <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* 5 cartes unifiées (zéro double cadre) avec surélévation au survol */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Les 5 pages de service</Eyebrow>
            <h2 className="heading-48 text-ink">
              Explorez chaque accompagnement en détail.
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {services.map((service, idx) => (
              <article
                key={service.slug}
                {...reveal(idx * 80)}
                className="card-lift grid overflow-hidden rounded-[24px] border border-line bg-white hover:border-teal-600/60 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:divide-x lg:divide-line"
              >
                <div className="flex flex-col gap-4 p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-coral-50 text-[13px] font-bold tabular-nums text-coral-600">
                      {service.number}
                    </span>
                    <span className="eyebrow-label text-teal-800">
                      Service {service.number}
                    </span>
                    {service.badge ? (
                      <span className="rounded-full bg-coral-100 px-3 py-1 text-[12px] font-semibold text-coral-700">
                        {service.badge}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="heading-36 text-ink">{service.shortTitle}</h3>
                  <p className="body-18 text-ink-70">{service.cardBenefit}</p>
                  <ul className="mt-2 grid gap-3 sm:grid-cols-2">
                    {service.mandateScope.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="body-14 flex items-start gap-2.5 text-ink"
                      >
                        <IconCheck className="mt-0.5 size-[18px] text-teal-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Panneau droit intégré sans double bordure */}
                <div className="flex flex-col justify-between gap-6 border-t border-line bg-sand/60 p-7 sm:p-9 lg:border-t-0">
                  <div className="flex flex-col gap-2.5">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-teal-800">
                      <IconClock className="size-4 text-coral-600" />
                      <span>Format &amp; repère</span>
                    </span>
                    <p className="title-20 text-ink">
                      {service.mandateOverview.duration}
                    </p>
                    <p className="body-14 text-ink-70">
                      {service.mandateOverview.format}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      href={`/services/${service.slug}`}
                      variant="ink"
                      size="sm"
                    >
                      Découvrir {service.shortTitle}
                    </Button>
                    <Button
                      href={`/consultation?service=${service.slug}`}
                      variant="outline"
                      size="sm"
                      arrow={false}
                    >
                      En discuter
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        title="Vous hésitez entre deux accompagnements ?"
        description="En 30 minutes, nous regardons votre contexte et nous vous recommandons le point d’entrée le plus adapté — souvent un Diagnostic court à prix fixe."
      />
    </>
  );
}
