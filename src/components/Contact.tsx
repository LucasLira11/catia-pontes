import { site } from "@/config/site";
import type { WhatsAppMessageKey } from "@/config/types";
import { whatsappLink, instagramLink, instagramHandle } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { Missing } from "./Missing";
import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { BrowMark } from "./BrowMark";

const options: { key: WhatsAppMessageKey; label: string; note: string; primary?: boolean }[] = [
  { key: "sobrancelhas", label: "Agendar design de sobrancelhas", note: "Especialidade", primary: true },
  { key: "limpezaDePele", label: "Consultar limpeza de pele", note: "Estética" },
  { key: "micropigmentacao", label: "Consultar micropigmentação", note: "Estética" },
  { key: "depilacaoFacial", label: "Consultar depilação facial", note: "Estética" },
  { key: "domicilio", label: "Consultar atendimento a domicílio", note: "Na sua casa" },
];

/** Agendamento e contato — o WhatsApp é o canal principal. */
export function Contact() {
  const { contact } = site;
  const ig = instagramLink();
  const handle = instagramHandle();

  return (
    <section id="contato" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-20 sm:px-8 lg:px-12 lg:pb-28 lg:pt-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-4 text-sand/60">
              <span className="folio text-sm normal-case tracking-normal text-sand">04</span>
              <span className="h-px w-10 bg-sand/30" aria-hidden="true" />
              Agendamento
            </p>
            <h2 id="contact-title" className="display mt-8 text-[clamp(3.2rem,15vw,5rem)] lg:text-[7.5rem]">
              Vamos <br />
              <em className="pl-[10%]">marcar?</em>
            </h2>
            <BrowMark variant="hairs" className="mt-8 w-40 text-sand/60" />
            <p className="prose-body mt-8 max-w-[38ch] text-sand/75">
              O agendamento é feito pelo WhatsApp. Escolha o assunto e a mensagem já chega pronta — é só enviar.
            </p>
          </Reveal>

          {/* Opções de WhatsApp */}
          <Reveal delay={120} className="mt-12 lg:col-span-6 lg:col-start-7 lg:mt-2">
            <ul className="border-t border-sand/20">
              {options.map((opt) => (
                <li key={opt.key} className="border-b border-sand/20">
                  <a
                    href={whatsappLink(opt.key)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[5.25rem] items-center justify-between gap-4 py-5 transition-colors duration-500"
                  >
                    <span>
                      <span className="eyebrow block !text-[0.625rem] text-sand/50">{opt.note}</span>
                      <span
                        className={`mt-1.5 block transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-2 ${
                          opt.primary ? "display text-[1.75rem] leading-tight lg:text-[2.1rem]" : "text-[1.1rem]"
                        }`}
                      >
                        {opt.label}
                      </span>
                    </span>
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                        opt.primary ? "bg-paper text-ink" : "border border-sand/30 group-hover:bg-paper group-hover:text-ink"
                      }`}
                    >
                      {opt.primary ? <WhatsAppIcon className="size-5" /> : <ArrowIcon className="size-4" />}
                    </span>
                    <span className="sr-only"> — abre o WhatsApp em nova aba</span>
                  </a>
                </li>
              ))}
            </ul>

            {!contact.whatsapp && <Missing className="mt-4 text-sand">Número de WhatsApp — a preencher em site.contact.whatsapp</Missing>}
          </Reveal>
        </div>

        {/* Informações */}
        <div className="mt-20 grid gap-10 border-t border-sand/20 pt-10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4 lg:gap-6">
          <div>
            <h3 className="eyebrow text-sand/50">Atendimento</h3>
            <p className="mt-3 leading-relaxed text-sand/85">
              Individual e com horário marcado, no meu espaço ou na sua casa.
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-sand/50">Horários</h3>
            {contact.hours.length > 0 ? (
              <ul className="mt-3 space-y-1 text-sand/85">
                {contact.hours.map((h) => (
                  <li key={h.days}>
                    {h.days} <span className="text-sand/50">—</span> {h.hours}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 leading-relaxed text-sand/85">Combinados pelo WhatsApp, conforme a disponibilidade.</p>
            )}
          </div>

          <div>
            <h3 className="eyebrow text-sand/50">Localização</h3>
            {contact.location ? (
              <>
                <p className="mt-3 text-sand/85">{contact.location}</p>
                <p className="mt-2 text-sm text-sand/50">Endereço enviado no agendamento.</p>
              </>
            ) : (
              <p className="mt-3 leading-relaxed text-sand/85">Endereço enviado no agendamento.</p>
            )}
          </div>

          <div>
            <h3 className="eyebrow text-sand/50">Instagram</h3>
            {ig ? (
              <a href={ig} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-3 text-paper">
                <InstagramIcon className="size-5" />
                <span className="link-line">{handle}</span>
              </a>
            ) : (
              <Missing className="mt-3 text-sand">Usuário do Instagram — a preencher</Missing>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
