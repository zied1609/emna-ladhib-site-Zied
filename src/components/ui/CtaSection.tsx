import { siteConfig } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Button } from "./Button";
import { Container, Eyebrow } from "./Container";

type CtaSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

const meetingPoints = [
  "Nous écoutons votre situation et vos enjeux prioritaires.",
  "Nous identifions ensemble 1 ou 2 pistes concrètes d’amélioration.",
  "Vous savez clairement si et comment LeanON conseil peut vous aider.",
];

export function CtaSection({
  eyebrow = "Consultation exploratoire · 30 minutes",
  title = "Parlons de vos opérations.",
  description = "Un premier échange concret, sans engagement, pour faire le point sur vos défis terrain et repartir avec une idée claire de la suite.",
  buttonLabel = siteConfig.cta.primaryLabel,
  href = siteConfig.cta.href,
  secondaryHref = "/ressources#autodiagnostic",
  secondaryLabel = "Faire l’autodiagnostic Lean gratuit",
}: CtaSectionProps) {
  return (
    <section className="border-t border-line bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div {...reveal()} className="flex flex-col gap-5">
            <Eyebrow className="text-teal-800">{eyebrow}</Eyebrow>
            <h2 className="heading-48 text-ink">{title}</h2>
            <p className="body-18 max-w-[620px] text-ink-70">{description}</p>
            <ol className="mt-2 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
              {meetingPoints.map((point, index) => (
                <li key={point} className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold tabular-nums text-coral-600">
                    0{index + 1}
                  </span>
                  <span className="body-14 font-medium text-ink">{point}</span>
                </li>
              ))}
            </ol>
          </div>

          <div
            {...reveal(140, "right")}
            className="flex flex-col gap-4 rounded-[24px] bg-ink p-7 text-white sm:p-8"
          >
            <p className="eyebrow-label text-mint">Prochaine étape</p>
            <p className="title-20 text-white">
              Choisissez un créneau en ligne ou décrivez votre besoin en 2
              minutes.
            </p>
            <p className="body-14 text-teal-200">
              {siteConfig.contact.consultationDuration} ·{" "}
              {siteConfig.contact.responseSla}.
            </p>
            <div className="mt-2 flex flex-col gap-3">
              <Button href={href} variant="coral" className="w-full">
                {buttonLabel}
              </Button>
              <Button
                href={secondaryHref}
                variant="outline-light"
                arrow={false}
                className="w-full"
              >
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
