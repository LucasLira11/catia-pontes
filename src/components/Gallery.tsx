"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import type { GalleryItem } from "@/config/types";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { ChevronIcon } from "./icons";
import { instagramLink } from "@/lib/whatsapp";

/** Composição assimétrica no desktop — repete a cada 6 itens. */
const desktopLayout = [
  "lg:col-span-7 lg:col-start-1",
  "lg:col-span-4 lg:col-start-9 lg:mt-40",
  "lg:col-span-4 lg:col-start-2 lg:-mt-10",
  "lg:col-span-6 lg:col-start-7 lg:mt-24",
  "lg:col-span-5 lg:col-start-1 lg:-mt-6",
  "lg:col-span-4 lg:col-start-8 lg:mt-16",
];

function Slide({ item, index }: { item: GalleryItem; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  const sizes = "(min-width: 1024px) 40vw, 82vw";

  return (
    <figure className="group">
      {item.kind === "antes-depois" ? (
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { asset: item.before, label: "Antes", tone: "dark" as const },
            { asset: item.after, label: "Depois", tone: "light" as const },
          ].map((side) => (
            <div key={side.label} className="relative aspect-[2/3] overflow-hidden lg:aspect-[3/4]">
              <Photo asset={side.asset} sizes="(min-width: 1024px) 22vw, 42vw" tone={side.tone} hoverZoom />
              <span className="eyebrow absolute left-2 top-2 bg-paper/85 px-1.5 py-0.5 !text-[0.6rem] text-ink">
                {side.label}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`relative overflow-hidden ${index % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
          <Photo asset={item.image} sizes={sizes} hoverZoom />
        </div>
      )}
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-3">
        <span className="flex items-baseline gap-3">
          <span className="folio text-sm text-taupe">{n}</span>
          <span className="text-[0.95rem] text-ink">{item.caption}</span>
        </span>
        <span className="eyebrow !text-[0.625rem] text-taupe">{item.category}</span>
      </figcaption>
    </figure>
  );
}

export function Gallery() {
  const items = site.gallery;
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const ig = instagramLink();

  // Atualiza o contador conforme a rolagem horizontal (mobile)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const slide = track.firstElementChild as HTMLElement | null;
      if (!slide) return;
      const step = slide.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
      setActive(Math.min(items.length - 1, Math.round(track.scrollLeft / step)));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [items.length]);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const target = track?.children[Math.max(0, Math.min(items.length - 1, active + dir))] as HTMLElement | undefined;
    if (track && target) track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <section id="resultados" aria-labelledby="gallery-title" className="bg-paper py-20 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between gap-6 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-taupe">Galeria</p>
            <h2 id="gallery-title" className="display mt-5 text-[clamp(2.75rem,12vw,4rem)] lg:text-[6.5rem]">
              Resultados, <em>de perto.</em>
            </h2>
          </Reveal>
          <Reveal delay={150} className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <p className="prose-body text-taupe">
              Antes e depois, detalhes dos fios e momentos do atendimento. Todas as fotografias são de trabalhos
              reais, publicadas com autorização.
            </p>
          </Reveal>
        </div>

        {/* Controles do carrossel (mobile/tablet) */}
        <div className="mt-10 flex items-center justify-between lg:hidden" aria-hidden={items.length < 2}>
          <p className="folio text-taupe" aria-live="polite">
            <span className="text-2xl text-ink">{String(active + 1).padStart(2, "0")}</span>
            <span className="mx-2">/</span>
            {String(items.length).padStart(2, "0")}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={active === 0}
              className="flex size-12 items-center justify-center border border-ink/20 transition-opacity disabled:opacity-30"
              aria-label="Foto anterior"
            >
              <ChevronIcon className="size-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={active === items.length - 1}
              className="flex size-12 items-center justify-center border border-ink/20 transition-opacity disabled:opacity-30"
              aria-label="Próxima foto"
            >
              <ChevronIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 lg:mx-auto lg:mt-20 lg:grid lg:max-w-[1440px] lg:snap-none lg:grid-cols-12 lg:gap-x-6 lg:gap-y-16 lg:overflow-visible lg:px-12"
        aria-label="Galeria de resultados"
      >
        {items.map((item, i) => (
          <li
            key={i}
            className={`w-[82vw] max-w-[440px] shrink-0 snap-start lg:w-auto lg:max-w-none ${desktopLayout[i % desktopLayout.length]}`}
          >
            <Reveal delay={(i % 2) * 120}>
              <Slide item={item} index={i} />
            </Reveal>
          </li>
        ))}
        <li aria-hidden="true" className="w-1 shrink-0 lg:hidden" />
      </ul>

      <div className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-8 lg:mt-24 lg:px-12">
        <p className="prose-body max-w-[40ch] text-taupe lg:hidden">
          Todas as fotografias são de trabalhos reais, publicadas com autorização.
        </p>
        {ig && (
          <a href={ig} target="_blank" rel="noopener noreferrer" className="eyebrow link-line mt-6 inline-block text-ink lg:mt-0">
            Mais trabalhos no Instagram
          </a>
        )}
      </div>
    </section>
  );
}
