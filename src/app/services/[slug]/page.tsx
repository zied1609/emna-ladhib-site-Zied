import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudyBySlug, sectorLabels } from "@/data/cases";
import { getServiceBySlug, services } from "@/data/services";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFileCheck,
} from "@/components/ui/Icons";

export const instant = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service introuvable" };
  }
  return {
    title: `${service.shortTitle} — Services`,
    description: `${service.outcomeTitle} ${service.audienceSubtitle}`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedCase = getCaseStudyBySlug(service.featuredCaseSlug);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* 1. Hero — Titre = résultat obtenu, sous-titre = à qui il s'adresse */}
      <section className="bg-night pb-16 pt-12 text-white sm:pb-24 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.shortTitle },
            ]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="flex flex-col items-start gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow className="text-mint">
                  Service {service.number} · {service.shortTitle}
                </Eyebrow>
                {service.badge ? (
                  <span className="rounded-full bg-coral-500/20 px-3 py-1 text-[12px] font-semibold text-coral-300">
                    {service.badge}
                  </span>
                ) : null}
              </div>

              <h1 className="display-72 text-mist">{service.outcomeTitle}</h1>
              <p className="body-18 max-w-[600px] text-fog">
                {service.audienceSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  href={`/consultation?service=${service.slug}`}
                  variant="coral"
                >
                  {service.ctaLabel}
                </Button>
                <Button href="/approche" variant="outline-light" arrow={false}>
                  Voir notre démarche
                </Button>
              </div>
            </div>

            {/* Cadre média + métadonnées unifié (sans double bordure) */}
            <div className="overflow-hidden rounded-[24px] border border-teal-800/80 bg-teal-950">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <dl className="grid gap-4 border-t border-teal-800/80 p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <dt className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-teal-300">
                    <IconClock className="size-4 text-mint" />
                    <span>Durée indicative</span>
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-white">
                    {service.mandateOverview.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12.5px] font-medium text-teal-300">
                    Cadre
                  </dt>
                  <dd className="mt-1 text-[14px] text-teal-100">
                    {service.mandateOverview.pricingNote}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Les signes que vous en avez besoin */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Quand agir</Eyebrow>
            <h2 className="heading-48 text-ink">
              Les signes que vous avez besoin de ce service.
            </h2>
          </div>

          <ul className="grid gap-5 md:grid-cols-2">
            {service.signs.map((sign, idx) => (
              <li
                key={sign}
                {...reveal(idx * 80)}
                className="card-lift flex items-start gap-4 rounded-[20px] border border-line bg-white p-6 hover:border-teal-600/60"
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-coral-50 text-[13px] font-bold tabular-nums text-coral-600">
                  0{idx + 1}
                </span>
                <p className="body-16 font-medium text-ink">{sign}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Ce que comprend le mandat (périmètre, étapes, durée, livrables) */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-14">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div {...reveal()} className="flex flex-col gap-4">
              <Eyebrow>Contenu du mandat</Eyebrow>
              <h2 className="heading-48 text-ink">
                Ce que comprend l’accompagnement.
              </h2>
              <p className="body-16 text-ink-70">
                {service.mandateOverview.format}. Durée habituelle :{" "}
                <strong className="font-semibold text-ink">
                  {service.mandateOverview.duration}
                </strong>
                .
              </p>
            </div>

            <ul
              {...reveal(100)}
              className="flex flex-col gap-3.5 rounded-[22px] border border-line bg-sand/70 p-7"
            >
              {service.mandateScope.map((item) => (
                <li
                  key={item}
                  className="body-16 flex items-start gap-3 text-ink"
                >
                  <IconCheck className="mt-[3px] size-5 text-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="heading-28 text-ink">
              Déroulement et livrables étape par étape
            </h3>
            <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {service.steps.map((step, idx) => (
                <li
                  key={step.title}
                  {...reveal(idx * 80)}
                  className="card-lift flex flex-col justify-between gap-6 rounded-[20px] border border-line bg-white p-6 hover:border-teal-600/60"
                >
                  <div className="flex flex-col gap-2.5">
                    <span className="eyebrow-label text-coral-600">
                      {step.phase}
                    </span>
                    <h4 className="title-20 text-ink">{step.title}</h4>
                    <p className="body-14 text-ink-70">{step.detail}</p>
                  </div>
                  <div className="flex items-start gap-2.5 border-t border-line pt-4">
                    <IconFileCheck className="mt-0.5 size-4 text-teal-700" />
                    <div>
                      <p className="text-[12px] font-medium text-ink-40">
                        Livrable
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-semibold text-teal-800">
                        {step.deliverable}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* 4. Les résultats visés (indicateurs) */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow className="text-mint">Résultats visés</Eyebrow>
            <h2 className="heading-48 text-white">
              Les indicateurs que nous suivons ensemble.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {service.targetIndicators.map((ind, idx) => (
              <div
                key={ind.metric}
                {...reveal(idx * 90)}
                className="card-lift-dark flex flex-col gap-2 rounded-[22px] border border-teal-800/80 bg-teal-950 p-7"
              >
                <p className="heading-36 text-mint">{ind.metric}</p>
                <p className="body-16 text-teal-100">{ind.description}</p>
              </div>
            ))}
          </div>

          {service.slug === "formation" ? (
            <div
              {...reveal(240)}
              className="mt-2 grid items-center gap-6 rounded-[22px] border border-coral-500/40 bg-teal-950/90 p-7 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="flex flex-col gap-2">
                <p className="eyebrow-label text-coral-400">
                  Loi sur les compétences (Québec) · 1 % de la masse salariale
                </p>
                <h3 className="heading-28 text-white">
                  Des formations structurées pour votre plan de développement
                  des compétences.
                </h3>
                <p className="body-14 max-w-[740px] text-teal-100">
                  Chaque parcours inclut un plan de cours détaillé, des
                  objectifs pédagogiques mesurables et une attestation de
                  présence pour faciliter la comptabilisation dans le 1 % de la
                  masse salariale (conditions d’admissibilité confirmées lors de
                  la soumission).
                </p>
              </div>
              <Button
                href="/consultation?service=formation"
                variant="coral"
                size="sm"
              >
                Vérifier votre admissibilité
              </Button>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 5. Un cas client et un témoignage */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {relatedCase ? (
            <article
              {...reveal()}
              className="flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-white p-8 sm:p-10"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Eyebrow>Cas concret associé</Eyebrow>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-[12.5px] font-semibold text-teal-800">
                    {sectorLabels[relatedCase.sector]} ·{" "}
                    {relatedCase.organization}
                  </span>
                </div>
                <h2 className="heading-36 text-ink">{relatedCase.title}</h2>
                <p className="body-16 text-ink-70">{relatedCase.summary}</p>
                <ul className="mt-1 flex flex-col gap-2.5">
                  {relatedCase.results.map((res) => (
                    <li
                      key={res}
                      className="body-14 flex items-start gap-2.5 font-medium text-ink"
                    >
                      <IconCheck className="mt-0.5 size-[18px] text-coral-500" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link
                  href={`/realisations#${relatedCase.slug}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-teal-800 transition-colors hover:text-coral-600"
                >
                  <span>Voir toutes nos réalisations</span>
                  <IconArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ) : null}

          <figure
            {...reveal(120, "right")}
            className="flex flex-col justify-between gap-8 rounded-[24px] bg-ink p-8 text-white sm:p-10"
          >
            <blockquote className="heading-28 text-white">
              « {service.testimonial.quote} »
            </blockquote>
            <figcaption className="border-t border-teal-800 pt-5">
              <p className="title-20 text-white">{service.testimonial.author}</p>
              <p className="body-14 text-teal-200">
                {service.testimonial.role} · {service.testimonial.organization}
              </p>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* 6. FAQ du service */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="heading-36 text-ink">
              Tout savoir sur {service.shortTitle.toLowerCase()}.
            </h2>
            <p className="body-14 text-ink-70">
              D’autres questions sur le format ou la durée ? Nous y répondons
              lors de la consultation exploratoire.
            </p>
          </div>
          <div {...reveal(100)}>
            <FaqAccordion items={service.faq} />
          </div>
        </Container>
      </section>

      {/* Maillage interne vers les autres services avec surélévation */}
      <section className="border-t border-line bg-white py-16">
        <Container className="flex flex-col gap-6">
          <p className="eyebrow-label text-ink-70">
            Découvrir aussi nos autres services
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="card-lift group flex flex-col justify-between gap-3 rounded-[20px] border border-line bg-white p-5 hover:border-teal-600/60"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-bold tabular-nums text-coral-600">
                    {item.number}
                  </span>
                  <span className="title-20 text-ink transition-colors group-hover:text-teal-800">
                    {item.shortTitle}
                  </span>
                  <span className="body-14 text-ink-70">
                    {item.navDescription}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-teal-800 group-hover:text-coral-600">
                  <span>Explorer</span>
                  <IconArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. CTA « Discuter de votre ... » avec service présélectionné */}
      <CtaSection
        eyebrow={`Prochaine étape · ${service.shortTitle}`}
        title={`${service.ctaLabel}.`}
        description="Réservez votre consultation exploratoire de 30 minutes : votre besoin est déjà présélectionné dans le formulaire pour gagner du temps."
        buttonLabel={service.ctaLabel}
        href={`/consultation?service=${service.slug}`}
      />
    </>
  );
}
