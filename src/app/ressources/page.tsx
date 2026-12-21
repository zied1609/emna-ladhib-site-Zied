import type { Metadata } from "next";
import Link from "next/link";
import { articles, generalFaq } from "@/data/resources";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LeanSelfAssessment } from "@/components/ressources/LeanSelfAssessment";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IconArrowRight, IconClock } from "@/components/ui/Icons";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export const metadata: Metadata = {
  title: "Ressources — Autodiagnostic Lean gratuit, blogue et FAQ",
  description:
    "Évaluez gratuitement la maturité Lean de vos opérations, téléchargez notre gabarit A3, lisez nos articles pratiques et consultez la FAQ LeanON conseil.",
};

export default function RessourcesPage() {
  return (
    <>
      <section className="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Accueil", href: "/" }, { label: "Ressources" }]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">Ressources pratiques</Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Des outils concrets pour passer à l’action à votre rythme.
            </h1>
            <p className="body-18 mt-6 text-fog">
              Pas encore prêt à lancer un mandat ? Faites le point en 3 minutes
              avec notre autodiagnostic Lean gratuit, téléchargez un gabarit A3
              ou explorez nos guides terrain.
            </p>
          </div>
        </Container>
      </section>

      {/* Autodiagnostic Lean gratuit */}
      <section id="autodiagnostic" className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Outil gratuit · 3 minutes</Eyebrow>
            <h2 className="heading-48 text-ink">
              Autodiagnostic de maturité Lean &amp; gabarit A3.
            </h2>
            <p className="body-16 max-w-[660px] text-ink-70">
              Répondez à 8 questions simples sur vos flux, votre pilotage
              quotidien, vos standards et le leadership d’équipe pour obtenir
              votre score et télécharger notre gabarit A3.
            </p>
          </div>

          <LeanSelfAssessment />
        </Container>
      </section>

      {/* Blogue avec surélévation au survol */}
      <section id="blogue" className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Blogue terrain</Eyebrow>
            <h2 className="heading-48 text-ink">
              Articles courts et directement applicables.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {articles.map((article, idx) => (
              <Link
                key={article.slug}
                href={`/ressources/${article.slug}`}
                {...reveal(idx * 90)}
                className="card-lift group flex flex-col justify-between gap-6 rounded-[22px] border border-line bg-sand/70 p-7 hover:border-teal-600/60 hover:bg-white"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="rounded-full bg-white px-3 py-1 font-semibold text-teal-800 ring-1 ring-line/80">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink-40">
                      <IconClock className="size-3.5" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>
                  <h3 className="heading-28 text-ink transition-colors group-hover:text-teal-800">
                    {article.title}
                  </h3>
                  <p className="body-14 text-ink-70">{article.excerpt}</p>
                </div>

                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="text-[14px] font-semibold text-teal-800 group-hover:text-coral-600">
                    Lire l’article
                  </span>
                  <IconArrowRight className="size-4 text-teal-800 transition-transform group-hover:translate-x-1 group-hover:text-coral-600" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Infolettre — bande ouverte sans double cadre */}
      <section id="infolettre" className="border-t border-line bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px]">
            <div className="flex flex-col gap-3">
              <Eyebrow>Infolettre LeanON</Eyebrow>
              <h2 className="heading-36 text-ink">
                Un outil pratique par mois dans votre boîte de réception.
              </h2>
              <p className="body-16 max-w-[580px] text-ink-70">
                Nouveaux articles terrain, gabarits téléchargeables, prochaines
                cohortes de formation Lean Six Sigma et événements au Québec.
              </p>
            </div>
            <NewsletterForm theme="light" />
          </div>
        </Container>
      </section>

      {/* FAQ générale */}
      <section id="faq" className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>FAQ générale</Eyebrow>
            <h2 className="heading-36 text-ink">
              Durée, coûts, implication et région desservie.
            </h2>
            <p className="body-14 text-ink-70">
              Les réponses aux questions les plus fréquentes avant de démarrer
              une démarche avec LeanON conseil.
            </p>
          </div>
          <div {...reveal(100)}>
            <FaqAccordion items={generalFaq} />
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
