"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const primaryLinks = [
  { label: "Approche", href: "/approche" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Ressources", href: "/ressources" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langNotice, setLangNotice] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  function openServicesMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  }

  function scheduleCloseServicesMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      closeTimerRef.current = null;
    }, 160);
  }

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
        setLangNotice(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isServicesActive = pathname?.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 border-b border-[#1d393d] bg-night/95 backdrop-blur-md">
      {/* Barre utilitaire discrète : région, téléphone, FR / EN */}
      <div className="border-b border-teal-900/70 bg-teal-950/90 text-[13px] text-teal-200">
        <Container className="flex h-9 items-center justify-between gap-4">
          <p className="hidden truncate text-teal-200/85 sm:block">
            {siteConfig.contact.region}
          </p>
          <div className="flex w-full items-center justify-between gap-5 sm:w-auto sm:justify-end">
            <a
              href={siteConfig.contact.phoneHref}
              className="font-medium tabular-nums text-mint transition-colors hover:text-white"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-teal-700">
              |
            </span>
            <div className="relative flex items-center gap-1.5 font-medium">
              <span className="text-white" aria-current="true">
                FR
              </span>
              <span aria-hidden="true" className="text-teal-600">
                /
              </span>
              <button
                type="button"
                onClick={() => setLangNotice((v) => !v)}
                aria-expanded={langNotice}
                className="text-teal-300 transition-colors hover:text-white"
              >
                EN
              </button>
              {langNotice ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="absolute right-0 top-7 z-50 w-64 rounded-xl border border-teal-700 bg-ink p-3.5 text-left text-[12.5px] font-normal leading-snug text-teal-100 shadow-xl"
                >
                  Version anglaise en préparation. Tous nos mandats, coachings
                  et formations sont offerts en français et en anglais.
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </div>

      {/* Navigation principale fixe */}
      <Container className="flex h-[76px] items-center justify-between gap-4 lg:h-[82px]">
        <Link
          href="/"
          onClick={() => {
            setServicesOpen(false);
            setMobileOpen(false);
          }}
          className="shrink-0 origin-left scale-[0.82] sm:scale-90 lg:scale-95"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 text-[15px] font-medium text-white lg:flex xl:gap-8"
        >
          {/* Dropdown Services — s'ouvre au survol (flyover) et reste accessible au clic/clavier */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openServicesMenu}
            onMouseLeave={scheduleCloseServicesMenu}
          >
            <div className="flex items-center gap-1 py-2">
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className={`transition-colors hover:text-mint ${
                  isServicesActive || servicesOpen ? "text-mint" : "text-white"
                }`}
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setServicesOpen((open) => !open)}
                aria-expanded={servicesOpen}
                aria-controls="services-menu-desktop"
                aria-label="Afficher la liste des services"
                className="inline-flex size-7 items-center justify-center rounded-lg text-teal-200 transition-colors hover:bg-teal-900 hover:text-mint"
              >
                <svg
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className={`size-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-mint" : ""
                  }`}
                >
                  <path
                    d="M4 6.25L8 10.25L12 6.25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {servicesOpen ? (
              <div
                id="services-menu-desktop"
                className="absolute left-0 top-full z-50 w-[420px] pt-3"
              >
                <div className="rounded-2xl border border-teal-800 bg-ink p-2.5 shadow-2xl">
                  <div className="flex flex-col gap-0.5">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-teal-900/90"
                      >
                        <span className="mt-0.5 text-[13px] font-bold tabular-nums text-coral-400">
                          {service.number}
                        </span>
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="text-[14px] font-semibold text-white group-hover:text-mint">
                            {service.shortTitle}
                          </span>
                          <span className="text-[12.5px] leading-snug text-teal-200/85">
                            {service.navDescription}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-teal-800/80 pt-2">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-mint transition-colors hover:bg-teal-900/70"
                    >
                      <span>Comparer nos 5 services</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {primaryLinks.map((link) => {
            const active =
              pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`transition-colors hover:text-mint ${
                  active ? "text-mint" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button
              href={siteConfig.cta.href}
              variant="coral"
              size="sm"
              arrow={false}
            >
              {siteConfig.cta.shortLabel}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-teal-800 bg-teal-950 text-white transition-colors hover:border-mint hover:text-mint lg:hidden"
          >
            <span aria-hidden="true" className="text-[18px] leading-none">
              {mobileOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </Container>

      {/* Menu mobile */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100dvh-118px)] overflow-y-auto overscroll-contain border-t border-teal-800 bg-ink px-5 pb-8 pt-5 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-5">
            <div>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="eyebrow-label text-mint"
              >
                Services
              </Link>
              <div className="mt-2.5 flex flex-col gap-1 border-l border-teal-800 pl-3.5">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[15px] font-medium text-white transition-colors hover:text-mint"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-teal-800/80 pt-4">
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-[17px] font-semibold text-white transition-colors hover:text-mint"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-teal-800/80 pt-5">
              <Button
                href={siteConfig.cta.href}
                variant="coral"
                className="w-full"
              >
                {siteConfig.cta.primaryLabel}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
