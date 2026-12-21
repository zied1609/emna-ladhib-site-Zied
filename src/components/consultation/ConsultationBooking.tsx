"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export type MockBookingPayload = {
  fullName: string;
  role: string;
  organization: string;
  email: string;
  phone: string;
  needLabel: string;
  needSlug: string;
  sector: string;
  companySize: string;
  message: string;
  slotLabel: string;
};

const needOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.shortTitle })),
  { value: "je-ne-sais-pas-encore", label: "Je ne sais pas encore" },
] as const;

const sectorOptions = [
  "Manufacturier / Industriel",
  "Aéronautique / Robotique / Haute technologie",
  "Santé & Dispositifs médicaux",
  "Énergie & Infrastructures",
  "Secteur public / Parapublic",
  "Services & Distribution",
  "Autre",
] as const;

const sizeOptions = [
  "Moins de 25 employés",
  "25 à 99 employés",
  "100 à 499 employés",
  "500 employés et plus",
] as const;

const calendarDays = [
  {
    day: "Mardi",
    slots: ["09 h 00", "10 h 30", "14 h 00", "15 h 30"],
  },
  {
    day: "Mercredi",
    slots: ["09 h 30", "11 h 00", "13 h 30", "15 h 00"],
  },
  {
    day: "Jeudi",
    slots: ["09 h 00", "10 h 30", "14 h 00", "16 h 00"],
  },
  {
    day: "Vendredi",
    slots: ["09 h 30", "11 h 00", "13 h 30"],
  },
] as const;

export function ConsultationBooking() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idPrefix = useId();

  const initialServiceParam = searchParams.get("service") ?? "";
  const validInitialNeed = needOptions.some(
    (o) => o.value === initialServiceParam,
  )
    ? initialServiceParam
    : "diagnostic";

  const [mode, setMode] = useState<"formulaire" | "calendrier">("formulaire");
  const [step, setStep] = useState<1 | 2>(1);

  // Option A — Calendrier (maquette locale en attendant Calendly / Bookings)
  const [selectedDay, setSelectedDay] = useState<string>(calendarDays[0].day);
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Option B — Étape 1
  const [need, setNeed] = useState<string>(validInitialNeed);
  const [sector, setSector] = useState<string>(sectorOptions[0]);
  const [companySize, setCompanySize] = useState<string>(sizeOptions[1]);
  const [message, setMessage] = useState<string>("");

  // Option B — Étape 2
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function goToStep2() {
    if (!need) {
      setError("Veuillez sélectionner votre besoin principal.");
      return;
    }
    setError("");
    setStep(2);
  }

  function handleSlotContinue() {
    if (!selectedSlot) {
      setError("Veuillez choisir un créneau horaire pour continuer.");
      return;
    }
    setError("");
    setMode("formulaire");
    setStep(2);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!fullName.trim() || !role.trim() || !organization.trim()) {
      setError(
        "Veuillez renseigner votre nom, votre poste et votre organisation.",
      );
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse courriel professionnelle valide.");
      return;
    }
    if (!consent) {
      setError(
        "Veuillez cocher le consentement Loi 25 afin que nous puissions traiter votre demande.",
      );
      return;
    }

    setError("");
    setSubmitting(true);

    const selectedNeedLabel =
      needOptions.find((o) => o.value === need)?.label ?? need;
    const slotLabel = selectedSlot ? `${selectedDay} à ${selectedSlot} (HE)` : "";

    const payload: MockBookingPayload = {
      fullName: fullName.trim(),
      role: role.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      needLabel: selectedNeedLabel,
      needSlug: need,
      sector,
      companySize,
      message: message.trim(),
      slotLabel,
    };

    try {
      window.sessionStorage.setItem(
        "leanon:last-booking",
        JSON.stringify(payload),
      );
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    const params = new URLSearchParams();
    params.set("nom", payload.fullName);
    params.set("besoin", payload.needLabel);
    if (payload.slotLabel) {
      params.set("creneau", payload.slotLabel);
    }

    window.setTimeout(() => {
      router.push(`/consultation/confirmation?${params.toString()}`);
    }, 350);
  }

  const activeDayData =
    calendarDays.find((d) => d.day === selectedDay) ?? calendarDays[0];

  return (
    <div className="rounded-[28px] border border-line bg-white p-6 shadow-xs sm:p-9">
      {/* Sélecteur Option A / Option B */}
      <div
        role="tablist"
        aria-label="Mode de réservation"
        className="grid grid-cols-2 gap-2 rounded-2xl bg-sand p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "formulaire"}
          onClick={() => {
            setMode("formulaire");
            setError("");
          }}
          className={`rounded-xl px-4 py-3 text-[14px] font-semibold transition-colors ${
            mode === "formulaire"
              ? "bg-ink text-white"
              : "text-ink-70 hover:text-ink"
          }`}
        >
          Formulaire en 2 étapes
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "calendrier"}
          onClick={() => {
            setMode("calendrier");
            setError("");
          }}
          className={`rounded-xl px-4 py-3 text-[14px] font-semibold transition-colors ${
            mode === "calendrier"
              ? "bg-ink text-white"
              : "text-ink-70 hover:text-ink"
          }`}
        >
          Choisir un créneau
        </button>
      </div>

      {/* Option A : Calendrier interactif (mockup local) */}
      {mode === "calendrier" ? (
        <div className="mt-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="eyebrow-label text-teal-700">
                Option A · Calendrier (Heure de l’Est — Montréal)
              </p>
              <h2 className="heading-28 mt-1.5 text-ink">
                Sélectionnez votre créneau de 30 minutes.
              </h2>
              <p className="body-14 mt-1 text-ink-70">
                Visioconférence ou appel téléphonique — confirmé par courriel
                sous 1 jour ouvrable.
              </p>
            </div>
            <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[12px] font-semibold text-teal-800">
              Maquette agenda local
            </span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Jours disponibles"
          >
            {calendarDays.map((item) => {
              const active = selectedDay === item.day;
              return (
                <button
                  key={item.day}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedDay(item.day);
                    setSelectedSlot("");
                  }}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                    active
                      ? "bg-teal-700 text-white"
                      : "border border-line bg-sand text-ink hover:border-teal-600"
                  }`}
                >
                  {item.day}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {activeDayData.slots.map((slot) => {
              const active = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-xl border px-4 py-3 text-[15px] font-semibold tabular-nums transition-colors ${
                    active
                      ? "border-coral-500 bg-coral-50 text-coral-700"
                      : "border-line bg-white text-ink hover:border-teal-600 hover:bg-teal-50"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          {error ? (
            <p role="alert" className="body-14 text-coral-600">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="body-14 text-ink-70">
              {selectedSlot
                ? `Créneau sélectionné : ${selectedDay} à ${selectedSlot} (HE)`
                : "Aucun créneau sélectionné pour le moment."}
            </p>
            <button
              type="button"
              onClick={handleSlotContinue}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral-500 px-7 py-3.5 text-[15px] font-semibold text-night transition-colors hover:bg-coral-400"
            >
              <span>Confirmer ce créneau</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : (
        /* Option B : Formulaire en 2 étapes */
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 flex flex-col gap-6"
        >
          {/* Indicateur d'étape */}
          <div className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
            <span
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
                step === 1
                  ? "bg-coral-500 text-night"
                  : "bg-teal-100 text-teal-800"
              }`}
            >
              Étape 1 · Votre besoin
            </span>
            <span aria-hidden="true" className="text-ink-40">
              →
            </span>
            <span
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
                step === 2 ? "bg-coral-500 text-night" : "bg-sand text-ink-70"
              }`}
            >
              Étape 2 · Vos coordonnées
            </span>
          </div>

          {selectedSlot ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-[14px] text-teal-900">
              <span>
                Créneau préféré :{" "}
                <strong>
                  {selectedDay} à {selectedSlot} (HE)
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setMode("calendrier")}
                className="font-semibold underline hover:text-coral-600"
              >
                Modifier
              </button>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="flex flex-col gap-5">
              <fieldset className="flex flex-col gap-2.5">
                <legend className="eyebrow-label text-ink">
                  De quoi souhaitez-vous discuter ? *
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {needOptions.map((option) => {
                    const active = need === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[14px] font-semibold transition-colors ${
                          active
                            ? "border-teal-700 bg-teal-50 text-teal-900"
                            : "border-line bg-white text-ink hover:border-teal-400"
                        }`}
                      >
                        <input
                          type="radio"
                          name="need"
                          value={option.value}
                          checked={active}
                          onChange={() => setNeed(option.value)}
                          className="size-4 accent-teal-700"
                        />
                        <span>{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-sector`}
                    className="eyebrow-label text-ink"
                  >
                    Secteur d’activité
                  </label>
                  <select
                    id={`${idPrefix}-sector`}
                    name="sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink"
                  >
                    {sectorOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-size`}
                    className="eyebrow-label text-ink"
                  >
                    Taille de l’organisation
                  </label>
                  <select
                    id={`${idPrefix}-size`}
                    name="companySize"
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink"
                  >
                    {sizeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${idPrefix}-message`}
                  className="eyebrow-label text-ink"
                >
                  Contexte ou défi principal (facultatif)
                </label>
                <textarea
                  id={`${idPrefix}-message`}
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ex. : délais sur notre ligne d’assemblage, mise en place de caucus quotidiens ou formation Ceinture verte…"
                  className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                />
              </div>

              {error ? (
                <p role="alert" className="body-14 text-coral-600">
                  {error}
                </p>
              ) : null}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={goToStep2}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-teal-900"
                >
                  <span>Continuer vers vos coordonnées</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-name`}
                    className="eyebrow-label text-ink"
                  >
                    Nom complet *
                  </label>
                  <input
                    id={`${idPrefix}-name`}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. : Sophie Lavoie…"
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-role`}
                    className="eyebrow-label text-ink"
                  >
                    Poste / fonction *
                  </label>
                  <input
                    id={`${idPrefix}-role`}
                    name="role"
                    type="text"
                    autoComplete="organization-title"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Ex. : Directeur d’usine…"
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${idPrefix}-org`}
                  className="eyebrow-label text-ink"
                >
                  Organisation *
                </label>
                <input
                  id={`${idPrefix}-org`}
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Nom de votre entreprise ou organisation…"
                  className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-email`}
                    className="eyebrow-label text-ink"
                  >
                    Courriel professionnel *
                  </label>
                  <input
                    id={`${idPrefix}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.ca…"
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`${idPrefix}-phone`}
                    className="eyebrow-label text-ink"
                  >
                    Téléphone (facultatif)
                  </label>
                  <input
                    id={`${idPrefix}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(514) 000-0000…"
                    className="body-14 rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-40"
                  />
                </div>
              </div>

              <label
                htmlFor={`${idPrefix}-consent`}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-sand p-4 text-[13px] leading-snug text-ink-70"
              >
                <input
                  id={`${idPrefix}-consent`}
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 size-4 shrink-0 accent-coral-500"
                />
                <span>
                  Je consens à ce que LeanON conseil utilise ces renseignements
                  uniquement pour répondre à ma demande de consultation
                  exploratoire, conformément à la Loi 25 du Québec.{" "}
                  <Link
                    href="/confidentialite"
                    className="font-semibold text-teal-800 underline hover:text-coral-600"
                  >
                    Lire la politique de confidentialité
                  </Link>
                  .
                </span>
              </label>

              {error ? (
                <p role="alert" className="body-14 text-coral-600">
                  {error}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setError("");
                  }}
                  className="text-[14px] font-semibold text-ink-70 underline underline-offset-4 hover:text-ink"
                >
                  ← Retour à l’étape 1
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-coral-500 px-8 py-4 text-[16px] font-semibold text-night transition-colors hover:bg-coral-400 disabled:opacity-60"
                >
                  <span>
                    {submitting
                      ? "Envoi en cours…"
                      : "Réserver ma consultation"}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              <p className="body-14 text-ink-40">
                Une confirmation automatique est générée (maquette locale). Vous
                pouvez aussi écrire à{" "}
                <a
                  href={`mailto:${siteConfig.contact.emailPrimary}`}
                  className="font-medium text-teal-800 underline"
                >
                  {siteConfig.contact.emailPrimary}
                </a>
                .
              </p>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
