import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/text";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const title = `${site.brand.professionalName} — Design de sobrancelhas`;
const description =
  "Design de sobrancelhas feminino e masculino, personalizado a partir dos traços de cada rosto. Atendimento individual no espaço da profissional ou a domicílio. Com cera, linha ou pinça. Também limpeza de pele, micropigmentação e depilação facial. Agende pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${site.brand.brandName}` },
  description,
  applicationName: site.brand.brandName,
  keywords: [
    "design de sobrancelhas",
    "design de sobrancelhas masculino",
    "especialista em sobrancelhas",
    "sobrancelhas",
    "limpeza de pele",
    "micropigmentação",
    "depilação facial",
    "depilação egípcia",
    "design de sobrancelhas com linha",
    "atendimento a domicílio",
    site.brand.professionalName,
  ],
  authors: [{ name: site.brand.professionalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.brand.brandName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ef",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bodoni.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        {/* Ativa as animações de entrada apenas quando há JavaScript */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
