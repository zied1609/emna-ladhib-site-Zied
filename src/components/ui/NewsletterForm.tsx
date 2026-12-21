"use client";

import { useId, useState } from "react";

export function NewsletterForm({
  theme = "dark",
}: {
  theme?: "dark" | "light";
}) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Veuillez saisir une adresse courriel valide.");
      return;
    }

    // TODO: brancher l'inscription vers l'outil d'infolettre (Brevo / MailerLite / HubSpot)
    setErrorMessage("");
    setStatus("success");
    setEmail("");
  }

  const isDark = theme === "dark";

  return (
    <div className="flex w-full max-w-[440px] flex-col gap-2.5">
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`flex w-full items-center justify-between gap-2 rounded-full border p-1.5 pl-5 ${
          isDark
            ? "border-teal-800 bg-teal-950"
            : "border-line bg-white shadow-xs"
        }`}
      >
        <label htmlFor={inputId} className="sr-only">
          Votre adresse courriel professionnelle
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          disabled={status === "success"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setErrorMessage("");
            }
          }}
          placeholder="nom@entreprise.ca…"
          className={`body-14 min-w-0 flex-1 bg-transparent focus-visible:outline-none ${
            isDark
              ? "text-white placeholder:text-ink-40"
              : "text-ink placeholder:text-ink-40"
          }`}
        />
        <button
          type="submit"
          disabled={status === "success"}
          className={`shrink-0 rounded-full px-5 py-3 text-[14px] font-semibold leading-none transition-colors disabled:opacity-60 ${
            isDark
              ? "bg-teal-100 text-teal-800 hover:bg-teal-200"
              : "bg-ink text-white hover:bg-teal-900"
          }`}
        >
          {status === "success" ? "Inscrit" : "S’inscrire"}
        </button>
      </form>

      <div aria-live="polite" className="min-h-[20px]">
        {status === "error" ? (
          <p className="body-14 text-coral-400">{errorMessage}</p>
        ) : status === "success" ? (
          <p className={`body-14 ${isDark ? "text-mint" : "text-teal-700"}`}>
            Merci pour votre inscription. Vous recevrez nos prochains outils et
            articles — désinscription possible en un clic (Loi 25).
          </p>
        ) : (
          <p
            className={`text-[12px] leading-[1.45] ${
              isDark ? "text-teal-300/80" : "text-ink-40"
            }`}
          >
            Une fois par mois, sans superflu. Désinscription en tout temps.
          </p>
        )}
      </div>
    </div>
  );
}
