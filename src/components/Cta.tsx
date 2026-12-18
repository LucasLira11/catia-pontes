import { ArrowIcon, WhatsAppIcon } from "./icons";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light" | "text";
  icon?: "arrow" | "whatsapp";
  className?: string;
  /** Links externos (WhatsApp, Instagram) abrem em nova aba. */
  external?: boolean;
};

const base =
  "group/cta relative inline-flex min-h-12 items-center justify-center gap-3 eyebrow !text-[0.72rem] transition-colors duration-500 ease-[var(--ease-editorial)]";

const variants = {
  solid: "bg-ink px-7 text-paper hover:bg-cocoa",
  outline: "border border-current px-7 hover:bg-ink hover:text-paper hover:border-ink",
  light: "bg-paper px-7 text-ink hover:bg-sand",
  text: "px-0 whitespace-nowrap",
};

export function Cta({ href, children, variant = "solid", icon = "arrow", className = "", external }: Props) {
  const ext = external ?? href.startsWith("http");
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon === "whatsapp" && <WhatsAppIcon className="size-4 shrink-0" />}
      <span className={variant === "text" ? "link-line" : ""}>{children}</span>
      {icon === "arrow" && (
        <ArrowIcon className="size-4 shrink-0 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/cta:translate-x-1" />
      )}
      {ext && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  );
}
