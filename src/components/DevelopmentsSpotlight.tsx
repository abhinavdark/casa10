"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Box, Compass, Sparkles } from "lucide-react";
import type { Property } from "@/data/properties";
import { Reveal } from "./Reveal";

interface DevelopmentsSpotlightProps {
  developments: Property[];
  onSelectProperty: (property: Property) => void;
  onFilterVirtualTour: () => void;
}

export function DevelopmentsSpotlight({
  developments,
  onSelectProperty,
  onFilterVirtualTour,
}: DevelopmentsSpotlightProps) {
  return (
    <section
      id="empreendimentos"
      className="relative overflow-hidden bg-[#101010] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Casa10 burgundy editorial radial glow (zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 90% 10%, rgba(53, 3, 17, 0.72), transparent 60%), radial-gradient(480px circle at 10% 90%, rgba(242, 18, 80, 0.10), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f77397]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Empreendimentos de Assinatura
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-medium text-white">
                Arquitetura contemporânea nos endereços mais cobiçados de Portugal.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/75">
              Do traço internacional de Renzo Piano junto ao Tejo às residências exclusivas à beira-mar no Algarve e no Triângulo Dourado.
            </p>
          </div>
        </Reveal>

        {/* 3 Flagship Developments */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {developments.map((dev, idx) => (
            <Reveal key={dev.id} delayMs={idx * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] transition-transform duration-500 hover:-translate-y-1">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={dev.image}
                    alt={`${dev.title} — ${dev.shortLocation}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[var(--brand-accent-accessible)] px-3 py-1 text-[11px] font-semibold text-white">
                    {dev.shortLocation.split(",")[0]}
                  </span>
                  <span className="absolute bottom-3.5 left-3.5 text-sm font-semibold text-white">
                    {dev.priceDisplay}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">
                      {dev.typology} • Classe {dev.energyClass}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug font-medium text-white">
                      {dev.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/72 line-clamp-3">
                      {dev.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProperty(dev)}
                    className="mt-6 flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[var(--brand-accent)] hover:bg-[var(--brand-accent-accessible)] cursor-pointer"
                  >
                    <span>Explorar Empreendimento</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Visita Virtual 3D Spotlight Banner */}
        <Reveal delayMs={150}>
          <div
            id="visita-virtual"
            className="mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#350311] via-[#1c060d] to-[#101010] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                <Box className="h-3.5 w-3.5 text-[#f77397]" aria-hidden="true" />
                Visita Virtual 3D • Experiência Imersiva
              </span>
              <h3 className="mt-4 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-medium text-white">
                Visite cada residência à distância, com rigor arquitetónico ao detalhe.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
                Concebida para compradores nacionais e investidores internacionais, a Visita Virtual Casa10 permite explorar plantas, exposição solar, acabamentos e envolvência em tempo real, acompanhado por um consultor dedicado por videochamada privada.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onFilterVirtualTour}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Ver Imóveis com Visita Virtual
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15">
                <Image
                  src="/images/spotlight/interior-1.webp"
                  alt="Ambiente interior contemporâneo para Visita Virtual Casa10"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-medium">Tour 360° de Alta Definição</span>
                  <span className="rounded-full bg-black/65 px-2.5 py-1 text-[11px]">
                    Lisboa • Alentejo • Alcochete
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
