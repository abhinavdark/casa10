"use client";

import React, { useState } from "react";
import { Mail, Phone, Smartphone, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Casa10Logo } from "./Casa10Logo";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [gdpr, setGdpr] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !gdpr) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="contactos" className="bg-[#101010] text-white">
      {/* Minimal Luxury Newsletter Bar */}
      <div className="border-b border-white/10 bg-[#1b060d]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f77397]">
                Seleção Privada em Primeira Mão
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-white">
                Subscreva a nossa Newsletter
              </h2>
              <p className="mt-1.5 text-sm text-white/75">
                Receba oportunidades exclusivas, novos empreendimentos e análises de mercado antes da publicação geral.
              </p>
            </div>

            <div className="lg:col-span-7">
              {subscribed ? (
                <div
                  role="status"
                  className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-950/60 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    Subscrição confirmada. Obrigado por acompanhar o portfólio exclusivo Casa10.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex-1">
                      <label htmlFor="newsletter-email" className="sr-only">
                        Endereço de e-mail
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Introduza o seu endereço de e-mail"
                        className="min-h-[50px] w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/55"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--brand-accent-accessible)] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                    >
                      Subscrever
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-white/75">
                    <input
                      type="checkbox"
                      required
                      checked={gdpr}
                      onChange={(e) => setGdpr(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand-accent)]"
                    />
                    <span>
                      Declaro que li, compreendi e aceito a{" "}
                      <a
                        href="https://www.casa10.pt/politica-de-privacidade"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white"
                      >
                        Política de Privacidade
                      </a>{" "}
                      nos termos do RGPD para receção de comunicações da Casa10 Mediação Imobiliária.
                    </span>
                  </label>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Architectural Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Casa10Logo variant="light" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#f77397]">
              Casa10 Mediação Imobiliária Lda — AMI: 9616
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Excelência, seriedade e acompanhamento personalizado no segmento residencial de luxo, quintas, herdades e empreendimentos em Portugal desde 2006.
            </p>
          </div>

          {/* Headquarters & Contacts */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Sede & Contactos Oficiais
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/78">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
                <span>
                  Centro de Escritórios Panoramic, Av. do Atlântico 16 - 8.11, Parque das Nações, 1990-019 Lisboa, Portugal
                </span>
              </li>
              <li>
                <a
                  href="tel:+351214056000"
                  className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>(+351) 214 056 000 <span className="text-xs text-white/50">(rede fixa nacional)</span></span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+351964235300"
                  className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white"
                >
                  <Smartphone className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>(+351) 964 235 300 <span className="text-xs text-white/50">(rede móvel nacional)</span></span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:geral@casa10.pt"
                  className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>geral@casa10.pt</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Offices & Navigation */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Escritórios & Regiões
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>Lisboa (Parque das Nações)</li>
                <li>Montijo</li>
                <li>Alcochete</li>
                <li>Évora</li>
                <li>Algarve</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#portfolio" className="hover:text-white">
                    Portfólio
                  </a>
                </li>
                <li>
                  <a href="#empreendimentos" className="hover:text-white">
                    Empreendimentos
                  </a>
                </li>
                <li>
                  <a href="#visita-virtual" className="hover:text-white">
                    Visita Virtual
                  </a>
                </li>
                <li>
                  <a href="#golden-visa" className="hover:text-white">
                    Golden Visa
                  </a>
                </li>
                <li>
                  <a href="#quem-somos" className="hover:text-white">
                    Quem Somos
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Casa10 Mediação Imobiliária Lda • AMI: 9616 • Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="https://www.casa10.pt/politica-de-privacidade"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Política de Privacidade
            </a>
            <a
              href="https://www.casa10.pt/termos-e-condicoes"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Termos e Condições
            </a>
            <a
              href="https://www.livroreclamacoes.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Livro de Reclamações
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
