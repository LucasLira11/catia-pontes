import { site } from "@/config/site";
import { siteUrl } from "@/lib/text";
import { instagramLink } from "@/lib/whatsapp";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BrowsSection } from "@/components/BrowsSection";
import { Gallery } from "@/components/Gallery";
import { Services } from "@/components/Services";
import { Experience } from "@/components/Experience";
import { About } from "@/components/About";
import { Credentials } from "@/components/Credentials";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function Home() {
  const ig = instagramLink();
  const phone = site.contact.whatsapp.replace(/\D/g, "");

  // Dados estruturados (SEO local). Só inclui o que foi informado.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.brand.brandName,
    description: "Design de sobrancelhas, limpeza de pele e micropigmentação. Atendimento individual e a domicílio.",
    url: siteUrl,
    founder: { "@type": "Person", name: site.brand.professionalName },
    ...(phone && { telephone: `+${phone}` }),
    ...(ig && { sameAs: [ig] }),
    ...(site.contact.location && { areaServed: site.contact.location }),
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Design de sobrancelhas" } },
      ...site.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
    ],
  };

  return (
    <>
      <a
        href="#conteudo"
        className="eyebrow sr-only z-[60] bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <BrowsSection />
        <Gallery />
        <Services />
        <Experience />
        <About />
        <Credentials />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
