import Image from "next/image";
import type { ImageAsset } from "@/config/types";
import { site } from "@/config/site";
import { BrowMark } from "./BrowMark";

type Props = {
  asset: ImageAsset;
  /** `sizes` do next/image — ajuda o navegador a baixar o tamanho certo. */
  sizes: string;
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
  /** Aplica um leve zoom ao passar o mouse (somente desktop). */
  hoverZoom?: boolean;
  /** Posição da etiqueta do placeholder (evita sobreposição com outros elementos). */
  labelAt?: "top" | "bottom";
};

/**
 * Fotografia que ocupa 100% do contêiner pai (o pai define proporção e posição).
 * Sem `src`, exibe um placeholder claramente identificado — nunca uma imagem genérica.
 */
export function Photo({ asset, sizes, priority, tone = "light", className = "", hoverZoom, labelAt = "bottom" }: Props) {
  if (asset.src) {
    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`}>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${
            hoverZoom
              ? "transition-transform duration-[1600ms] ease-[var(--ease-editorial)] [@media(hover:hover)]:group-hover:scale-[1.04]"
              : ""
          }`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${asset.alt} (fotografia a inserir)`}
      data-tone={tone}
      className={`photo-placeholder absolute inset-0 overflow-hidden ${
        tone === "dark" ? "text-sand" : "text-cocoa"
      } ${className}`}
    >
      <BrowMark className="absolute left-1/2 top-1/2 w-[38%] max-w-[180px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13]" />
      {site.showPlaceholders && (
        <div className={`absolute inset-x-0 flex justify-end gap-3 p-3 sm:p-4 ${labelAt === "top" ? "top-0 text-right" : "bottom-0 justify-start"}`}>
          <span className="eyebrow max-w-[85%] !text-[0.625rem] !tracking-[0.18em] opacity-70">
            Foto a inserir — {asset.placeholder}
          </span>
        </div>
      )}
    </div>
  );
}
