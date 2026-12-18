import { site } from "@/config/site";
import { richText } from "@/lib/text";
import { whatsappLink } from "@/lib/whatsapp";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Cta } from "./Cta";
import { Diptych } from "./Diptych";
import { BrowMark } from "./BrowMark";

const roman = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];

/** Seção principal — design de sobrancelhas, a especialidade. */
export function BrowsSection() {
  const { brows, gallery } = site;
  // Destaque: o primeiro antes e depois de design masculino (ou, na falta dele, o primeiro da galeria)
  const pairs = gallery.filter((g) => g.kind === "antes-depois");
  const featured = pairs.find((g) => /masculino/i.test(g.caption)) ?? pairs[0];

  return (
    <section
      id="sobrancelhas"
      aria-labelledby="brows-title"
      className="relative overflow-hidden bg-cocoa text-paper"
    >
      {/* Numeral gigante de fundo */}
      <span
        aria-hidden="true"
        className="folio pointer-events-none absolute -right-4 -top-10 select-none text-[13rem] leading-none text-paper/[0.05] lg:-top-24 lg:right-8 lg:text-[30rem]"
      >
        01
      </span>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-20 sm:px-8 lg:px-12 lg:pb-36 lg:pt-32">
        {/* Abertura */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-12">
            <p className="eyebrow flex items-center gap-4 text-sand/70">
              <span className="folio text-sm normal-case tracking-normal text-sand">01</span>
              <span className="h-px w-10 bg-sand/40" aria-hidden="true" />
              A especialidade
              <span className="hidden h-px w-6 bg-sand/40 min-[380px]:block" aria-hidden="true" />
              <span className="hidden text-sand min-[380px]:inline">{brows.audience}</span>
            </p>
          </Reveal>

          <h2
            id="brows-title"
            className="display mt-8 text-[clamp(2.6rem,12vw,4.75rem)] lg:col-span-10 lg:mt-12 lg:text-[clamp(5rem,8.2vw,8.5rem)]"
          >
            {brows.title.map((line, i) => (
              <Reveal as="span" key={i} delay={i * 120} className={`block ${["", "pl-[10%] lg:pl-[14%]", "pl-[4%] lg:pl-[30%]"][i] ?? ""}`}>
                {richText(line)}
              </Reveal>
            ))}
          </h2>
        </div>

        {/* Retrato + texto */}
        <div className="mt-14 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div className="-mx-5 sm:-mx-8 lg:col-span-6 lg:col-start-1 lg:mx-0">
            <Reveal variant="mask" className="group relative aspect-[4/5] lg:aspect-[5/6]">
              <Photo asset={brows.images.portrait} sizes="(min-width: 1024px) 45vw, 100vw" tone="dark" hoverZoom />
            </Reveal>
            <p className="mt-3 flex justify-between px-5 text-xs text-sand/60 sm:px-8 lg:px-0">
              <span className="folio">Fig. 02</span>
              <span>Cada detalhe, com calma</span>
            </p>
          </div>

          <div className="mt-12 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:flex lg:flex-col lg:justify-between">
            <Reveal>
              <p className="display text-[1.55rem] leading-[1.22] tracking-[-0.01em] text-paper sm:text-[2rem] lg:text-[2.35rem]">
                {brows.lead}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="prose-body mt-8 max-w-[44ch] text-sand/80">{brows.body}</p>
            </Reveal>
            {brows.techniques.length > 0 && (
              <Reveal delay={160}>
                <dl className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-sand/15 pt-5">
                  <dt className="eyebrow text-sand/60">Técnicas</dt>
                  <dd className="display text-xl italic text-paper">{brows.techniques.join(" · ")}</dd>
                </dl>
              </Reveal>
            )}

            {/* Recorte de detalhe */}
            <Reveal delay={200} className="mt-12">
              <figure className="ml-auto w-[86%] lg:w-[78%]">
                <div className="group relative aspect-[4/3] overflow-hidden">
                  <Photo asset={brows.images.detail} sizes="(min-width: 1024px) 30vw, 80vw" tone="dark" hoverZoom />
                </div>
                <figcaption className="mt-3 flex justify-between text-xs text-sand/60">
                  <span className="folio">Fig. 03</span>
                  <span>Marcação do desenho, antes do design</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* O que é considerado antes do desenho */}
        <div className="mt-24 lg:mt-36 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-4">
            <BrowMark variant="hairs" className="w-28 text-sand/70" />
            <h3 className="display mt-6 text-[2.25rem] leading-[1] lg:text-[2.75rem]">
              Antes do desenho, <em>o olhar.</em>
            </h3>
            <p className="prose-body mt-5 max-w-[34ch] text-sand/75">
              Considerar as características individuais de cada rosto é o que torna o resultado natural.
            </p>
          </Reveal>

          <ol className="mt-12 border-t border-sand/20 lg:col-span-7 lg:col-start-6 lg:mt-0 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:border-t-0">
            {brows.considerations.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 90}
                className="grid grid-cols-[2.75rem_1fr] gap-x-2 border-b border-sand/20 py-7 lg:block lg:border-b-0 lg:border-t lg:pb-10 lg:pt-6"
              >
                <span className="folio text-lg text-sand/60">{roman[i]}</span>
                <div className="lg:mt-5">
                  <h4 className="text-lg font-medium tracking-[-0.005em]">{item.title}</h4>
                  <p className="mt-2 text-[0.975rem] leading-relaxed text-sand/75">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Resultado em destaque + CTA */}
        <div className="mt-24 lg:mt-36 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6">
          {featured && featured.kind === "antes-depois" && (
            <Reveal className="lg:col-span-5 lg:col-start-2">
              <p className="eyebrow mb-4 text-sand/60">Resultados reais</p>
              <Diptych before={featured.before} after={featured.after} sizes="(min-width: 1024px) 38vw, 90vw" />
              <p className="mt-3 text-xs text-sand/60">{featured.caption} — trabalho real</p>
            </Reveal>
          )}

          <Reveal delay={150} className="mt-14 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:pb-4">
            <p className="display text-[2.5rem] leading-[1] lg:text-[3.5rem]">
              Vamos desenhar <em>as suas?</em>
            </p>
            <p className="prose-body mt-5 max-w-[38ch] text-sand/75">
              Agende pelo WhatsApp. Conversamos antes sobre o que você deseja e escolhemos o melhor horário.
            </p>
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <Cta href={whatsappLink("sobrancelhas")} variant="light" icon="whatsapp" className="w-full sm:w-auto">
                Agendar meu horário
              </Cta>
              <Cta href="#resultados" variant="text" className="self-start text-paper sm:self-auto">
                Ver resultados
              </Cta>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
