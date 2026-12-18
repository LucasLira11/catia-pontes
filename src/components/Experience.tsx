import { site } from "@/config/site";
import { richText } from "@/lib/text";
import { whatsappLink } from "@/lib/whatsapp";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Cta } from "./Cta";
import { Missing } from "./Missing";

/** Modalidades de atendimento: no espaço da profissional e a domicílio. */
export function Experience() {
  const { experience, contact } = site;
  const [studio, home] = experience.modes;

  return (
    <section id="atendimento" aria-labelledby="experience-title" className="bg-paper py-20 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Abertura centrada — muda o ritmo em relação às seções anteriores */}
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="eyebrow text-taupe">O atendimento</p>
          <h2 id="experience-title" className="display mt-6 text-[clamp(2.6rem,11.5vw,4rem)] lg:text-[6rem]">
            {experience.title.map((line, i) => (
              <span key={i} className="block">
                {richText(line)}
              </span>
            ))}
          </h2>
          <p className="prose-body mx-auto mt-7 max-w-[46ch] text-taupe">{experience.intro}</p>
        </Reveal>

        {/* Modalidade 01 — no meu espaço */}
        {studio && (
          <article className="mt-20 lg:mt-32 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-6">
            <div className="-mx-5 sm:-mx-8 lg:col-span-7 lg:mx-0">
              <Reveal variant="mask" className="group relative aspect-[5/4] lg:aspect-[7/5]">
                <Photo asset={studio.image} sizes="(min-width: 1024px) 55vw, 100vw" hoverZoom labelAt="top" />
              </Reveal>
            </div>
            <Reveal className="relative z-10 -mt-14 ml-6 bg-paper pl-6 pt-8 sm:ml-16 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:ml-0 lg:pl-10 lg:pt-0">
              <p className="eyebrow text-taupe">{studio.label}</p>
              <h3 className="display mt-4 text-[2.5rem] leading-none lg:text-[3.5rem]">{studio.title}</h3>
              <p className="prose-body mt-6 max-w-[40ch] text-cocoa">{studio.text}</p>
              <div className="mt-6 border-t border-ink/15 pt-5 text-sm text-taupe">
                {contact.location ? (
                  <p>
                    <span className="eyebrow mr-3 !text-[0.625rem]">Região</span>
                    <span className="text-ink">{contact.location}</span>
                  </p>
                ) : (
                  <Missing>Região/bairro de atendimento — a preencher (opcional)</Missing>
                )}
              </div>
              <Cta href={whatsappLink("sobrancelhas")} variant="text" className="mt-7 text-ink">
                Agendar no meu espaço
              </Cta>
            </Reveal>
          </article>
        )}

        {/* Modalidade 02 — na sua casa (composição espelhada, em tom escuro) */}
        {home && (
          <article className="mt-20 bg-ink text-paper lg:mt-32 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <div className="relative aspect-[4/5] lg:order-last lg:col-span-5 lg:col-start-8 lg:aspect-auto lg:min-h-[640px]">
              <Reveal variant="mask" className="group absolute inset-0">
                <Photo asset={home.image} sizes="(min-width: 1024px) 40vw, 100vw" tone="dark" hoverZoom />
              </Reveal>
            </div>
            <Reveal className="px-6 py-12 sm:px-10 lg:col-span-6 lg:col-start-1 lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pl-16">
              <p className="eyebrow text-sand/60">{home.label}</p>
              <h3 className="display mt-4 text-[2.5rem] leading-none lg:text-[3.5rem]">{home.title}</h3>
              <p className="prose-body mt-6 max-w-[42ch] text-sand/80">{home.text}</p>

              <dl className="mt-8 space-y-4 border-t border-sand/20 pt-6 text-sm">
                <div>
                  <dt className="eyebrow !text-[0.625rem] text-sand/60">Regiões atendidas</dt>
                  <dd className="mt-1.5 text-paper">
                    {contact.homeServiceAreas.length > 0 ? (
                      contact.homeServiceAreas.join(" · ")
                    ) : site.showPlaceholders ? (
                      <Missing>Regiões atendidas — a preencher</Missing>
                    ) : (
                      "Consulte pelo WhatsApp"
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow !text-[0.625rem] text-sand/60">Deslocamento</dt>
                  <dd className="mt-1.5 text-paper">
                    {contact.homeServiceNote ?? "Condições combinadas previamente, conforme a região."}
                  </dd>
                </div>
              </dl>

              <Cta href={whatsappLink("domicilio")} variant="light" icon="whatsapp" className="mt-10 w-full sm:w-auto sm:self-start">
                Consultar atendimento a domicílio
              </Cta>
            </Reveal>
          </article>
        )}
      </div>
    </section>
  );
}
