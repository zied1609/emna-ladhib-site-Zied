import Link from "next/link";
import { services, type ServiceSlug } from "@/data/services";
import { reveal } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { IconArrowRight, IconClock } from "@/components/ui/Icons";

const shortDurations: Record<ServiceSlug, string> = {
  diagnostic: "2 à 4 semaines · Prix fixe",
  "gestion-de-la-performance": "8 à 16 semaines",
  "transformation-lean": "6 semaines à 6 mois",
  coaching: "Cycles de 3 à 6 mois",
  formation: "½ journée à parcours",
};

export function ServicesOverview() {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow className="text-mint">Nos services</Eyebrow>
            <h2 className="heading-48 max-w-[660px] text-white">
              Cinq façons concrètes de faire progresser vos opérations.
            </h2>
          </div>
          <div {...reveal(100)}>
            <Button href="/services" variant="outline-light">
              Comparer nos 5 services
            </Button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              {...reveal(idx * 70)}
              className={`card-lift-dark group flex flex-col justify-between gap-7 rounded-[22px] border p-7 ${
                idx === 0
                  ? "border-coral-500/60 bg-teal-950 hover:border-coral-400"
                  : "border-teal-800/80 bg-teal-950/60 hover:border-mint/50 hover:bg-teal-950"
              }`}
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-900 text-[13px] font-bold tabular-nums text-coral-400 transition-colors group-hover:bg-coral-500 group-hover:text-night">
                    {service.number}
                  </span>
                  {service.badge ? (
                    <span className="rounded-full bg-coral-500/15 px-3 py-1 text-[12px] font-semibold text-coral-300">
                      {service.badge}
                    </span>
                  ) : null}
                </div>
                <h3 className="heading-28 text-white transition-colors group-hover:text-mint">
                  {service.shortTitle}
                </h3>
                <p className="body-16 text-teal-100/90">{service.cardBenefit}</p>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-teal-800/80 pt-5">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-teal-200/85">
                  <IconClock className="size-4 text-teal-300/80" />
                  <span>{shortDurations[service.slug]}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] font-semibold text-mint transition-transform group-hover:translate-x-0.5 group-hover:text-white">
                  <span>En savoir plus</span>
                  <IconArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}

          {/* Carte d'orientation vers la consultation */}
          <article
            {...reveal(360)}
            className="card-lift-dark flex flex-col justify-between gap-7 rounded-[22px] border border-teal-400/30 bg-teal-900/45 p-7"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-semibold text-mint">
                Besoin d’orientation ?
              </span>
              <h3 className="heading-28 text-white">
                Vous ne savez pas encore par où commencer ?
              </h3>
              <p className="body-16 text-teal-100/90">
                En 30 minutes, nous clarifions votre point de départ et le format
                le plus rentable pour votre équipe.
              </p>
            </div>
            <div>
              <Button href="/consultation" variant="coral" size="sm">
                Réserver une consultation
              </Button>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
