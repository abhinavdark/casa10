"use client";

import React from "react";
import Image from "next/image";
import {
  BedDouble,
  Bath,
  Maximize2,
  Sparkles,
  ArrowUpRight,
  MapPin,
  Box,
} from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
}

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] transition-transform duration-500 ease-out hover:-translate-y-1">
      {/* Image Container with strict aspect-[16/10] to guarantee CLS = 0.00 */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-subtle)]">
        <Image
          src={property.image}
          alt={`${property.title} — ${property.shortLocation}`}
          fill
          loading="lazy"
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Subtle bottom scrim for badge readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25"
        />

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-white ${
              property.hasVirtualTour
                ? "bg-[var(--brand-accent-accessible)]"
                : "bg-[#101010]/90"
            }`}
          >
            {property.hasVirtualTour && <Box className="h-3 w-3" aria-hidden="true" />}
            {property.tag}
          </span>

          <span
            title={`Classe Energética ${property.energyClass}`}
            className="inline-flex items-center rounded-full border border-white/25 bg-black/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-white"
          >
            Classe {property.energyClass}
          </span>
        </div>

        {/* Bottom Ref & Transaction Pill */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/95">
          <span className="font-mono text-[11px] tracking-wider uppercase text-white/90">
            Ref. {property.ref}
          </span>
          <span className="rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-medium">
            {property.transaction}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent-accessible)]">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{property.shortLocation}</span>
          </p>

          <h3 className="mt-2 font-serif text-[23px] leading-[1.2] font-medium text-[var(--text-primary)] line-clamp-2">
            {property.title}
          </h3>

          <p className="mt-3 text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {property.priceDisplay}
          </p>

          {/* Architectural Specs Strip */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[var(--border-subtle)] py-3 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 shrink-0 text-[var(--brand-burgundy)]" aria-hidden="true" />
              <span className="truncate font-medium text-[var(--text-primary)]">
                {property.typology}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 shrink-0 text-[var(--brand-burgundy)]" aria-hidden="true" />
              <span className="truncate font-medium text-[var(--text-primary)]">
                {property.bathrooms}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="h-4 w-4 shrink-0 text-[var(--brand-burgundy)]" aria-hidden="true" />
              <span className="truncate font-medium text-[var(--text-primary)]">
                {property.areaUseful}
              </span>
            </div>
          </div>

          {/* Highlight feature tags */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {property.features.slice(0, 3).map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]"
              >
                <Sparkles className="h-2.5 w-2.5 text-[var(--brand-accent)]" aria-hidden="true" />
                {feat}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(property)}
          className="mt-5 flex min-h-[48px] w-full items-center justify-between rounded-xl border border-[var(--border-strong)] bg-transparent px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--brand-accent-accessible)] hover:bg-[var(--brand-accent-accessible)] hover:text-white cursor-pointer"
        >
          <span>Ver Detalhes</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
