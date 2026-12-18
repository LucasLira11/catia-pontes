import { site } from "@/config/site";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

/** Formações realizadas pela profissional, apresentadas como um índice editorial. */
export function Credentials() {
  const { credentials, nextStep, teaching } = site;
  const show = (v: string | null, label: string) => v ?? (site.showPlaceholders ? `${label} a informar` : null);
  const hasCertificates = credentials.some((c) => c.certificate.src);

  return (
    <section id="formacao" aria-labelledby="credentials-title" className="bg-paper py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-taupe">Formação e qualificações</p>
            <h2 id="credentials-title" className="display mt-6 text-[clamp(2.5rem,11vw,3.5rem)] lg:text-[4.25rem]">
              Estudo <em>contínuo.</em>
            </h2>
            <p className="prose-body mt-6 max-w-[34ch] text-taupe">
              Técnica se aprende — e se atualiza. Estas são as formações que fundamentam o meu trabalho.
            </p>
          </Reveal>

          <ol className="mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {credentials.map((c, i) => {
              const institution = show(c.institution, "Instituição");
              const year = show(c.year, "Ano");
              return (
                <Reveal
                  as="li"
                  key={c.title}
                  delay={i * 80}
                  className={`grid grid-cols-[3rem_1fr] gap-x-3 border-t py-7 last:border-b sm:grid-cols-[4rem_1fr_auto] ${
                    c.highlight ? "border-ink" : "border-ink/15"
                  }`}
                >
                  <span className={`folio text-2xl leading-none ${c.highlight ? "text-cocoa" : "text-clay"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="eyebrow !text-[0.625rem] text-taupe">{c.area}</p>
                    <h3 className={`mt-2 leading-tight ${c.highlight ? "display text-[1.9rem] lg:text-[2.25rem]" : "text-[1.2rem] font-medium"}`}>
                      {c.title}
                    </h3>
                    {institution && (
                      <p className="mt-2 text-sm text-taupe">
                        <span className="sr-only">Instituição: </span>
                        {institution}
                      </p>
                    )}
                  </div>
                  {year && (
                    <p className="col-start-2 mt-2 text-sm text-taupe sm:col-start-3 sm:mt-0 sm:text-right">
                      <span className="sr-only">Ano de conclusão: </span>
                      <span className="folio text-base text-cocoa">{year}</span>
                    </p>
                  )}
                </Reveal>
              );
            })}

            {nextStep && (
              <Reveal as="li" className="grid grid-cols-[3rem_1fr] gap-x-3 py-7 sm:grid-cols-[4rem_1fr]">
                <span className="folio text-2xl leading-none text-clay" aria-hidden="true">→</span>
                <p className="text-cocoa">
                  <span className="folio mr-2 text-lg text-ink">{nextStep.year}</span>
                  {nextStep.text}
                </p>
              </Reveal>
            )}
          </ol>
        </div>

        {/* Certificados — aparecem quando as imagens forem adicionadas */}
        {(hasCertificates || site.showPlaceholders) && (
          <div className="mt-16 lg:mt-24">
            <p className="eyebrow text-taupe">Certificados</p>
            <ul className="no-scrollbar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
              {credentials
                .filter((c) => c.certificate.src || site.showPlaceholders)
                .map((c) => (
                  <li key={c.title} className="w-[62vw] max-w-[280px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                    <div className="relative aspect-[7/5] border border-ink/10">
                      <Photo asset={c.certificate} sizes="(min-width: 1024px) 22vw, 62vw" />
                    </div>
                    <p className="mt-2 text-xs text-taupe">{c.title}</p>
                  </li>
                ))}
            </ul>
          </div>
        )}

        {/* Capacitações ministradas — só aparece quando confirmado em site.teaching */}
        {teaching.enabled && (
          <Reveal className="mt-16 border-t border-ink pt-8 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <h3 className="display text-[2rem] lg:col-span-4">{teaching.title}</h3>
            <p className="prose-body mt-4 text-cocoa lg:col-span-7 lg:col-start-6 lg:mt-0">{teaching.text}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
