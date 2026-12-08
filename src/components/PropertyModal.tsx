"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Zap,
  CheckCircle2,
  Phone,
  MessageCircle,
  ExternalLink,
  CalendarCheck,
} from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (property) {
      setPhotoIdx(0);
      setSubmitted(false);
      setMessage(
        `Olá Casa10, gostaria de agendar uma visita ou receber o dossiê completo do imóvel Ref. ${property.ref} (${property.title}).`
      );
    }
  }, [property]);

  const gallery = property?.gallery ?? [];

  const handleNext = useCallback(() => {
    if (gallery.length <= 1) return;
    setPhotoIdx((prev) => (prev + 1) % gallery.length);
  }, [gallery.length]);

  const handlePrev = useCallback(() => {
    if (gallery.length <= 1) return;
    setPhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    if (!property) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [property, onClose, handleNext, handlePrev]);

  if (!property) return null;

  const whatsappUrl = `https://wa.me/351914012774?text=${encodeURIComponent(
    `Olá Casa10! Tenho interesse no imóvel Ref. ${property.ref} — ${property.title} (${property.priceDisplay}).`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 lg:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Sheet */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-white/15 bg-[var(--surface-elevated)] shadow-2xl sm:rounded-3xl lg:grid lg:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do imóvel"
          className="absolute top-3.5 right-3.5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-colors hover:bg-[var(--brand-accent-accessible)] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left Column: Interactive Photo Gallery */}
        <div className="relative flex flex-col bg-[#101010] lg:col-span-7">
          <div
            className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[440px] lg:flex-1"
            onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
              if (diff > 45) handlePrev();
              else if (diff < -45) handleNext();
              setTouchStartX(null);
            }}
          >
            <Image
              src={gallery[photoIdx] ?? property.image}
              alt={`${property.title} — fotografia ${photoIdx + 1}`}
              fill
              sizes="(max-width: 1023px) 100vw, 60vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
            />

            {/* Top Left Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-[var(--brand-accent-accessible)] px-3.5 py-1 text-xs font-semibold text-white">
                {property.tag}
              </span>
              <span className="rounded-full bg-black/65 px-3.5 py-1 font-mono text-xs text-white backdrop-blur-md">
                Ref. {property.ref}
              </span>
            </div>

            {/* Gallery Navigation */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Fotografia anterior"
                  className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[var(--brand-accent-accessible)] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Fotografia seguinte"
                  className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-[var(--brand-accent-accessible)] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
              <span>
                Fotografia {photoIdx + 1} de {gallery.length}
              </span>
              <a
                href={property.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/80"
              >
                Ver ficha oficial casa10.pt
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Thumbnails */}
          {gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto bg-[#161415] p-3">
              {gallery.map((imgUrl, i) => (
                <button
                  key={imgUrl + i}
                  type="button"
                  onClick={() => setPhotoIdx(i)}
                  aria-label={`Selecionar fotografia ${i + 1}`}
                  className={`relative h-14 w-22 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity cursor-pointer ${
                    photoIdx === i
                      ? "border-[var(--brand-accent)] opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${property.title} miniatura ${i + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Specs, Editorial Copy & Concierge Form */}
        <div className="overflow-y-auto p-5 sm:p-7 lg:col-span-5 lg:max-h-[90vh]">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent-accessible)]">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {property.shortLocation}
          </p>

          <h2
            id="property-modal-title"
            className="mt-2 font-serif text-2xl leading-tight font-medium text-[var(--text-primary)] sm:text-3xl"
          >
            {property.title}
          </h2>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <span className="text-2xl font-bold text-[var(--text-primary)]">
              {property.priceDisplay}
            </span>
            <span className="rounded-full bg-[var(--brand-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand-burgundy)]">
              {property.nature} • {property.transaction}
            </span>
          </div>

          {/* Complete Technical Specs Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-4 text-xs">
            <div className="flex items-center gap-2.5">
              <BedDouble className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
              <div>
                <span className="block text-[var(--text-muted)]">Tipologia</span>
                <strong className="text-[var(--text-primary)]">{property.typology}</strong>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Bath className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
              <div>
                <span className="block text-[var(--text-muted)]">Casas de Banho</span>
                <strong className="text-[var(--text-primary)]">{property.bathrooms}</strong>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Maximize2 className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
              <div>
                <span className="block text-[var(--text-muted)]">Área Útil / Total</span>
                <strong className="text-[var(--text-primary)]">
                  {property.areaUseful}
                  {property.areaTotal ? ` (${property.areaTotal})` : ""}
                </strong>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
              <div>
                <span className="block text-[var(--text-muted)]">Classe Energética</span>
                <strong className="text-[var(--text-primary)]">Classe {property.energyClass}</strong>
              </div>
            </div>
          </div>

          {/* Editorial Description */}
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
              Descrição do Imóvel
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {property.description}
            </p>
          </div>

          {/* Highlights */}
          <ul className="mt-4 space-y-2">
            {property.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent-accessible)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* 1-Click Direct Contact Buttons */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#117A42] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Direto
            </a>
            <a
              href="tel:+351214056000"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-subtle)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Ligar Agora
            </a>
          </div>

          {/* Agendar Visita / Pedido de Informação Mini-Form */}
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-canvas)] p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              <CalendarCheck className="h-4 w-4 text-[var(--brand-accent-accessible)]" aria-hidden="true" />
              Agendar Visita / Pedido de Informação
            </h3>

            {submitted ? (
              <div
                role="status"
                className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900"
              >
                <p className="font-semibold">Pedido registado com sucesso.</p>
                <p className="mt-1">
                  Um consultor sénior da Casa10 entrará em contacto brevemente para confirmar a visita ao imóvel{" "}
                  <strong>Ref. {property.ref}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="modal-name" className="sr-only">
                      Nome completo
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome completo"
                      className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-phone" className="sr-only">
                      Telemóvel
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Telemóvel (+351)"
                      className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="modal-email" className="sr-only">
                    E-mail
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    className="min-h-[48px] w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </div>
                <div>
                  <label htmlFor="modal-msg" className="sr-only">
                    Mensagem
                  </label>
                  <textarea
                    id="modal-msg"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-white p-3 text-xs text-[var(--text-primary)]"
                  />
                </div>
                <button
                  type="submit"
                  className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[var(--brand-accent-accessible)] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--brand-accent-hover)] cursor-pointer"
                >
                  Confirmar Pedido de Visita
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
