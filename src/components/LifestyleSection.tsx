"use client";

import React from "react";
import Image from "next/image";
import { LIFESTYLES, type LifestyleKey } from "@/data/properties";
import { Reveal } from "./Reveal";

interface LifestyleSectionProps {
  activeLifestyle: LifestyleKey | null;
  onSelectLifestyle: (key: LifestyleKey) => void;
}

export function LifestyleSection({
  activeLifestyle,
  onSelectLifestyle,
}: LifestyleSectionProps) {
  return (
    <section
      id="estilos-de-vida"
      className="border-t border-[var(--border-subtle)] bg-[var(--surface-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent-accessible)]">
                Coleção Curada
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-tight font-medium text-[var(--text-primary)]">
                Escolha o Seu Estilo de Vida
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-muted)]">
              Selecione um ambiente de eleição para filtrar automaticamente as propriedades compatíveis no portfólio.
            </p>
          </div>
        </Reveal>

        {/* Horizontal scroll strip on mobile, 6-column editorial grid on desktop */}
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
          {LIFESTYLES.map((item, idx) => {
            const isSelected = activeLifestyle === item.key;
            return (
              <Reveal key={item.key} delayMs={idx * 55} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
                <button
                  type="button"
                  onClick={() => onSelectLifestyle(item.key)}
                  aria-pressed={isSelected}
                  className={`group relative flex h-80 w-full flex-col justify-end overflow-hidden rounded-2xl border text-left transition-transform duration-500 hover:-translate-y-1 cursor-pointer ${
                    isSelected
                      ? "border-[var(--brand-accent)] ring-2 ring-[var(--brand-accent)]"
                      : "border-[var(--border-subtle)]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`Estilo de vida ${item.key} — Casa10`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1023px) 72vw, 18vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15"
                  />
                  <div className="relative z-10 p-4 text-white">
                    <span className="inline-block rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                      {item.countLabel}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-medium leading-tight">
                      {item.key}
                    </h3>
                    <p className="mt-1.5 text-xs leading-snug text-white/80 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
