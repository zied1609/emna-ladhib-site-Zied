"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import type { MockBookingPayload } from "@/components/consultation/ConsultationBooking";
import { Button } from "@/components/ui/Button";

function readStoredBooking(): MockBookingPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem("leanon:last-booking");
    return raw ? (JSON.parse(raw) as MockBookingPayload) : null;
  } catch {
    return null;
  }
}

export function ConfirmationSummary() {
  const searchParams = useSearchParams();
  const [stored] = useState<MockBookingPayload | null>(() =>
    readStoredBooking(),
  );
  const [pickedSlot, setPickedSlot] = useState(
    () => searchParams.get("creneau") ?? stored?.slotLabel ?? "",
  );
  const [showEmailMockup, setShowEmailMockup] = useState(false);

  const nom = searchParams.get("nom") ?? stored?.fullName ?? "";
  const besoin = searchParams.get("besoin") ?? stored?.needLabel ?? "";

  function downloadIcsInvite() {
    const summary = `Consultation exploratoire — LeanON conseil (${besoin || "Opérations"})`;
    const description = `Rencontre exploratoire de 30 minutes avec Emna Ladhib (LeanON conseil).\\nContact : ${siteConfig.contact.emailPrimary}\\nCréneau souhaité : ${pickedSlot || "À confirmer par courriel"}`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//LeanON conseil//Consultation Exploratoire//FR",
      "BEGIN:VEVENT",
      "SUMMARY:" + summary,
      "DESCRIPTION:" + description,
      "LOCATION:Visioconférence / Appel — LeanON conseil",
      "DURATION:PT30M",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "consultation-exploratoire-leanon.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mt-4 flex flex-col gap-6">
      <h1 className="heading-48 text-ink">
        Merci{nom ? ` ${nom}` : ""} — votre demande est bien enregistrée.
      </h1>

      <p className="body-18 text-ink-70">
        Emna Ladhib prendra connaissance de votre situation et vous répondra{" "}
        <strong className="font-semibold text-ink">
          sous 1 jour ouvrable
        </strong>
        . Un courriel automatique de confirmation est acheminé vers votre boîte
        de réception et notifié à{" "}
        <span className="font-medium text-ink">
          {siteConfig.contact.emailPrimary}
        </span>{" "}
        /{" "}
        <span className="font-medium text-ink">
          {siteConfig.contact.emailAdmin}
        </span>
        .
      </p>

      {besoin || pickedSlot || stored?.organization ? (
        <dl className="grid gap-4 border-y border-line py-5 sm:grid-cols-2">
          {besoin ? (
            <div>
              <dt className="meta-label text-teal-800">Sujet sélectionné</dt>
              <dd className="mt-1 text-[16px] font-semibold text-ink">
                {besoin}
              </dd>
            </div>
          ) : null}
          {pickedSlot ? (
            <div>
              <dt className="meta-label text-teal-800">Créneau souhaité</dt>
              <dd className="mt-1 text-[16px] font-semibold text-ink">
                {pickedSlot}
              </dd>
            </div>
          ) : null}
          {stored?.organization ? (
            <div>
              <dt className="meta-label text-teal-800">Organisation</dt>
              <dd className="mt-1 text-[15px] font-medium text-ink">
                {stored.organization}
                {stored.role ? ` · ${stored.role}` : ""}
              </dd>
            </div>
          ) : null}
          {stored?.sector ? (
            <div>
              <dt className="meta-label text-teal-800">Contexte</dt>
              <dd className="mt-1 text-[15px] font-medium text-ink">
                {stored.sector} ({stored.companySize})
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {/* Si aucun créneau n'a encore été choisi, proposer un choix rapide sur la page de confirmation */}
      {!pickedSlot ? (
        <div className="border-b border-line pb-6">
          <p className="eyebrow-label text-teal-700">
            Optionnel · Choisissez un créneau dès maintenant
          </p>
          <p className="body-14 mt-1 text-ink-70">
            Sélectionnez une préférence horaire (Heure de l’Est) pour accélérer
            la confirmation :
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Mardi à 10 h 30 (HE)",
              "Mercredi à 13 h 30 (HE)",
              "Jeudi à 09 h 00 (HE)",
              "Vendredi à 11 h 00 (HE)",
            ].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setPickedSlot(slot)}
                className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-teal-600 hover:bg-teal-50"
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="border-b border-line pb-6">
        <p className="eyebrow-label text-coral-600">Prochaines étapes</p>
        <ol className="mt-3 flex flex-col gap-2.5 text-[15px] text-ink">
          <li>
            1. Nous confirmons votre créneau de 30 minutes avec le lien de
            visioconférence.
          </li>
          <li>
            2. Pour préparer la discussion, faites notre autodiagnostic Lean
            gratuit (3 minutes) et téléchargez le gabarit A3.
          </li>
          <li>
            3. Besoin urgent ? Appelez directement au{" "}
            <a
              href={siteConfig.contact.phoneHref}
              className="font-semibold text-teal-800 underline"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
            .
          </li>
        </ol>
      </div>

      {/* Actions + Aperçu maquette courriel automatique */}
      <div className="flex flex-wrap gap-3 pt-1">
        <Button href="/ressources#autodiagnostic" variant="coral">
          Faire l’autodiagnostic Lean gratuit
        </Button>
        <button
          type="button"
          onClick={downloadIcsInvite}
          className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-teal-600 px-6 py-3.5 text-[15px] font-semibold text-teal-800 transition-colors hover:bg-teal-50"
        >
          <span>Ajouter au calendrier (.ics)</span>
          <span aria-hidden="true">↓</span>
        </button>
        <button
          type="button"
          onClick={() => setShowEmailMockup((v) => !v)}
          aria-expanded={showEmailMockup}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-sand px-5 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:border-teal-600"
        >
          {showEmailMockup
            ? "Masquer l’aperçu courriel"
            : "Aperçu du courriel automatique"}
        </button>
      </div>

      {showEmailMockup ? (
        <div
          aria-live="polite"
          className="rounded-2xl border border-teal-800/30 bg-ink p-6 text-white"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-800 pb-3">
            <p className="eyebrow-label text-mint">
              Maquette locale · Courriel automatique
            </p>
            <span className="meta-label text-teal-300">
              Copie → {siteConfig.contact.emailAdmin}
            </span>
          </div>
          <div className="mt-4 space-y-2 text-[14px] text-teal-100">
            <p>
              <strong className="text-white">De :</strong>{" "}
              {siteConfig.founder.name} &lt;{siteConfig.contact.emailPrimary}&gt;
            </p>
            <p>
              <strong className="text-white">À :</strong>{" "}
              {stored?.email || "votre.courriel@entreprise.ca"}
            </p>
            <p>
              <strong className="text-white">Objet :</strong> Confirmation de
              votre demande de consultation exploratoire — LeanON conseil
            </p>
            <div className="mt-3 rounded-xl bg-teal-950 p-4 text-[13px] leading-relaxed text-teal-100">
              Bonjour {nom || "Madame, Monsieur"},<br />
              <br />
              Merci d’avoir contacté LeanON conseil au sujet de{" "}
              <strong className="text-white">
                {besoin || "vos opérations"}
              </strong>
              . Nous avons bien reçu votre demande
              {pickedSlot ? ` pour le créneau « ${pickedSlot} »` : ""} et nous
              vous reviendrons sous 1 jour ouvrable avec votre lien de
              rencontre.<br />
              <br />
              Au plaisir d’échanger avec vous,<br />
              {siteConfig.founder.name}, {siteConfig.founder.credentials}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
