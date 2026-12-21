import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="mx-auto flex max-w-[640px] flex-col items-start gap-5 rounded-[28px] border border-line bg-white p-8 sm:p-12">
          <Eyebrow className="text-coral-600">Erreur 404</Eyebrow>
          <h1 className="heading-48 text-ink">Cette page est introuvable.</h1>
          <p className="body-16 text-ink-70">
            Le lien que vous avez suivi n’existe plus ou a été déplacé. Vous
            pouvez revenir à l’accueil, parcourir nos 5 services ou réserver
            directement une consultation exploratoire.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/" variant="ink">
              Retour à l’accueil
            </Button>
            <Button href="/services" variant="outline" arrow={false}>
              Voir nos services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
