"use client";

import React, { useEffect, useState } from "react";
import { X, CalendarCheck, Phone, MessageCircle, CheckCircle2 } from "lucide-react";

interface ScheduleModalProps {
  open: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export function ScheduleModal({
  open,
  initialTopic = "Agendar Visita Privada",
  onClose,
}: ScheduleModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("Lisboa");
  const [topic, setTopic] = useState(initialTopic);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setTopic(initialTopic);
    setDone(false);
  }, [initialTopic, open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-t-3xl border border-white/15 bg-[var(--surface-elevated)] p-6 shadow-2xl sm:rounded-3xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="absolute top-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--brand-accent-accessible)]">
          Concierge Privado Casa10 • AMI 9616
        </p>
        <h2
          id="schedule-modal-title"
          className="mt-2 font-serif text-3xl font-medium text-[var(--text-primary)]"
        >
          {topic}
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Acompanhamento dedicado em português, inglês, espanhol ou francês nas nossas delegações de Lisboa, Montijo, Alcochete, Évora e Algarve.
        </p>

        {done ? (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950"
          >
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              Solicitação enviada com sucesso
            </div>
            <p className="mt-2 text-xs leading-relaxed text-emerald-900">
              Obrigado, {name || "Estimado Cliente"}. A equipa Casa10 de{" "}
              <strong>{region}</strong> entrará em contacto brevemente para confirmar a sua reunião ou visita.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 min-h-[48px] w-full rounded-xl bg-[var(--brand-primary)] text-xs font-semibold uppercase tracking-[0.14em] text-white cursor-pointer"
            >
              Voltar ao Portfólio
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="mt-5 space-y-3"
          >
            <div>
              <label htmlFor="sched-name" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                Nome completo
              </label>
              <input
                id="sched-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Mariana Albuquerque"
                className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="sched-phone" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                  Telemóvel
                </label>
                <input
                  id="sched-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+351 9XX XXX XXX"
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="sched-email" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                  E-mail
                </label>
                <input
                  id="sched-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@exemplo.pt"
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="sched-region" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                  Região de interesse
                </label>
                <select
                  id="sched-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3 text-sm"
                >
                  <option value="Lisboa">Lisboa (Parque das Nações)</option>
                  <option value="Alcochete">Alcochete</option>
                  <option value="Montijo">Montijo</option>
                  <option value="Évora & Alentejo">Évora & Alentejo</option>
                  <option value="Algarve">Algarve</option>
                  <option value="Nazaré">Nazaré</option>
                </select>
              </div>
              <div>
                <label htmlFor="sched-topic" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                  Assunto
                </label>
                <select
                  id="sched-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-3 text-sm"
                >
                  <option value="Agendar Visita Privada">Agendar Visita Privada</option>
                  <option value="Visita Virtual 3D Assistida">Visita Virtual 3D Assistida</option>
                  <option value="Avaliação Gratuita do Meu Imóvel">Avaliação Gratuita do Meu Imóvel</option>
                  <option value="Consultoria Golden Visa">Consultoria Golden Visa</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent-accessible)] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--brand-accent-hover)] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Enviar Pedido de Contacto
            </button>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href="https://wa.me/351914012774"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
              >
                <MessageCircle className="h-4 w-4 text-[#117A42]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href="tel:+351214056000"
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
              >
                <Phone className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
                (+351) 214 056 000
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
