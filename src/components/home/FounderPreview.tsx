import { siteConfig } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { FounderPortrait } from "@/components/ui/FounderPortrait";

export function FounderPreview() {
  return (
    <section className="border-t border-line bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
        <div {...reveal(0, "left")}>
          <FounderPortrait />
        </div>

        <div {...reveal(120, "right")} className="flex flex-col items-start gap-5">
          <Eyebrow>La fondatrice</Eyebrow>
          <h2 className="heading-48 text-ink">
            {siteConfig.founder.name}, ingénieure industrielle et Ceinture noire
            Lean Six Sigma.
          </h2>
          <p className="body-18 text-ink-70">{siteConfig.founder.bioShort}</p>
          <p className="body-16 text-ink-70">
            De l’aéronautique à la robotique, des dispositifs médicaux au
            secteur public, elle relie rigueur d’ingénierie, écoute du terrain
            et transfert concret des compétences.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/a-propos" variant="outline">
              Qui sommes-nous
            </Button>
            <Button href="/consultation" variant="ink">
              Échanger avec Emna
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
