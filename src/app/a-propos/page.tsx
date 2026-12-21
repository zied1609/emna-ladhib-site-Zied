import type { Metadata } from "next";
import {
  companyValues,
  siteConfig,
  toolboxCategories,
  workingPrinciples,
} from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { FounderPortrait } from "@/components/ui/FounderPortrait";
import { IconCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "À propos — Emna Ladhib & LeanON conseil",
  description:
    "Découvrez la fondatrice de LeanON conseil, Emna Ladhib (B. ing., Ceinture noire Lean Six Sigma), nos valeurs, notre façon de travailler et notre boîte à outils.",
};

export default function AProposPage() {
  return (
    <>
      <section className="bg-night pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]}
          />
          <div className="max-w-[780px]">
            <Eyebrow className="text-mint">Pourquoi LeanON conseil</Eyebrow>
            <h1 className="display-72 mt-4 text-mist">
              Mettre la rigueur du Lean au service des personnes qui font
              tourner vos opérations.
            </h1>
            <p className="body-18 mt-6 text-fog">
              LeanON conseil est née d’un constat simple observé sur le terrain
              pendant plus de 12 ans : les transformations qui réussissent sont
              celles qui allient la précision de l’ingénierie industrielle au
              respect profond des équipes.
            </p>
          </div>
        </Container>
      </section>

      {/* La fondatrice */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
          <div {...reveal(0, "left")}>
            <FounderPortrait />
          </div>

          <div
            {...reveal(100, "right")}
            className="flex flex-col items-start gap-5"
          >
            <Eyebrow>La fondatrice</Eyebrow>
            <h2 className="heading-48 text-ink">
              {siteConfig.founder.name}, {siteConfig.founder.credentials}
            </h2>
            <p className="body-18 text-ink-70">
              Diplômée en génie industriel de{" "}
              <strong className="font-semibold text-ink">
                Polytechnique Montréal
              </strong>{" "}
              et certifiée{" "}
              <strong className="font-semibold text-ink">
                Ceinture noire Lean Six Sigma (LSSBB)
              </strong>
              , Emna cumule plus de 12 ans d’expérience terrain au cœur
              d’environnements exigeants : aéronautique, dispositifs médicaux,
              robotique, énergie et secteur public.
            </p>
            <p className="body-16 text-ink-70">
              Elle a mené des diagnostics de maturité adoptés à l’échelle
              multisites, structuré des chaînes d’approvisionnement, implanté la
              production en cellules, accompagné l’expansion internationale
              entre le Québec et les États-Unis, et formé des cohortes de
              ceintures blanche à verte Lean Six Sigma.
            </p>
            <p className="body-16 text-ink-70">
              <strong className="font-semibold text-ink">
                Notre mission :
              </strong>{" "}
              aider les organisations à éliminer ce qui freine leur performance
              en outillant leurs gestionnaires et leurs équipes pour qu’ils
              maintiennent et amplifient leurs gains en toute autonomie.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href={siteConfig.founder.linkedinUrl} variant="outline">
                Voir le profil LinkedIn
              </Button>
              <Button href="/realisations" variant="ink">
                Explorer ses réalisations
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Nos valeurs traduites en comportements concrets */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div {...reveal()} className="flex flex-col gap-3">
              <Eyebrow>Nos valeurs</Eyebrow>
              <h2 className="heading-48 text-ink">
                Quatre valeurs traduites en comportements concrets.
              </h2>
            </div>
            <p
              {...reveal(120)}
              className="inline-flex items-center gap-2.5 rounded-full border border-coral-200 bg-coral-50 px-5 py-3 text-[14.5px] font-semibold text-coral-700"
            >
              <IconCheck className="size-4 text-coral-600" />
              <span>Gain mesurable dès le départ, sans surprise à la fin.</span>
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {companyValues.map((value, idx) => (
              <article
                key={value.title}
                {...reveal(idx * 90)}
                className="card-lift flex flex-col gap-3 rounded-[22px] border border-line bg-white p-7 hover:border-teal-600/60 sm:p-8"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-coral-50 text-[13px] font-bold tabular-nums text-coral-600">
                  0{idx + 1}
                </span>
                <h3 className="heading-28 text-ink">{value.title}</h3>
                <p className="body-16 font-semibold text-teal-800">
                  {value.summary}
                </p>
                <p className="body-14 text-ink-70">{value.behavior}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Notre façon de travailler */}
      <section className="border-t border-line bg-white py-20 sm:py-24">
        <Container className="flex flex-col gap-12">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow>Notre façon de travailler</Eyebrow>
            <h2 className="heading-48 text-ink">
              Sur le terrain, à l’écoute et un pas à la fois.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workingPrinciples.map((item, idx) => (
              <div
                key={item.number}
                {...reveal(idx * 80)}
                className="card-lift flex flex-col gap-3 rounded-[20px] border border-line bg-sand/70 p-6 hover:border-teal-600/60 hover:bg-white"
              >
                <span className="text-[13px] font-bold tabular-nums text-teal-700">
                  {item.number}
                </span>
                <h3 className="title-20 text-ink">{item.title}</h3>
                <p className="body-14 text-ink-70">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Boîte à outils en pastilles */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <Container className="flex flex-col gap-12">
          <div {...reveal()} className="flex flex-col gap-3">
            <Eyebrow className="text-mint">Boîte à outils</Eyebrow>
            <h2 className="heading-48 text-white">
              Des méthodes reconnues, choisies selon votre réalité.
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {toolboxCategories.map((group, idx) => (
              <div
                key={group.category}
                {...reveal(idx * 90)}
                className="card-lift-dark flex flex-col gap-5 rounded-[22px] border border-teal-800/80 bg-teal-950 p-7 hover:border-mint/45"
              >
                <h3 className="eyebrow-label text-mint">{group.category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-teal-700/80 bg-ink px-3.5 py-1.5 text-[13.5px] font-semibold text-white"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Réseau de partenaires — mise en page ouverte sans double cadre */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div
            {...reveal()}
            className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16"
          >
            <div className="flex flex-col gap-4">
              <Eyebrow>Réseau de partenaires</Eyebrow>
              <h2 className="heading-36 text-ink">
                La proximité d’une fondatrice impliquée, la capacité d’un réseau
                d’experts associés.
              </h2>
              <p className="body-16 text-ink-70">
                Pour les mandats multisites ou les transformations qui
                mobilisent plusieurs expertises simultanément (gestion du
                changement, génie industriel, Power BI, formation à grande
                échelle), LeanON conseil s’appuie sur un réseau sélectif de
                spécialistes associés partageant les mêmes standards de rigueur
                et d’éthique.
              </p>
            </div>
            <div className="flex flex-col gap-3 border-t-2 border-coral-500 pt-6 lg:border-l lg:border-t-0 lg:border-line lg:pl-10 lg:pt-0">
              <p className="eyebrow-label text-coral-600">Votre avantage</p>
              <p className="heading-28 text-ink">
                Un seul point de contact responsable.
              </p>
              <p className="body-16 text-ink-70">
                Emna reste personnellement engagée dans la direction de votre
                mandat, tout en mobilisant les renforts pertinents lorsque la
                taille du projet l’exige.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
