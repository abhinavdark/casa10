"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  MapPin,
  Home,
  SlidersHorizontal,
  RotateCcw,
  Box,
  Sparkles,
  ArrowDown,
} from "lucide-react";
import {
  PROPERTIES,
  type Property,
  type LifestyleKey,
} from "@/data/properties";
import { Navbar } from "./Navbar";
import { PropertyCard } from "./PropertyCard";
import { DevelopmentsSpotlight } from "./DevelopmentsSpotlight";
import { LifestyleSection } from "./LifestyleSection";
import { RegionsBentoSection } from "./RegionsBentoSection";
import { HeritageConciergeSection } from "./HeritageConciergeSection";
import { FooterSection } from "./FooterSection";
import { Reveal } from "./Reveal";

const PropertyModal = dynamic(() =>
  import("./PropertyModal").then((mod) => mod.PropertyModal)
);
const ScheduleModal = dynamic(() =>
  import("./ScheduleModal").then((mod) => mod.ScheduleModal)
);

interface HeroPictureProps {
  desktopSrcSet?: string;
  mobileProps: React.ImgHTMLAttributes<HTMLImageElement>;
}

interface Casa10LandingProps {
  heroPicture: HeroPictureProps;
}

type PortfolioTab =
  | "Todos"
  | "Lisboa"
  | "Algarve"
  | "Évora & Alentejo"
  | "Montijo & Alcochete"
  | "Arrendamento"
  | "Empreendimentos";

const PORTFOLIO_TABS: Array<{ key: PortfolioTab; label: string }> = [
  { key: "Todos", label: "Todos" },
  { key: "Lisboa", label: "Lisboa" },
  { key: "Algarve", label: "Algarve" },
  { key: "Évora & Alentejo", label: "Alentejo & Évora" },
  { key: "Montijo & Alcochete", label: "Montijo & Alcochete" },
  { key: "Arrendamento", label: "Arrendamento" },
  { key: "Empreendimentos", label: "Empreendimentos" },
];

export function Casa10Landing({ heroPicture }: Casa10LandingProps) {
  // Hero Search State
  const [searchTransaction, setSearchTransaction] = useState<"Comprar" | "Arrendar">("Comprar");
  const [searchLocation, setSearchLocation] = useState<string>("Todas");
  const [searchNature, setSearchNature] = useState<string>("Todos");
  const [searchTypology, setSearchTypology] = useState<string>("Todas");

  // Active Portfolio Filters
  const [activeTab, setActiveTab] = useState<PortfolioTab>("Todos");
  const [activeNature, setActiveNature] = useState<string>("Todos");
  const [activeTypology, setActiveTypology] = useState<string>("Todas");
  const [activeLifestyle, setActiveLifestyle] = useState<LifestyleKey | null>(null);
  const [onlyVirtualTour, setOnlyVirtualTour] = useState<boolean>(false);
  const [exactLocationFilter, setExactLocationFilter] = useState<string | null>(null);

  // Modals
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleTopic, setScheduleTopic] = useState("Agendar Visita Privada");

  const tabCounts = useMemo(() => {
    const counts: Record<PortfolioTab, number> = {
      Todos: PROPERTIES.length,
      Lisboa: PROPERTIES.filter((p) => p.regionFilterKey === "Lisboa").length,
      Algarve: PROPERTIES.filter((p) => p.regionFilterKey === "Algarve").length,
      "Évora & Alentejo": PROPERTIES.filter((p) => p.regionFilterKey === "Évora & Alentejo").length,
      "Montijo & Alcochete": PROPERTIES.filter(
        (p) => p.regionFilterKey === "Montijo & Alcochete"
      ).length,
      Arrendamento: PROPERTIES.filter((p) => p.transaction === "Arrendamento").length,
      Empreendimentos: PROPERTIES.filter((p) => p.isDevelopment).length,
    };
    return counts;
  }, []);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (activeTab === "Arrendamento" && p.transaction !== "Arrendamento") return false;
      if (activeTab === "Empreendimentos" && !p.isDevelopment) return false;
      if (
        activeTab !== "Todos" &&
        activeTab !== "Arrendamento" &&
        activeTab !== "Empreendimentos" &&
        p.regionFilterKey !== activeTab
      ) {
        return false;
      }

      if (exactLocationFilter === "Nazaré" && p.region !== "Nazaré") return false;

      if (activeNature !== "Todos" && p.nature !== activeNature) return false;

      if (activeTypology !== "Todas" && p.typologyGroup !== activeTypology) return false;

      if (activeLifestyle && !p.lifestyles.includes(activeLifestyle)) return false;

      if (onlyVirtualTour && !p.hasVirtualTour) return false;

      return true;
    });
  }, [
    activeTab,
    exactLocationFilter,
    activeNature,
    activeTypology,
    activeLifestyle,
    onlyVirtualTour,
  ]);

  const hasSecondaryFilters =
    activeTab !== "Todos" ||
    activeNature !== "Todos" ||
    activeTypology !== "Todas" ||
    activeLifestyle !== null ||
    onlyVirtualTour ||
    exactLocationFilter !== null;

  const resetAllFilters = () => {
    setActiveTab("Todos");
    setActiveNature("Todos");
    setActiveTypology("Todas");
    setActiveLifestyle(null);
    setOnlyVirtualTour(false);
    setExactLocationFilter(null);
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveLifestyle(null);
    setOnlyVirtualTour(false);
    setExactLocationFilter(null);

    if (searchTransaction === "Arrendar") {
      setActiveTab("Arrendamento");
    } else if (searchLocation === "Lisboa") {
      setActiveTab("Lisboa");
    } else if (searchLocation === "Algarve") {
      setActiveTab("Algarve");
    } else if (searchLocation === "Évora & Alentejo") {
      setActiveTab("Évora & Alentejo");
    } else if (searchLocation === "Montijo" || searchLocation === "Alcochete") {
      setActiveTab("Montijo & Alcochete");
    } else if (searchLocation === "Nazaré") {
      setActiveTab("Todos");
      setExactLocationFilter("Nazaré");
    } else {
      setActiveTab("Todos");
    }

    setActiveNature(searchNature);
    setActiveTypology(searchTypology);
    scrollToPortfolio();
  };

  const handleSelectLifestyle = (key: LifestyleKey) => {
    resetAllFilters();
    setActiveLifestyle(key);
    scrollToPortfolio();
  };

  const handleSelectRegion = (regionFilterKey: string) => {
    resetAllFilters();
    if (regionFilterKey === "Nazaré") {
      setExactLocationFilter("Nazaré");
    } else if (
      regionFilterKey === "Lisboa" ||
      regionFilterKey === "Algarve" ||
      regionFilterKey === "Évora & Alentejo" ||
      regionFilterKey === "Montijo & Alcochete"
    ) {
      setActiveTab(regionFilterKey);
    }
    scrollToPortfolio();
  };

  const handleFilterVirtualTour = () => {
    resetAllFilters();
    setOnlyVirtualTour(true);
    scrollToPortfolio();
  };

  const developments = useMemo(
    () => PROPERTIES.filter((p) => p.isDevelopment),
    []
  );

  return (
    <>
      <Navbar
        onOpenSchedule={() => {
          setScheduleTopic("Agendar Visita Privada");
          setScheduleOpen(true);
        }}
      />

      <main id="topo">
        {/* ============================================================
            SECTION 2: FULL-VIEWPORT EDITORIAL LUXURY HERO (ZERO LCP DELAY)
           ============================================================ */}
        <section
          aria-label="Apresentação Casa10"
          className="relative flex min-h-[92vh] sm:min-h-screen w-full items-end overflow-hidden bg-[#101010] pt-28 pb-10 sm:items-center sm:pt-32 sm:pb-16"
        >
          {/* Art-Directed Responsive Hero Image (Immediate opacity: 1, zero double download) */}
          <picture className="pointer-events-none absolute inset-0 h-full w-full">
            {heroPicture.desktopSrcSet && (
              <source media="(min-width: 768px)" srcSet={heroPicture.desktopSrcSet} />
            )}
            <img
              {...heroPicture.mobileProps}
              alt="Residência de luxo com piscina privativa e arquitetura contemporânea — Casa10 Mediação Imobiliária"
              fetchPriority="high"
              decoding="sync"
              className="hero-ambient h-full w-full object-cover object-center"
            />
          </picture>

          {/* Luxury Dark-to-Transparent Gradient Scrims for WCAG AA+ Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-[#101010]/92"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
                CASA10 • MEDIAÇÃO IMOBILIÁRIA DESDE 2006 • AMI 9616
              </p>

              <h1 className="mt-5 font-serif text-[clamp(2.5rem,6.2vw,5.2rem)] leading-[1.02] font-medium tracking-[-0.015em] text-white">
                Abra a porta para a sua casa de sonho.
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
                Residências de assinatura, quintas seculares, herdades e novos empreendimentos selecionados com critério em{" "}
                <span className="font-semibold text-white">
                  Lisboa, Montijo, Alcochete, Évora e Algarve
                </span>
                .
              </p>
            </div>

            {/* Glassmorphic Quick-Search Dock */}
            <form
              onSubmit={handleHeroSearch}
              aria-label="Pesquisa rápida de imóveis"
              className="mt-8 rounded-2xl border border-white/20 bg-black/55 p-3.5 shadow-2xl backdrop-blur-lg sm:mt-10 sm:rounded-3xl sm:p-4"
            >
              {/* Segmented Toggle: Comprar | Arrendar */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3">
                <div
                  role="group"
                  aria-label="Tipo de transação"
                  className="inline-flex rounded-full bg-white/10 p-1"
                >
                  {(["Comprar", "Arrendar"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSearchTransaction(mode)}
                      aria-pressed={searchTransaction === mode}
                      className={`min-h-[40px] rounded-full px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        searchTransaction === mode
                          ? "bg-[var(--brand-accent-accessible)] text-white"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <a
                  href="#portfolio"
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white"
                >
                  Explorar os 10 imóveis em destaque
                  <ArrowDown className="h-3.5 w-3.5 text-[#f77397]" aria-hidden="true" />
                </a>
              </div>

              {/* Search Inputs Grid */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <label
                    htmlFor="hero-location"
                    className="mb-1 flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75"
                  >
                    <MapPin className="h-3 w-3 text-[#f77397]" aria-hidden="true" />
                    Localização
                  </label>
                  <select
                    id="hero-location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/12 px-3.5 text-sm font-medium text-white [&>option]:text-[#101010]"
                  >
                    <option value="Todas">Todas as Regiões</option>
                    <option value="Lisboa">Lisboa</option>
                    <option value="Montijo">Montijo</option>
                    <option value="Alcochete">Alcochete</option>
                    <option value="Évora & Alentejo">Évora & Alentejo</option>
                    <option value="Algarve">Algarve</option>
                    <option value="Nazaré">Nazaré</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label
                    htmlFor="hero-nature"
                    className="mb-1 flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75"
                  >
                    <Home className="h-3 w-3 text-[#f77397]" aria-hidden="true" />
                    Natureza
                  </label>
                  <select
                    id="hero-nature"
                    value={searchNature}
                    onChange={(e) => setSearchNature(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/12 px-3.5 text-sm font-medium text-white [&>option]:text-[#101010]"
                  >
                    <option value="Todos">Todos os Imóveis</option>
                    <option value="Apartamento">Apartamento</option>
                    <option value="Moradia">Moradia</option>
                    <option value="Quinta / Herdade">Quinta / Herdade</option>
                    <option value="Empreendimento">Empreendimento</option>
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label
                    htmlFor="hero-typology"
                    className="mb-1 flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75"
                  >
                    <SlidersHorizontal className="h-3 w-3 text-[#f77397]" aria-hidden="true" />
                    Tipologia
                  </label>
                  <select
                    id="hero-typology"
                    value={searchTypology}
                    onChange={(e) => setSearchTypology(e.target.value)}
                    className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/12 px-3.5 text-sm font-medium text-white [&>option]:text-[#101010]"
                  >
                    <option value="Todas">Todas</option>
                    <option value="T1">T1</option>
                    <option value="T2">T2</option>
                    <option value="T3">T3</option>
                    <option value="T4+">T4+</option>
                  </select>
                </div>

                <div className="flex items-end lg:col-span-3">
                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent-accessible)] px-6 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg transition-colors duration-300 hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    Pesquisar Imóveis
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* ============================================================
            SECTION 3: CURATED PORTFOLIO — 10 REAL DEMO PROPERTIES
           ============================================================ */}
        <section
          id="portfolio"
          className="bg-[var(--surface-canvas)] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent-accessible)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Portfólio Selecionado • Casa10.pt
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-medium text-[var(--text-primary)]">
                    Imóveis Exclusivos em Portugal
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                  Explore 10 oportunidades reais e ativas da Casa10 Mediação Imobiliária, com ficha técnica completa, galeria interativa e contacto direto.
                </p>
              </div>
            </Reveal>

            {/* Instant Filter Tabs with Live Count Badges */}
            <div
              role="tablist"
              aria-label="Filtrar portfólio por região ou tipologia"
              className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-2"
            >
              {PORTFOLIO_TABS.map((tab) => {
                const isActive =
                  activeTab === tab.key && !exactLocationFilter && !activeLifestyle && !onlyVirtualTour;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setExactLocationFilter(null);
                      setActiveLifestyle(null);
                      setOnlyVirtualTour(false);
                      setActiveTab(tab.key);
                    }}
                    className={`inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full border px-4.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                      isActive
                        ? "border-[var(--brand-accent-accessible)] bg-[var(--brand-accent-accessible)] text-white"
                        : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand-accent-accessible)]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-[var(--surface-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {tabCounts[tab.key]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Secondary Filter Bar */}
            {hasSecondaryFilters && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[var(--text-muted)]">
                    A mostrar {filteredProperties.length}{" "}
                    {filteredProperties.length === 1 ? "imóvel" : "imóveis"}:
                  </span>
                  {activeTab !== "Todos" && (
                    <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      {activeTab}
                    </span>
                  )}
                  {exactLocationFilter && (
                    <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      Região: {exactLocationFilter}
                    </span>
                  )}
                  {activeNature !== "Todos" && (
                    <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      {activeNature}
                    </span>
                  )}
                  {activeTypology !== "Todas" && (
                    <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      Tipologia {activeTypology}
                    </span>
                  )}
                  {activeLifestyle && (
                    <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      Estilo: {activeLifestyle}
                    </span>
                  )}
                  {onlyVirtualTour && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 font-semibold text-[var(--brand-burgundy)]">
                      <Box className="h-3 w-3" aria-hidden="true" />
                      Visita Virtual 3D
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpar Filtros
                </button>
              </div>
            )}

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.map((property, idx) => (
                  <Reveal key={property.id} delayMs={(idx % 3) * 70}>
                    <PropertyCard
                      property={property}
                      onSelect={(prop) => setSelectedProperty(prop)}
                    />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-10 text-center">
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                  Nenhum imóvel corresponde exatamente a esta combinação.
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
                  Ajuste os filtros selecionados ou explore novamente todas as 10 residências e empreendimentos disponíveis.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Ver Todos os 10 Imóveis
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: Empreendimentos & Visita Virtual 3D */}
        <DevelopmentsSpotlight
          developments={developments}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onFilterVirtualTour={handleFilterVirtualTour}
        />

        {/* SECTION 5: Lifestyle Collection */}
        <LifestyleSection
          activeLifestyle={activeLifestyle}
          onSelectLifestyle={handleSelectLifestyle}
        />

        {/* SECTION 6: Regional Bento Grid */}
        <RegionsBentoSection onSelectRegion={handleSelectRegion} />

        {/* SECTION 7: Heritage, Golden Visa & Private Concierge */}
        <HeritageConciergeSection
          onOpenSchedule={(topic) => {
            setScheduleTopic(topic);
            setScheduleOpen(true);
          }}
        />
      </main>

      {/* SECTION 8: Newsletter & Architectural Footer */}
      <FooterSection />

      {/* Interactive Property Detail Sheet / Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}

      {/* Interactive Consultation / Valuation Modal */}
      {scheduleOpen && (
        <ScheduleModal
          open={scheduleOpen}
          initialTopic={scheduleTopic}
          onClose={() => setScheduleOpen(false)}
        />
      )}
    </>
  );
}
