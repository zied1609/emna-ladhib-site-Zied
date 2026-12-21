"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

/**
 * Garantit que chaque changement de page démarre exactement en haut (scrollY = 0),
 * sans décalage dû au header sticky ni au scroll-restoration du navigateur.
 * Préserve le défilement vers les ancres (#section) lorsqu'une ancre est présente.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const raf = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetTop();
    // Second pass after Next.js App Router finishes internal focus/scroll work
    const raf1 = window.requestAnimationFrame(() => {
      resetTop();
      window.requestAnimationFrame(resetTop);
    });

    return () => window.cancelAnimationFrame(raf1);
  }, [pathname]);

  return null;
}
