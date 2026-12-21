import type { Metadata } from "next";
import { FeaturedCases } from "@/components/home/FeaturedCases";
import { FounderPreview } from "@/components/home/FounderPreview";
import { HomeHero } from "@/components/home/HomeHero";
import { MethodSection } from "@/components/home/MethodSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { SymptomsSection } from "@/components/home/SymptomsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TrustBand } from "@/components/home/TrustBand";
import { CtaSection } from "@/components/ui/CtaSection";

export const metadata: Metadata = {
  title:
    "LeanON conseil — Réduisez vos délais et gaspillages, avec vos équipes",
  description:
    "Cabinet-conseil en excellence opérationnelle, Lean et Lean Six Sigma au Québec : diagnostic opérationnel, gestion de la performance, transformation Lean, coaching et formation.",
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HomeHero />
      {/* 2. Bandeau de confiance */}
      <TrustBand />
      {/* 3. Vous reconnaissez-vous ? */}
      <SymptomsSection />
      {/* 4. Nos services (5 cartes) */}
      <ServicesOverview />
      {/* 5. La méthode LeanON (4 étapes) */}
      <MethodSection />
      {/* 6. Résultats (3 cas courts) */}
      <FeaturedCases />
      {/* 7. Témoignages */}
      <TestimonialsSection />
      {/* 8. La fondatrice */}
      <FounderPreview />
      {/* 9. Bloc CTA final */}
      <CtaSection />
    </>
  );
}
