import { site } from "@/config/site";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Missing } from "./Missing";

/** Sobre a profissional — estrutura pronta para receber a biografia real. */
export function About() {
  const { about, brand, credentials } = site;
  const formations = credentials.map((c) => c.title);

  return (
    <section id="sobre" aria-labelledby="about-title" className="bg-sand py-20 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-x-6 lg:px-12">
        {/* Retrato */}
        <div className="lg:col-span-5 lg:col-start-1">
          <div className="lg:sticky lg:top-28">
            <Reveal variant="mask" className="relative aspect-[3/4] w-[88%] lg:w-full">
              <Photo asset={about.portrait} sizes="(min-width: 1024px) 38vw, 88vw" />
            </Reveal>
            <p className="mt-3 flex w-[88%] justify-between text-xs text-taupe lg:w-full">
              <span className="folio">Fig. 04</span>
              <span>{brand.professionalName}</span>
            </p>
          </div>
        </div>

        {/* Texto */}
        <div className="mt-14 lg:col-span-6 lg:col-start-7 lg:mt-8">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-taupe">
              <span className="folio text-sm normal-case tracking-normal text-cocoa">03</span>
              <span className="h-px w-10 bg-taupe/40" aria-hidden="true" />
              Sobre mim
            </p>
            <h2 id="about-title" className="display mt-6 text-[clamp(3rem,13vw,4.5rem)] lg:text-[6rem]">
              {brand.professionalName.split(" ").map((word, i) => (
                <span key={i} className={`block ${i > 0 ? "pl-[12%] italic" : ""}`}>
                  {word}
                </span>
              ))}
            </h2>
            <p className="eyebrow mt-5 text-cocoa">Especialista em design de sobrancelhas</p>
          </Reveal>

          <Reveal delay={100} className="mt-12 space-y-5">
            {about.intro.length > 0 ? (
              about.intro.map((p, i) => (
                <p key={i} className={i === 0 ? "display text-[1.6rem] leading-[1.22] text-ink" : "prose-body text-cocoa"}>
                  {p}
                </p>
              ))
            ) : (
              <Missing>Apresentação pessoal, em primeira pessoa — a preencher em site.about.intro</Missing>
            )}
          </Reveal>

          {/* Trajetória */}
          <Reveal delay={150} className="mt-14 border-t border-ink/15 pt-8">
            <h3 className="eyebrow text-taupe">Trajetória</h3>
            <div className="mt-5 space-y-5">
              {about.journey.length > 0 ? (
                about.journey.map((p, i) => (
                  <p key={i} className="prose-body text-cocoa">
                    {p}
                  </p>
                ))
              ) : (
                <Missing>Trajetória profissional — a preencher em site.about.journey</Missing>
              )}
            </div>
          </Reveal>

          {/* Formações (resumo) */}
          <Reveal delay={150} className="mt-12 border-t border-ink/15 pt-8">
            <h3 className="eyebrow text-taupe">Formação</h3>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2 text-[1.05rem] text-ink">
              {formations.map((f, i) => (
                <li key={f} className="flex items-center gap-3">
                  {f}
                  {i < formations.length - 1 && <span className="text-clay" aria-hidden="true">/</span>}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Filosofia */}
          {about.philosophy && (
            <Reveal delay={150} as="figure" className="mt-16 lg:mt-20">
              <span aria-hidden="true" className="display block text-[5rem] leading-[0.5] text-taupe/50">
                “
              </span>
              <blockquote className="display -mt-2 text-[2rem] leading-[1.12] text-ink lg:text-[2.6rem]">
                <em>{about.philosophy}</em>
              </blockquote>
              <figcaption className="eyebrow mt-6 text-taupe">Filosofia de atendimento</figcaption>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
