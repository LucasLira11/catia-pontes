import { site } from "@/config/site";

/**
 * Marca no layout uma informação que ainda precisa ser fornecida.
 * Com `showPlaceholders: false` (produção), nada é exibido.
 */
export function Missing({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (!site.showPlaceholders) return null;
  return (
    <span
      className={`inline-block border border-dashed border-current/40 px-2 py-1 text-[0.8125rem] italic leading-snug opacity-70 ${className}`}
    >
      {children}
    </span>
  );
}
