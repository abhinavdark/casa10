"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, Phone, X, Globe, CalendarCheck } from "lucide-react";
import { Casa10Logo } from "./Casa10Logo";

interface NavbarProps {
  onOpenSchedule: () => void;
}

const NAV_LINKS = [
  { label: "Imóveis", href: "#portfolio" },
  { label: "Empreendimentos", href: "#empreendimentos" },
  { label: "Visita Virtual", href: "#visita-virtual" },
  { label: "Golden Visa", href: "#golden-visa" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Contactos", href: "#contactos" },
];

const LANGS = ["PT", "EN", "ES", "FR"] as const;

export function Navbar({ onOpenSchedule }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeLang, setActiveLang] = useState<(typeof LANGS)[number]>("PT");
  const [langNotice, setLangNotice] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const handleLangSelect = (lang: (typeof LANGS)[number]) => {
    setActiveLang(lang);
    if (lang !== "PT") {
      setLangNotice(`Idioma ${lang} disponível na versão internacional casa10.pt`);
      window.setTimeout(() => setLangNotice(null), 3200);
    } else {
      setLangNotice(null);
    }
  };

  return (
    <>
      {/* 1px sentinel to detect scroll via IntersectionObserver with zero scroll jank */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-6 w-px"
      />

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-white/92 backdrop-blur-md shadow-[0_1px_20px_rgba(16,16,16,0.06)]"
            : "bg-gradient-to-b from-black/65 via-black/30 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#topo"
            className="inline-flex min-h-[48px] items-center focus-visible:rounded-md"
          >
            <span className="sr-only">Casa10 Mediação Imobiliária — Início</span>
            <Casa10Logo variant={scrolled ? "dark" : "light"} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                  scrolled
                    ? "text-[var(--text-primary)] hover:text-[var(--brand-accent-accessible)]"
                    : "text-white/95 hover:text-white"
                } after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[var(--brand-accent)] after:transition-[width] after:duration-300 hover:after:w-full`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-4">
            <div
              role="group"
              aria-label="Selecionar idioma"
              className={`inline-flex items-center rounded-full border px-1.5 py-1 text-[11px] font-semibold tracking-wider ${
                scrolled
                  ? "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-muted)]"
                  : "border-white/25 bg-black/45 text-white/90"
              }`}
            >
              <Globe className="mr-1 ml-1 h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              {LANGS.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLangSelect(lang)}
                  aria-pressed={activeLang === lang}
                  className={`rounded-full px-2 py-1 transition-colors cursor-pointer ${
                    activeLang === lang
                      ? "bg-[var(--brand-accent-accessible)] text-white"
                      : scrolled
                      ? "hover:text-[var(--text-primary)]"
                      : "hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenSchedule}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand-accent-hover)] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Agendar Visita
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href="tel:+351214056000"
              aria-label="Ligar para a Casa10 (+351 214 056 000)"
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? "text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              className={`inline-flex h-12 w-12 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle language notice pill */}
        {langNotice && (
          <div className="mx-auto max-w-7xl px-4 pb-2 sm:px-6 lg:px-8 flex justify-end">
            <div
              role="status"
              className="rounded-full bg-[var(--brand-primary)] px-4 py-1.5 text-xs text-white shadow-lg"
            >
              {langNotice}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Luxury Drawer */}
      <div
        inert={!drawerOpen ? true : undefined}
        className={`fixed inset-0 z-50 lg:hidden transition-[opacity,visibility] duration-300 ${
          drawerOpen ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/75"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          aria-label="Menu móvel"
          className={`absolute top-0 right-0 flex h-full w-full max-w-sm flex-col justify-between bg-[#101010] p-6 text-white shadow-2xl transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/12 pb-5">
              <Casa10Logo variant="light" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Links móveis" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-white/8 px-2 font-serif text-2xl font-medium text-white/95 transition-colors hover:text-[var(--brand-accent)]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans uppercase tracking-widest text-white/40">
                    →
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-6 flex items-center gap-2">
              {LANGS.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLangSelect(lang)}
                  className={`min-h-[48px] flex-1 rounded-full border text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                    activeLang === lang
                      ? "border-[var(--brand-accent)] bg-[var(--brand-accent-accessible)] text-white"
                      : "border-white/20 text-white/80 hover:border-white/40"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-white/12 pt-5">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenSchedule();
              }}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[var(--brand-accent-hover)] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Agendar Visita Privada
            </button>
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>AMI 9616 • Desde 2006</span>
              <a href="tel:+351964235300" className="underline hover:text-white">
                +351 964 235 300
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
