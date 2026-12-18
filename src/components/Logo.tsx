import Image from "next/image";
import { site } from "@/config/site";

/** Logotipo: usa a imagem configurada ou, na falta dela, o logotipo tipográfico. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  if (site.brand.logo) {
    return (
      <Image src={site.brand.logo} alt={site.brand.brandName} width={160} height={40} className="h-8 w-auto" priority />
    );
  }
  return (
    <span className={`flex flex-col leading-none ${inverted ? "text-paper" : "text-ink"}`}>
      <span className="display text-[1.375rem] tracking-[-0.02em] sm:text-[1.5rem]">{site.brand.brandName}</span>
      <span className={`mt-1 text-[0.5625rem] font-medium uppercase tracking-[0.32em] ${inverted ? "text-sand/70" : "text-taupe"}`}>
        {site.brand.descriptor}
      </span>
    </span>
  );
}
