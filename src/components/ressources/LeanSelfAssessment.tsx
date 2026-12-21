"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { selfAssessmentQuestions } from "@/data/resources";
import { Button } from "@/components/ui/Button";

const scaleOptions = [
  { value: 1, label: "Rarement" },
  { value: 2, label: "Parfois" },
  { value: 3, label: "Souvent" },
  { value: 4, label: "Systématiquement" },
] as const;

type AxisName =
  | "Flux & gaspillages"
  | "Pilotage & KPI"
  | "Standards & qualité"
  | "Leadership & autonomie";

const axesOrder: AxisName[] = [
  "Flux & gaspillages",
  "Pilotage & KPI",
  "Standards & qualité",
  "Leadership & autonomie",
];

type LevelResult = {
  title: string;
  summary: string;
  recommendedSlug: string;
  recommendedLabel: string;
};

function getMaturityProfile(percent: number): LevelResult {
  if (percent < 45) {
    return {
      title: "Maturité initiale — fort potentiel de gains rapides",
      summary:
        "Vos équipes compensent beaucoup par leur débrouillardise. Un Diagnostic opérationnel court (2 à 4 semaines à prix fixe) permettra de cibler vos 2 ou 3 chantiers les plus rentables sans vous disperser.",
      recommendedSlug: "diagnostic",
      recommendedLabel: "Diagnostic opérationnel",
    };
  }
  if (percent < 75) {
    return {
      title: "Maturité intermédiaire — bases présentes, ancrage à renforcer",
      summary:
        "De bonnes pratiques existent déjà, mais les résultats varient selon les équipes ou les urgences. Structurer vos flux clés et installer des rituels DMS consolidera vos gains.",
      recommendedSlug: "gestion-de-la-performance",
      recommendedLabel: "Gestion de la performance",
    };
  }
  return {
    title: "Maturité avancée — prêt pour l’accélération et l’autonomie",
    summary:
      "Votre organisation possède déjà une discipline solide. Le Coaching Kata/leadership ou la standardisation multisites vous aideront à franchir le prochain palier.",
    recommendedSlug: "coaching",
    recommendedLabel: "Coaching & Leadership",
  };
}

export function LeanSelfAssessment() {
  const emailId = useId();
  const consentId = useId();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === selfAssessmentQuestions.length;

  const totalScore = Object.values(answers).reduce((acc, v) => acc + v, 0);
  const maxScore = selfAssessmentQuestions.length * 4;
  const percent = allAnswered ? Math.round((totalScore / maxScore) * 100) : 0;
  const profile = getMaturityProfile(percent);

  const axisBreakdown = axesOrder.map((axis) => {
    const qs = selfAssessmentQuestions.filter((q) => q.axis === axis);
    const sum = qs.reduce((acc, q) => acc + (answers[q.id] ?? 0), 0);
    const pct = Math.round((sum / (qs.length * 4)) * 100);
    return { axis, pct };
  });

  function handleUnlock(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!allAnswered) {
      setError("Veuillez répondre aux 8 questions pour obtenir votre bilan.");
      return;
    }
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Veuillez saisir une adresse courriel professionnelle valide.");
      return;
    }
    if (!consent) {
      setError(
        "Veuillez confirmer votre consentement (Loi 25) pour recevoir l’outil.",
      );
      return;
    }

    try {
      window.localStorage.setItem(
        "leanon:last-assessment",
        JSON.stringify({ email: trimmed, percent, axisBreakdown }),
      );
    } catch {
      // Ignore storage errors
    }

    setError("");
    setUnlocked(true);
  }

  function downloadKit() {
    const axisLines = axisBreakdown.map((a) => `- ${a.axis} : ${a.pct} %`);
    const lines = [
      "LEAN-ON CONSEIL — SYNTHÈSE AUTODIAGNOSTIC LEAN & GABARIT A3",
      "===========================================================",
      `Score global de maturité : ${percent} / 100`,
      `Profil : ${profile.title}`,
      "",
      "Détail par axe :",
      ...axisLines,
      "",
      profile.summary,
      "",
      `Service recommandé : ${profile.recommendedLabel}`,
      "",
      "--- GABARIT A3 SIMPLIFIÉ (POUR VOTRE PREMIER CHANTIER) ---",
      "1. Contexte & enjeu client :",
      "2. Situation actuelle (faits mesurés sur le terrain / Gemba) :",
      "3. Objectif mesurable (cible + échéance) :",
      "4. Analyse des causes racines (5 Pourquoi / Ishikawa) :",
      "5. Contre-mesures prioritaires (responsable + date) :",
      "6. Plan de vérification & standards de maintien (DMS) :",
      "",
      "Besoin d’en discuter ? Réservez 30 min sans engagement sur https://leanon.ca/consultation",
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LeanON-autodiagnostic-et-gabarit-A3.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      {/* Questionnaire 8 critères */}
      <div className="flex flex-col gap-4 rounded-[28px] border border-line bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <p className="eyebrow-label text-teal-700">
            Étape 1 · Évaluez vos 8 pratiques terrain
          </p>
          <p className="eyebrow-label tabular-nums text-coral-600">
            {answeredCount} / {selfAssessmentQuestions.length} répondues
          </p>
        </div>

        <ol className="flex flex-col divide-y divide-line">
          {selfAssessmentQuestions.map((q, idx) => (
            <li key={q.id} className="flex flex-col gap-3 py-5 first:pt-2">
              <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                <span className="font-bold tabular-nums text-ink-40">0{idx + 1}</span>
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-800">
                  {q.axis}
                </span>
              </div>
              <p className="body-16 font-medium text-ink">{q.prompt}</p>
              <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="radiogroup"
                aria-label={q.prompt}
              >
                {scaleOptions.map((opt) => {
                  const active = answers[q.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: opt.value }))
                      }
                      className={`rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                        active
                          ? "border-teal-700 bg-teal-700 text-white"
                          : "border-line bg-sand text-ink hover:border-teal-500 hover:bg-teal-50"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Panneau résultat + capture courriel */}
      <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-ink p-7 text-white sm:p-8 lg:sticky lg:top-36 lg:self-start">
        {!unlocked ? (
          <form
            onSubmit={handleUnlock}
            noValidate
            className="flex flex-col gap-5"
          >
            <div>
              <p className="eyebrow-label text-coral-400">
                Étape 2 · Recevez votre bilan &amp; gabarit A3
              </p>
              <h3 className="heading-28 mt-2 text-white">
                Débloquez votre score de maturité Lean gratuitement.
              </h3>
              <p className="body-14 mt-2 text-teal-200">
                Vous obtenez immédiatement votre score sur 100, votre détail par
                axe et notre gabarit pratique A3 de résolution de problèmes.
              </p>
            </div>

            <div className="border-y border-teal-800/80 py-4">
              <div className="flex items-center justify-between text-[13px] text-teal-200">
                <span>Progression du questionnaire</span>
                <span className="text-[13px] font-semibold tabular-nums text-mint">
                  {Math.round(
                    (answeredCount / selfAssessmentQuestions.length) * 100,
                  )}{" "}
                  %
                </span>
              </div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-teal-900">
                <div
                  className="h-full rounded-full bg-coral-500 transition-[width]"
                  style={{
                    width: `${(answeredCount / selfAssessmentQuestions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={emailId} className="eyebrow-label text-teal-200">
                Votre courriel professionnel
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom.nom@entreprise.ca…"
                className="body-14 rounded-xl border border-teal-700 bg-teal-950 px-4 py-3 text-white placeholder:text-ink-40"
              />
            </div>

            <label
              htmlFor={consentId}
              className="flex cursor-pointer items-start gap-3 text-[13px] leading-snug text-teal-200"
            >
              <input
                id={consentId}
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-coral-500"
              />
              <span>
                J’accepte de recevoir mon résultat d’autodiagnostic et les
                ressources pratiques LeanON conseil (Loi 25 — désinscription en
                un clic).{" "}
                <Link
                  href="/confidentialite"
                  className="underline hover:text-mint"
                >
                  Politique de confidentialité
                </Link>
              </span>
            </label>

            <div aria-live="polite">
              {error ? (
                <p className="body-14 text-coral-300">{error}</p>
              ) : null}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral-500 px-6 py-4 text-[15px] font-semibold text-night transition-colors hover:bg-coral-400"
            >
              <span>Afficher mon résultat &amp; gabarit A3</span>
              <span aria-hidden="true">→</span>
            </button>
          </form>
        ) : (
          <div aria-live="polite" className="flex flex-col gap-5">
            <p className="eyebrow-label text-mint">Votre résultat est prêt</p>
            <div className="border-b border-teal-800/80 pb-5">
              <p className="meta-label text-teal-300">Score de maturité Lean</p>
              <p className="display-72 mt-1 tabular-nums text-coral-400">
                {percent} / 100
              </p>
              <p className="title-20 mt-2 text-white">{profile.title}</p>
            </div>

            {/* Détail visuel par axe (sans double bordure) */}
            <div className="flex flex-col gap-3 border-b border-teal-800/80 pb-5">
              <p className="eyebrow-label text-teal-300">Profil par axe</p>
              {axisBreakdown.map((item) => (
                <div key={item.axis} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-teal-100">{item.axis}</span>
                    <span className="font-semibold tabular-nums text-mint">
                      {item.pct} %
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-teal-900">
                    <div
                      className="h-full rounded-full bg-mint transition-[width]"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="body-14 text-teal-100">{profile.summary}</p>

            <div className="flex flex-col gap-3 pt-1">
              <button
                type="button"
                onClick={downloadKit}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-100 px-6 py-3.5 text-[15px] font-semibold text-teal-900 transition-colors hover:bg-teal-200"
              >
                <span>Télécharger ma synthèse + gabarit A3</span>
                <span aria-hidden="true">↓</span>
              </button>
              <Button
                href={`/consultation?service=${profile.recommendedSlug}`}
                variant="coral"
                className="w-full"
              >
                Discuter de : {profile.recommendedLabel}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
