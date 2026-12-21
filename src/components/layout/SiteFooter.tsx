import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

const navigationLinks = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Approche", href: "/approche" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Ressources", href: "/ressources" },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink pb-24 pt-20 text-white md:pb-12">
      <Container className="flex flex-col gap-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,0.7fr))_minmax(0,1.15fr)]">
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              className="inline-block w-fit origin-left scale-[0.78] sm:scale-90"
            >
              <Logo variant="footer" />
            </Link>
            <p className="title-20 max-w-[300px] text-white">
              {siteConfig.tagline}
            </p>
            <div className="body-14 flex flex-col gap-1 text-teal-200">
              <p className="font-semibold text-white">
                {siteConfig.founder.name} · {siteConfig.founder.credentials}
              </p>
              <p>{siteConfig.contact.region}</p>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-1 w-fit tabular-nums text-mint transition-colors hover:text-white"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.emailPrimary}`}
                className="w-fit text-teal-200 transition-colors hover:text-white"
              >
                {siteConfig.contact.emailPrimary}
              </a>
              <a
                href={siteConfig.founder.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-mint transition-colors hover:text-white"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <nav
            aria-label="Navigation pied de page"
            className="flex flex-col gap-3"
          >
            <p className="eyebrow-label text-teal-300">Navigation</p>
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="body-14 w-fit text-white/90 transition-colors hover:text-mint"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Nos services" className="flex flex-col gap-3">
            <p className="eyebrow-label text-teal-300">Services</p>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="body-14 w-fit text-white/90 transition-colors hover:text-mint"
              >
                {service.shortTitle}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="eyebrow-label text-coral-400">Infolettre</p>
              <p className="heading-28 text-white">Gardons le lien.</p>
              <p className="body-14 text-teal-200">
                Outils pratiques, articles terrain et prochaines formations.
              </p>
            </div>
            <NewsletterForm theme="dark" />
            <div className="border-t border-teal-900 pt-5">
              <Button href={siteConfig.cta.href} variant="coral" size="sm">
                {siteConfig.cta.shortLabel}
              </Button>
            </div>
          </div>
        </div>

        <div className="meta-label flex flex-col justify-between gap-3 border-t border-teal-900 pt-6 text-teal-300 sm:flex-row sm:items-center">
          <p>© LeanON conseil 2026</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${siteConfig.contact.emailAdmin}`}
              className="transition-colors hover:text-white"
            >
              {siteConfig.contact.emailAdmin}
            </a>
            <Link
              href="/confidentialite"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité (Loi 25)
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
