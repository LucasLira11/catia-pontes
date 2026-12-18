"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { Reveal } from "./Reveal";
import { ChevronIcon } from "./icons";

/** Depoimentos em formato de citação editorial — um por vez, em destaque. */
export function Testimonials() {
  const items = site.testimonials;
  const [index, setIndex] = useState(0);

  if (items.length === 0 && !site.showPlaceholders) return null;

  const current = items[index];

  return (
    <section aria-labelledby="testimonials-title" className="border-t border-ink/10 bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:px-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow text-taupe">Palavras de clientes</p>
          <h2 id="testimonials-title" className="sr-only">
            Depoimentos
          </h2>
          {items.length > 1 && (
            <p className="folio mt-6 text-taupe" aria-live="polite">
              <span className="text-3xl text-ink">{String(index + 1).padStart(2, "0")}</span>
              <span className="mx-2">/</span>
              {String(items.length).padStart(2, "0")}
            </p>
          )}
        </Reveal>

        <div className="mt-10 lg:col-span-8 lg:col-start-5 lg:mt-0">
          {current ? (
            <figure key={index} className="fade-in">
              <blockquote className="display text-[clamp(1.85rem,7.5vw,2.5rem)] leading-[1.15] tracking-[-0.015em] lg:text-[3.25rem]">
                <span aria-hidden="true" className="text-taupe">
                  “
                </span>
                {current.quote}
                <span aria-hidden="true" className="text-taupe">
                  ”
                </span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-clay" aria-hidden="true" />
                <span className="text-ink">{current.author}</span>
                {current.detail && <span className="eyebrow !text-[0.625rem] text-taupe">{current.detail}</span>}
              </figcaption>
            </figure>
          ) : (
            <Reveal>
              <p className="display text-[clamp(1.85rem,7.5vw,2.5rem)] leading-[1.15] text-taupe/70 lg:text-[3.25rem]">
                <em>Este espaço está reservado para as palavras de quem já passou por aqui.</em>
              </p>
              <p className="mt-6 inline-block border border-dashed border-taupe/50 px-2 py-1 text-[0.8125rem] italic text-taupe">
                Depoimentos reais, com autorização — a preencher em site.testimonials
              </p>
            </Reveal>
          )}

          {items.length > 1 && (
            <div className="mt-12 flex gap-2">
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                className="flex size-12 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-paper"
                aria-label="Depoimento anterior"
              >
                <ChevronIcon className="size-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % items.length)}
                className="flex size-12 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-paper"
                aria-label="Próximo depoimento"
              >
                <ChevronIcon className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
