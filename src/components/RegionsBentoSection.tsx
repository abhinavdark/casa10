"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { REGIONS } from "@/data/properties";
import { Reveal } from "./Reveal";

interface RegionsBentoSectionProps {
  onSelectRegion: (regionFilterKey: string) => void;
}

export function RegionsBentoSection({ onSelectRegion }: RegionsBentoSectionProps) {
  return (
    <section
      id="regioes"
      className="border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent-accessible)]">
                Presença Regional
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-tight font-medium text-[var(--text-primary)]">
                Onde Fica a Casa dos Seus Sonhos?
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-muted)]">
              Lojas abertas ao público e equipas especializadas em Lisboa, Montijo, Alcochete, Évora e Algarve.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[230px]">
          {REGIONS.map((reg, idx) => (
            <Reveal
              key={reg.name}
              delayMs={idx * 65}
              className={`min-h-[240px] md:min-h-0 ${reg.spanClass}`}
            >
              <button
                type="button"
                onClick={() => onSelectRegion(reg.filterKey)}
                className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-6 text-left cursor-pointer"
              >
                <Image
                  src={reg.image}
                  alt={`Viver em ${reg.name} — Casa10 Mediação Imobiliária`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="relative z-10 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f77397]">
                      {reg.tagline}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-medium">
                      {reg.name}
                    </h3>
                    <p className="mt-1 max-w-md text-xs text-white/80">
                      {reg.highlights}
                    </p>
                  </div>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/65 transition-colors duration-300 group-hover:border-[var(--brand-accent)] group-hover:bg-[var(--brand-accent-accessible)]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
