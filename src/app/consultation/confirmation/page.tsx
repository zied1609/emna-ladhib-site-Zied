import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationSummary } from "@/components/consultation/ConfirmationSummary";
import { Container, Eyebrow } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Demande reçue — Consultation exploratoire",
  description:
    "Votre demande de consultation exploratoire avec LeanON conseil a bien été enregistrée.",
  robots: { index: false, follow: false },
};

export default function ConsultationConfirmationPage() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-[780px] rounded-[28px] border border-line bg-white p-8 sm:p-12">
          <Eyebrow className="text-teal-700">Confirmation</Eyebrow>
          <Suspense
            fallback={
              <p className="body-16 mt-4 text-ink-70">
                Préparation de votre confirmation…
              </p>
            }
          >
            <ConfirmationSummary />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
