import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/data/site";
import { ConsultationBooking } from "@/components/consultation/ConsultationBooking";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container, Eyebrow } from "@/components/ui/Container";
import { FounderPortrait } from "@/components/ui/FounderPortrait";
import {
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Réservez votre consultation exploratoire",
  description:
    "Planifiez une consultation exploratoire de 30 minutes sans engagement avec Emna Ladhib (LeanON conseil). Choisissez un créneau ou complétez le formulaire court en 2 étapes.",
};

const meetingHighlights = [
  {
    number: "01",
    title: "Nous écoutons votre situation",
    text: "Vos délais, goulots, enjeux de gestion ou objectifs de formation — en toute confidentialité.",
  },
  {
    number: "02",
    title: "Nous identifions 1 ou 2 pistes concrètes",
    text: "Vous repartez déjà avec un regard neutre d’ingénierie industrielle sur votre priorité immédiate.",
  },
  {
    number: "03",
    title: "Vous savez si et comment LeanON peut aider",
    text: "Sans pression commerciale : si nous pouvons apporter une valeur mesurable, nous vous proposons un point d’entrée clair.",
  },
];

export default function ConsultationPage() {
  return (
    <>
      <section className="bg-night pb-14 pt-12 text-white sm:pb-16 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Consultation exploratoire" },
            ]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">
              30 minutes · Sans engagement
            </Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Réservez votre consultation exploratoire.
            </h1>
            <p className="body-18 mt-5 text-fog">
              Choisissez directement un créneau en ligne ou décrivez votre
              besoin en 2 étapes courtes. {siteConfig.contact.responseSla}.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          {/* Formulaire 2 étapes + Option calendrier */}
          <Suspense
            fallback={
              <div className="rounded-[24px] border border-line bg-white p-8 text-ink-70">
                Chargement du module de réservation…
              </div>
            }
          >
            <ConsultationBooking />
          </Suspense>

          {/* Colonne réassurance : ce qui se passe + fondatrice + coordonnées alignées */}
          <aside className="flex flex-col gap-6">
            <div className="rounded-[22px] border border-line bg-white p-6 sm:p-7">
              <p className="eyebrow-label text-teal-700">
                Ce qui se passe pendant la rencontre
              </p>
              <ol className="mt-5 flex flex-col gap-4">
                {meetingHighlights.map((item) => (
                  <li key={item.number} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-coral-50 text-[12px] font-bold tabular-nums text-coral-600">
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="body-14 mt-0.5 text-ink-70">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <FounderPortrait compact />

            <div className="rounded-[22px] border border-line bg-white p-6 sm:p-7">
              <p className="eyebrow-label text-ink-70">Coordonnées directes</p>
              <dl className="mt-5 flex flex-col gap-4 text-[15px]">
                <div className="flex items-start gap-3">
                  <IconPhone className="mt-0.5 size-[18px] text-teal-700" />
                  <div>
                    <dt className="text-[12.5px] font-medium text-ink-40">
                      Téléphone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="font-semibold tabular-nums text-ink hover:text-teal-700"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconMail className="mt-0.5 size-[18px] text-teal-700" />
                  <div>
                    <dt className="text-[12.5px] font-medium text-ink-40">
                      Courriels
                    </dt>
                    <dd className="mt-0.5 flex flex-col gap-0.5">
                      <a
                        href={`mailto:${siteConfig.contact.emailPrimary}`}
                        className="font-semibold text-ink hover:text-teal-700"
                      >
                        {siteConfig.contact.emailPrimary}
                      </a>
                      <a
                        href={`mailto:${siteConfig.contact.emailAdmin}`}
                        className="body-14 text-ink-70 hover:text-teal-700"
                      >
                        {siteConfig.contact.emailAdmin}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconMapPin className="mt-0.5 size-[18px] text-teal-700" />
                  <div>
                    <dt className="text-[12.5px] font-medium text-ink-40">
                      Région desservie
                    </dt>
                    <dd className="body-14 mt-0.5 text-ink-70">
                      {siteConfig.contact.region}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconClock className="mt-0.5 size-[18px] text-teal-700" />
                  <div>
                    <dt className="text-[12.5px] font-medium text-ink-40">
                      Délai de réponse
                    </dt>
                    <dd className="body-14 mt-0.5 font-medium text-ink">
                      {siteConfig.contact.responseSla}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
