import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leanon.ca"),
  title: {
    default: "LeanON conseil — Excellence opérationnelle, Lean et Lean Six Sigma",
    template: "%s | LeanON conseil",
  },
  description:
    "LeanON conseil accompagne les PME manufacturières, grandes entreprises et organisations publiques au Québec : diagnostic opérationnel, gestion de la performance, transformation Lean, coaching et formation Lean Six Sigma.",
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: "LeanON conseil",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={plusJakarta.variable}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#0a2226" />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-ready')",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-coral-500 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-night"
        >
          Aller au contenu principal
        </a>
        <SiteHeader />
        <main id="contenu-principal" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileStickyBar />
        <ScrollToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
