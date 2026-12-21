import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container, Eyebrow } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Politique de confidentialité (Loi 25)",
  description:
    "Politique de protection des renseignements personnels de LeanON conseil conforme à la Loi 25 du Québec.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <section className="bg-night pb-12 pt-12 text-white sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Politique de confidentialité (Loi 25)" },
            ]}
          />
          <Eyebrow className="text-mint">Protection des renseignements personnels</Eyebrow>
          <h1 className="heading-48 mt-4 text-mist">
            Politique de confidentialité (Loi 25 — Québec)
          </h1>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto flex max-w-[780px] flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="heading-28 text-ink">
                1. Responsable de la protection des renseignements personnels
              </h2>
              <p className="body-16 text-ink-70">
                Conformément à la Loi sur la protection des renseignements
                personnels dans le secteur privé (Loi 25 du Québec), la personne
                responsable de la protection des renseignements personnels pour{" "}
                <strong className="font-semibold text-ink">
                  {siteConfig.brandName}
                </strong>{" "}
                est{" "}
                <strong className="font-semibold text-ink">
                  {siteConfig.founder.name}
                </strong>
                . Vous pouvez la joindre à{" "}
                <a
                  href={`mailto:${siteConfig.contact.emailAdmin}`}
                  className="font-semibold text-teal-800 underline"
                >
                  {siteConfig.contact.emailAdmin}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="heading-28 text-ink">
                2. Renseignements recueillis et finalités
              </h2>
              <p className="body-16 text-ink-70">
                Nous recueillons uniquement les renseignements que vous nous
                transmettez volontairement via nos formulaires : nom, poste,
                organisation, adresse courriel, numéro de téléphone (facultatif)
                et description de votre besoin. Ces renseignements servent
                exclusivement à :
              </p>
              <ul className="flex flex-col gap-2 pl-5 text-ink-70 list-disc">
                <li>Répondre à votre demande de consultation exploratoire ou de soumission ;</li>
                <li>Vous transmettre les outils téléchargeables demandés (ex. autodiagnostic Lean et gabarit A3) ;</li>
                <li>Vous envoyer notre infolettre mensuelle si vous y avez expressément consenti.</li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="heading-28 text-ink">
                3. Conservation, sécurité et non-revente
              </h2>
              <p className="body-16 text-ink-70">
                LeanON conseil ne vend, ne loue et ne cède jamais vos
                renseignements personnels à des tiers. Les données sont
                conservées uniquement pour la durée nécessaire à la relation
                d’affaires ou jusqu’au retrait de votre consentement.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="heading-28 text-ink">
                4. Vos droits (accès, rectification, retrait)
              </h2>
              <p className="body-16 text-ink-70">
                Vous pouvez en tout temps demander l’accès à vos renseignements
                personnels, leur rectification ou leur suppression, ainsi que
                retirer votre consentement à l’infolettre en écrivant à{" "}
                <a
                  href={`mailto:${siteConfig.contact.emailAdmin}`}
                  className="font-semibold text-teal-800 underline"
                >
                  {siteConfig.contact.emailAdmin}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
