type Props = {
  className?: string;
  /** Anima o traço sendo desenhado (respeita prefers-reduced-motion). */
  draw?: boolean;
  delay?: number;
  strokeWidth?: number;
};

/**
 * Assinatura gráfica da marca: o arco de uma sobrancelha em um único traço,
 * com afinamento sugerido por dois traços sobrepostos.
 */
export function BrowLine({ className, draw = false, delay = 400, strokeWidth = 1.25 }: Props) {
  return (
    <svg
      viewBox="0 0 240 60"
      fill="none"
      aria-hidden="true"
      className={`${draw ? "brow-draw" : ""} ${className ?? ""}`}
      style={{ ["--draw-delay" as string]: `${delay}ms` }}
    >
      <path
        pathLength={1}
        d="M4 50 C 34 30, 72 14, 120 10 C 156 7, 186 12, 204 22 C 216 29, 226 38, 236 50"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        pathLength={1}
        d="M14 47 C 42 31, 78 19, 122 16 C 156 14, 182 18, 200 27"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
        opacity={0.55}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
