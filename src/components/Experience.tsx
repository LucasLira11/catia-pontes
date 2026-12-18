import { site } from "@/config/site";
import { richText } from "@/lib/text";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { Cta } from "./Cta";
import { Missing } from "./Missing";
import { BrowMark } from "./BrowMark";

/** Modalidades de atendimento: no espaço da profissional e a domicílio. Composição tipográfica, sem fotos. */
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

        <div className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-2 lg:gap-6">
          {/* Modalidade 01 — no meu espaço */}
          {studio && (
            <Reveal as="article" className="relative flex flex-col overflow-hidden bg-sand px-6 pb-10 pt-8 sm:px-10 lg:min-h-[560px] lg:px-14 lg:pb-14 lg:pt-12">
              <span aria-hidden="true" className="folio pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] leading-none text-cocoa/[0.07] lg:text-[13rem]">
                01
              </span>
              <p className="eyebrow relative text-taupe">{studio.label}</p>
              <h3 className="display relative mt-5 text-[2.75rem] leading-none lg:text-[4rem]">{studio.title}</h3>
              <BrowMark variant="hairs" className="relative mt-8 w-24 text-cocoa/70" />
              <p className="prose-body relative mt-8 max-w-[40ch] text-cocoa">{studio.text}</p>
              <div aria-hidden="true" className="min-h-8 flex-1" />
              <div className="relative border-t border-ink/15 pt-5 text-sm text-taupe">
                {contact.location ? (
                  <p>
                    <span className="eyebrow mr-3 !text-[0.625rem]">Região</span>
                    <span className="text-ink">{contact.location}</span>
                  </p>
                ) : (
                  <Missing>Região/bairro de atendimento — a preencher (opcional)</Missing>
                )}
              </div>
              <Cta href={whatsappLink("sobrancelhas")} variant="text" className="relative mt-7 self-start text-ink">
                Agendar no meu espaço
              </Cta>
            </Reveal>
          )}

          {/* Modalidade 02 — na sua casa (tom escuro) */}
          {home && (
            <Reveal as="article" delay={120} className="relative flex flex-col overflow-hidden bg-ink px-6 pb-10 pt-8 text-paper sm:px-10 lg:min-h-[560px] lg:px-14 lg:pb-14 lg:pt-12">
              <span aria-hidden="true" className="folio pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] leading-none text-paper/[0.06] lg:text-[13rem]">
                02
              </span>
              <p className="eyebrow relative text-sand/60">{home.label}</p>
              <h3 className="display relative mt-5 text-[2.75rem] leading-none lg:text-[4rem]">{home.title}</h3>
              <BrowMark variant="hairs" className="relative mt-8 w-24 text-sand/60" />
              <p className="prose-body relative mt-8 max-w-[42ch] text-sand/80">{home.text}</p>

              <div aria-hidden="true" className="min-h-8 flex-1" />
              <dl className="relative space-y-4 border-t border-sand/20 pt-5 text-sm">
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

              <Cta href={whatsappLink("domicilio")} variant="light" icon="whatsapp" className="relative mt-8 w-full sm:w-auto sm:self-start">
                Consultar atendimento a domicílio
              </Cta>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
