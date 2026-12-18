"use client";

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** "up" (padrão): sobe e aparece · "fade": só aparece · "mask": revela de baixo para cima. */
  variant?: "up" | "fade" | "mask";
  delay?: number;
  style?: CSSProperties;
  id?: string;
};

/** Entrada suave ao rolar a página. Sem JS ou com movimento reduzido, o conteúdo aparece normalmente. */
export function Reveal({ as: Tag = "div", children, className, variant = "up", delay = 0, style, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant === "up" ? "" : variant}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
