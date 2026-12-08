"use client";

import React from "react";
import { ShieldCheck, Award, Building2, Globe2, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface HeritageConciergeSectionProps {
  onOpenSchedule: (topic: string) => void;
}

const TRUST_METRICS = [
  { value: "Desde 2006", label: "Quase duas décadas de excelência no mercado português" },
  { value: "AMI 9616", label: "Licença oficial de mediação imobiliária certificada" },
  { value: "5 Regiões", label: "Lisboa, Montijo, Alcochete, Évora e Algarve" },
  { value: "360° Concierge", label: "Acompanhamento jurídico, fiscal e personalizado" },
];

export function HeritageConciergeSection({
  onOpenSchedule,
}: HeritageConciergeSectionProps) {
  return (
    <section
      id="quem-somos"
      className="border-t border-[var(--border-subtle)] bg-[var(--surface-canvas)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-accent-accessible)]">
                Quem Somos • Legado & Confiança
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[var(--text-primary)]">
                O nosso ponto forte é a sua felicidade.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)]">
                A operar no mercado imobiliário desde <strong className="text-[var(--text-primary)]">2006</strong>, a{" "}
                <strong className="text-[var(--text-primary)]">Casa10 Mediação Imobiliária (AMI: 9616)</strong> afirma-se pelo padrão de rigor, proximidade e seriedade em cada transação. Partindo de Lisboa para escritórios abertos ao público no Montijo, Alcochete e Évora — com portfólio alargado ao Algarve e Costa de Prata — unimos conhecimento local profundo a uma rede internacional de compradores.
              </p>

              {/* Leadership Quote */}
              <blockquote className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6">
                <p className="font-serif text-xl italic leading-relaxed text-[var(--text-primary)]">
                  “Cada imóvel representa uma história singular. A nossa missão é assegurar que comprar, vender ou investir em Portugal decorre com total transparência, discrição e resultados acima das expectativas.”
                </p>
                <footer className="mt-4 flex items-center gap-3 text-xs">
                  <span className="h-0.5 w-6 bg-[var(--brand-accent)]" aria-hidden="true" />
                  <strong className="uppercase tracking-[0.14em] text-[var(--text-primary)]">
                    Vítor Rodelo
                  </strong>
                  <span className="text-[var(--text-muted)]">• CEO, Casa10 Mediação Imobiliária</span>
                </footer>
              </blockquote>

              {/* Metrics Strip */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {TRUST_METRICS.map((m) => (
                  <div
                    key={m.value}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4"
                  >
                    <p className="font-serif text-2xl font-semibold text-[var(--brand-burgundy)]">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Concierge & Golden Visa / Vender Cards */}
          <div id="golden-visa" className="space-y-5 lg:col-span-6">
            <Reveal delayMs={90}>
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[#101010] p-7 text-white sm:p-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f77397]">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  Golden Visa & Investimento Internacional
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium">
                  Assessoria Estratégica para Investidores Globais
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/78">
                  Apoio completo na seleção de ativos elegíveis, estruturação patrimonial, articulação com equipas jurídicas independentes e gestão chave-na-mão em Lisboa, Algarve e Alentejo.
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 text-xs text-white/85 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                    Due diligence documental completa
                  </li>
                  <li className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[var(--brand-accent)]" aria-hidden="true" />
                    Atendimento multilingue dedicado
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => onOpenSchedule("Consultoria Golden Visa")}
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                >
                  Solicitar Dossiê de Investimento
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={150}>
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-7 sm:p-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent-accessible)]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Vender com a Casa10
                </div>
                <h3 className="mt-3 font-serif text-3xl font-medium text-[var(--text-primary)]">
                  Quer valorizar e vender a sua propriedade?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Oferecemos estudo comparativo de mercado rigoroso, produção fotográfica editorial, Visita Virtual 3D e divulgação direcionada a uma carteira qualificada de compradores nacionais e internacionais.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenSchedule("Avaliação Gratuita do Meu Imóvel")}
                  className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--brand-primary)] bg-transparent px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-white cursor-pointer"
                >
                  Pedir Avaliação Gratuita
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
