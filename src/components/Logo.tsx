import Image from "next/image";
import { site } from "@/config/site";
import { BrowMark } from "./BrowMark";

/** Logotipo: usa a imagem configurada ou, na falta dela, o logotipo tipográfico. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  if (site.brand.logo) {
    return (
      <Image src={site.brand.logo} alt={site.brand.brandName} width={160} height={40} className="h-8 w-auto" priority />
    );
  }
  return (
    <span className={`flex items-center gap-3 leading-none ${inverted ? "text-paper" : "text-ink"}`}>
      <BrowMark className={`w-10 shrink-0 sm:w-11 ${inverted ? "text-sand" : "text-cocoa"}`} />
      <span aria-hidden="true" className={`h-7 w-px ${inverted ? "bg-sand/30" : "bg-clay"}`} />
      <span className="flex flex-col">
        <span className="display text-[1.3rem] tracking-[-0.02em] sm:text-[1.45rem]">{site.brand.brandName}</span>
        <span className={`mt-1 text-[0.5rem] font-medium uppercase tracking-[0.32em] sm:text-[0.5625rem] ${inverted ? "text-sand/70" : "text-taupe"}`}>
          {site.brand.descriptor}
        </span>
      </span>
    </span>
  );
}
