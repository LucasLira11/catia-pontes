import type { ImageAsset } from "@/config/types";
import { Photo } from "./Photo";

type Props = {
  before: ImageAsset;
  after: ImageAsset;
  sizes: string;
  /** "stack": antes em cima, depois embaixo · "auto": empilhado no celular, lado a lado no desktop. */
  layout?: "stack" | "auto";
  className?: string;
};

/** Antes e depois em duas fotografias reais, com rótulos discretos. */
export function Diptych({ before, after, sizes, layout = "stack", className = "" }: Props) {
  return (
    <div className={`grid gap-1.5 ${layout === "auto" ? "lg:grid-cols-2" : ""} ${className}`}>
      {[
        { asset: before, label: "Antes", tone: "dark" as const },
        { asset: after, label: "Depois", tone: "light" as const },
      ].map((side) => (
        <div key={side.label} className="relative aspect-[4/3] overflow-hidden">
          <Photo asset={side.asset} sizes={sizes} tone={side.tone} hoverZoom labelAt="top" />
          <span
            className={`eyebrow absolute bottom-2 left-2 px-1.5 py-0.5 !text-[0.6rem] ${
              side.label === "Antes" ? "bg-paper/90 text-ink" : "bg-ink/85 text-paper"
            }`}
          >
            {side.label}
          </span>
        </div>
      ))}
    </div>
  );
}
