import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";

export function HomeHero() {
  return (
    <section className="bg-night pb-16 pt-10 sm:pb-20 sm:pt-14">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow className="text-mint">
            LeanON conseil · Excellence opérationnelle &amp; Lean Six Sigma
          </Eyebrow>

          <h1 className="display-72 text-mist">
            Réduisez vos délais et vos gaspillages{" "}
            <span className="text-mint">avec vos équipes</span>.
          </h1>

          <p className="body-18 max-w-[560px] text-fog">
            Nous accompagnons les{" "}
            <strong className="font-semibold text-white">
              PME manufacturières, grandes entreprises industrielles et
              organisations publiques
            </strong>{" "}
            au Québec en diagnostic terrain, gestion de la performance,
            transformation Lean, coaching et formation.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
            <Button href={siteConfig.cta.href} variant="coral">
              {siteConfig.cta.primaryLabel}
            </Button>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-mist underline decoration-teal-400/70 underline-offset-4 transition-colors hover:text-mint"
            >
              <span>Voir nos services</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="meta-label text-teal-200/80">
            {siteConfig.contact.consultationDuration} ·{" "}
            {siteConfig.contact.responseSla}
          </p>
        </div>

        {/* Photo atelier dégagée : les visages et le tableau restent 100 % visibles */}
        <figure className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-[24px] border border-teal-800/70 bg-ink">
          <div className="relative aspect-[4/3.7] w-full">
            <Image
              src="/figma/hero-atelier-gemba.png"
              alt="Équipe en atelier terrain devant un tableau d’amélioration continue lors d’une marche Gemba"
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-teal-800/80 bg-teal-950/95 px-6 py-4">
            <div>
              <p className="text-[14px] font-semibold text-white">
                Marche terrain (Gemba) &amp; co-construction
              </p>
              <p className="text-[13px] text-teal-200/85">
                Des résultats mesurés sur le plancher, portés par vos équipes.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-teal-900 px-3 py-1 text-[12px] font-semibold tabular-nums text-mint">
              1 000+ employés accompagnés
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
