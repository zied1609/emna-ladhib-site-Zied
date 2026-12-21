import Link from "next/link";
import { siteConfig } from "@/data/site";

/**
 * Barre fixe mobile demandée dans l'architecture d'information :
 * « Appeler » et « Réserver » toujours accessibles sur petits écrans.
 */
export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-800/80 bg-night/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={siteConfig.contact.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-400/50 bg-teal-950 px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:border-mint hover:text-mint"
        >
          <span aria-hidden="true">☎</span>
          <span>Appeler</span>
        </a>
        <Link
          href={siteConfig.cta.href}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-coral-500 px-4 py-3 text-[14px] font-semibold text-night transition-colors hover:bg-coral-400"
        >
          <span>Réserver</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
