import { trustCredentials, trustMetrics } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { CreativeLogoRibbon } from "@/components/ui/OrganizationLogos";

export function TrustBand() {
  return (
    <section
      aria-label="Crédibilité et références"
      className="border-b border-line bg-white py-12 sm:py-14"
    >
      <Container className="flex flex-col gap-10">
        {/* Credentials sobres en ligne */}
        <div
          {...reveal()}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-6 text-[13.5px] font-medium text-ink-70"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {trustCredentials.map((cred) => (
              <span key={cred} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-coral-500"
                />
                <span className="text-ink">{cred}</span>
              </span>
            ))}
          </div>
          <span className="text-[13px] font-semibold text-teal-800">
            Grand Montréal &amp; Québec
          </span>
        </div>

        {/* 4 chiffres clés en grille architecturale ouverte (sans boîtes empilées) */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {trustMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              {...reveal(idx * 80)}
              className={`flex flex-col gap-1.5 ${
                idx === 0
                  ? "lg:pr-8"
                  : idx === trustMetrics.length - 1
                    ? "lg:pl-8"
                    : "lg:px-8"
              }`}
            >
              <p className="heading-36 text-ink">
                <CountUp
                  to={metric.value}
                  suffix={metric.suffix}
                  delay={idx * 90}
                />
              </p>
              <p className="body-14 text-ink-70">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Bandeau horizontal de logos défilants — uniquement les références */}
        <div {...reveal(160)} className="border-t border-line pt-8">
          <CreativeLogoRibbon />
        </div>
      </Container>
    </section>
  );
}
