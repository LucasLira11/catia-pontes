"use client";

import { useId, useState } from "react";
import type { ImageAsset } from "@/config/types";
import { Photo } from "./Photo";

type Props = {
  before: ImageAsset;
  after: ImageAsset;
  sizes: string;
  className?: string;
  tone?: "light" | "dark";
};

/** Comparador antes/depois. Acessível por teclado (setas) e toque. */
export function BeforeAfter({ before, after, sizes, className = "", tone = "light" }: Props) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      {/* Depois (base) */}
      <Photo asset={after} sizes={sizes} tone={tone} />
      {/* Antes (recortado) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo asset={before} sizes={sizes} tone={tone === "light" ? "dark" : "light"} />
      </div>

      {/* Linha divisória */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-paper" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper bg-ink/30 text-paper backdrop-blur-sm">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <span className="eyebrow pointer-events-none absolute left-3 top-3 bg-paper/85 px-2 py-1 !text-[0.625rem] text-ink">Antes</span>
      <span className="eyebrow pointer-events-none absolute right-3 top-3 bg-ink/80 px-2 py-1 !text-[0.625rem] text-paper">Depois</span>

      <label htmlFor={id} className="sr-only">
        Comparar antes e depois — deslize para revelar
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}
