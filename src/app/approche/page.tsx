import type { Metadata } from "next";
import {
  clientChallenges,
  commitments,
  mandateTimeline,
  methodSteps,
  philosophyPillars,
} from "@/data/approach";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { IconCheck, IconFileCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Approche — Comment nous travaillons avec vos équipes",
  description:
    "Découvrez la philosophie LeanON conseil, notre démarche en 4 étapes (Observer, Prioriser, Transformer, Pérenniser), le déroulement d’un mandat et nos engagements.",
};

export default function ApprochePage() {
  return (
    <>
      <section className="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Accueil", href: "/" }, { label: "Approche" }]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">Notre approche</Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Une démarche structurée, humaine et orientée résultats mesurables.
            </h1>
            <p className="body-18 mt-6 text-fog">
              Nous ne livrons pas un rapport qui reste sur une tablette. Nous
              observons votre terrain, priorisons les chantiers à fort impact,
              co-construisons avec vos équipes et installons les routines qui
              rendent votre organisation autonome.
            </p>
          </div>
        </Container>
      </section>

      {/* Ouverture sur « Vos défis » */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Vos défis au quotidien</Eyebrow>
            <h2 className="heading-48 max-w-[720px] text-ink">
              Avant de parler outils, nous partons de vos réalités terrain.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {clientChallenges.map((challenge, idx) => (
              <article
                key={challenge.number}
                {...reveal(idx * 90)}
                className="card-lift flex flex-col gap-3 rounded-[22px] border border-line bg-white p-7 hover:border-teal-600/60"
              >
                <span className="eyebrow-label text-coral-600">
                  Défi {challenge.number}
                </span>
                <h3 className="title-20 text-ink">{challenge.title}</h3>
                <p className="body-14 text-ink-70">{challenge.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Notre philosophie */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[400px_minmax(0,1fr)]">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Notre philosophie</Eyebrow>
            <h2 className="heading-48 text-ink">
              Transformer avec les gens, pas malgré eux.
            </h2>
            <p className="body-16 text-ink-70">
              Les outils Lean et Six Sigma sont puissants, mais ce sont vos
              équipes qui créent la performance au quotidien. Quatre convictions
              guident chacun de nos mandats.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {philosophyPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                {...reveal(idx * 80)}
                className="card-lift flex flex-col gap-3 rounded-[22px] border border-line bg-sand/70 p-7 hover:border-teal-600/60 hover:bg-white"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-teal-100 text-[13px] font-bold tabular-nums text-teal-800">
                  0{idx + 1}
                </span>
                <h3 className="title-20 text-ink">{pillar.title}</h3>
                <p className="body-14 text-ink-70">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Démarche en 4 étapes : cadre unique sans boîte imbriquée */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div {...reveal()} className="flex flex-col gap-4">
              <Eyebrow className="text-mint">
                La méthode LeanON · 4 étapes
              </Eyebrow>
              <h2 className="heading-48 max-w-[680px] text-white">
                Ce que vous recevez à chaque étape d’un mandat.
              </h2>
            </div>
            <div {...reveal(120)}>
              <Button href="/services/diagnostic" variant="outline-light">
                Commencer par le Diagnostic
              </Button>
            </div>
          </div>

          <ol className="flex flex-col gap-5">
            {methodSteps.map((step, idx) => (
              <li
                key={step.step}
                {...reveal(idx * 90)}
                className="card-lift-dark grid overflow-hidden rounded-[24px] border border-teal-800/80 bg-teal-950/85 hover:border-mint/45 lg:grid-cols-[120px_minmax(0,1.1fr)_minmax(0,0.9fr)]"
              >
                <div className="flex items-baseline gap-3 px-7 pt-7 lg:flex-col lg:gap-1 lg:p-8">
                  <span
                    className={`display-72 tabular-nums ${
                      idx === 0 ? "text-coral-400" : "text-mint"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span className="eyebrow-label text-teal-300">
                    {step.title}
                  </span>
                </div>

                <div className="flex flex-col gap-3 px-7 py-5 lg:py-8 lg:pl-2 lg:pr-8">
                  <h3 className="heading-28 text-white">
                    {step.title} — {step.subtitle}
                  </h3>
                  <p className="body-16 text-teal-100">{step.description}</p>
                  <p className="body-14 text-teal-200/90">
                    <strong className="font-semibold text-white">
                      Votre place :
                    </strong>{" "}
                    {step.clientRole}
                  </p>
                </div>

                {/* Colonne livrable & preuve séparée par un filet propre (sans double cadre) */}
                <div className="flex flex-col justify-center gap-4 border-t border-teal-800/70 bg-night/35 px-7 py-6 lg:border-l lg:border-t-0 lg:p-8">
                  <div className="flex items-start gap-2.5">
                    <IconFileCheck className="mt-0.5 size-4 text-coral-400" />
                    <div>
                      <p className="eyebrow-label text-coral-400">
                        Ce que vous recevez
                      </p>
                      <p className="mt-1 text-[15px] font-semibold text-white">
                        {step.deliverable}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 border-t border-teal-800/70 pt-4">
                    <IconCheck className="mt-0.5 size-4 text-mint" />
                    <div>
                      <p className="eyebrow-label text-teal-300">
                        Preuve terrain
                      </p>
                      <p className="body-14 mt-1 text-teal-100">{step.proof}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Déroulement d'un mandat */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Déroulement d’un mandat</Eyebrow>
            <h2 className="heading-48 text-ink">
              De la consultation exploratoire à votre autonomie.
            </h2>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {mandateTimeline.map((item, idx) => (
              <li
                key={item.stage}
                {...reveal(idx * 90)}
                className="card-lift flex flex-col justify-between gap-5 rounded-[20px] border border-line bg-sand/70 p-6 hover:border-teal-600/60 hover:bg-white"
              >
                <div className="flex flex-col gap-2.5">
                  <span className="eyebrow-label text-coral-600">
                    {item.stage}
                  </span>
                  <p className="text-[13.5px] font-semibold text-teal-800">
                    {item.timing}
                  </p>
                  <p className="body-14 text-ink">{item.whatHappens}</p>
                </div>
                <p className="body-14 border-t border-line pt-4 text-ink-70">
                  <strong className="font-semibold text-ink">
                    Rôle du client :
                  </strong>{" "}
                  {item.clientPart}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Nos engagements */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-10">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Nos engagements</Eyebrow>
            <h2 className="heading-48 text-ink">
              Des règles claires avant même de commencer.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {commitments.map((item, idx) => (
              <div
                key={item.title}
                {...reveal(idx * 90)}
                className="card-lift flex flex-col gap-3 rounded-[22px] border border-line bg-white p-7 hover:border-teal-600/60"
              >
                <div className="flex items-center gap-2.5">
                  <IconCheck className="size-5 text-teal-600" />
                  <span className="eyebrow-label text-teal-700">
                    Engagement 0{idx + 1}
                  </span>
                </div>
                <h3 className="title-20 text-ink">{item.title}</h3>
                <p className="body-14 text-ink-70">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
