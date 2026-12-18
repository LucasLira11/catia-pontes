import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Cta } from "./Cta";
import { Missing } from "./Missing";

/** Serviços complementares — presentes, mas em escala menor que a especialidade. */
export function Services() {
  return (
    <section id="estetica" aria-labelledby="services-title" className="bg-linen py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-4 text-taupe">
              <span className="folio text-sm normal-case tracking-normal text-cocoa">02</span>
              <span className="h-px w-10 bg-clay" aria-hidden="true" />
              Estética
            </p>
            <h2 id="services-title" className="display mt-6 text-[clamp(2.5rem,11vw,3.5rem)] lg:text-[4.5rem]">
              Outros <em>cuidados.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-6 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            <p className="prose-body text-taupe">
              Além das sobrancelhas, faço limpeza de pele, micropigmentação e depilação facial. Consulte a
              disponibilidade pelo WhatsApp.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-ink/15 lg:mt-20">
          {site.services.map((service, i) => (
            <Reveal
              as="li"
              key={service.id}
              id={service.id}
              className="border-b border-ink/15 py-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6 lg:py-14"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="folio text-taupe">{String.fromCharCode(97 + i)}.</span>
                <h3 className="display text-[2.25rem] leading-none lg:text-[2.75rem]">{service.name}</h3>
              </div>

              {service.image && (
                <div className="group relative mt-6 aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:order-last lg:col-span-3 lg:col-start-10 lg:mt-0 lg:aspect-[4/5]">
                  <Photo asset={service.image} sizes="(min-width: 1024px) 22vw, 90vw" hoverZoom />
                </div>
              )}

              <div className="mt-6 lg:col-span-4 lg:col-start-5 lg:mt-1">
                <p className="prose-body text-cocoa">{service.description}</p>

                {service.details.length > 0 ? (
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/10 pt-5">
                    {service.details.map((d) => (
                      <div key={d.label}>
                        <dt className="eyebrow !text-[0.625rem] text-taupe">{d.label}</dt>
                        <dd className="mt-1 text-ink">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <Missing className="mt-5">Informações relevantes (duração, valores, orientações) — a preencher</Missing>
                )}

                <Cta href={whatsappLink(service.messageKey)} variant="text" icon="arrow" className="mt-7 text-ink">
                  Consultar disponibilidade
                </Cta>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
