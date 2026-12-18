import { site } from "@/config/site";
import { richText } from "@/lib/text";
import { whatsappLink } from "@/lib/whatsapp";
import { Photo } from "./Photo";
import { BrowMark } from "./BrowMark";
import { Cta } from "./Cta";
import { Reveal } from "./Reveal";

const indents = ["", "pl-[13%] lg:pl-[16%]", "pl-[3%] lg:pl-[6%]"];

export function Hero() {
  const { hero } = site;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-16 lg:min-h-[100svh] lg:pt-[4.5rem]"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-x-6 lg:px-12">
        {/* Kicker */}
        <div className="fade-in flex items-center gap-4 pt-7 text-taupe lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-12">
          <span className="folio text-sm text-cocoa">Nº 01</span>
          <span className="h-px w-10 bg-clay" aria-hidden="true" />
          <span className="eyebrow">{hero.kicker}</span>
        </div>

        {/* Headline — sobreposta à fotografia no desktop */}
        <h1
          id="hero-title"
          className="display relative z-10 mt-6 text-[clamp(3.15rem,15.5vw,5.5rem)] text-ink lg:col-span-12 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-center lg:text-[clamp(4.25rem,min(7.4vw,13.5svh),8.5rem)]"
        >
          <BrowMark
            draw
            variant="hairs"
            delay={900}
            className="mb-3 ml-[14%] w-[44%] max-w-[300px] text-cocoa lg:mb-5 lg:ml-[17%] lg:w-[24%]"
          />
          {hero.headline.map((line, i) => (
            <span key={i} className={`line-mask ${indents[i] ?? ""}`}>
              <span style={{ ["--line-delay" as string]: `${150 + i * 130}ms` }}>{richText(line)}</span>
            </span>
          ))}
        </h1>

        {/* Fotografia principal */}
        <div className="relative mt-8 lg:col-span-6 lg:col-start-7 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:h-full">
          {/* Legenda vertical — detalhe editorial */}
          <p
            className="eyebrow absolute left-0 top-0 hidden rotate-180 whitespace-nowrap text-taupe [writing-mode:vertical-rl] min-[400px]:block lg:hidden"
            aria-hidden="true"
          >
            Atendimento individual — com hora marcada
          </p>

          <div className="relative ml-[14%] aspect-[4/5] lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-12 lg:ml-0 lg:aspect-auto lg:h-full">
            <p className="eyebrow absolute -top-1 right-0 hidden -translate-y-full pb-3 text-taupe lg:block" aria-hidden="true">
              Atendimento individual — com hora marcada
            </p>
            <Reveal variant="mask" className="absolute inset-0">
              <Photo asset={hero.image} sizes="(min-width: 1024px) 50vw, 86vw" priority labelAt="top" />
            </Reveal>
          </div>

          {/* Recorte de detalhe sobreposto */}
          <div className="absolute -bottom-10 left-0 w-[40%] border-[6px] border-paper lg:-left-[8%] lg:bottom-[5%] lg:w-[24%] lg:border-[10px]">
            <div className="relative aspect-square">
              <Photo asset={hero.detailImage} sizes="(min-width: 1024px) 18vw, 40vw" tone="dark" labelAt="top" />
            </div>
          </div>
        </div>

        {/* Apresentação e chamadas */}
        <div className="fade-in relative mt-20 pb-14 lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:mt-0 lg:self-end lg:pb-14 lg:pt-10" style={{ ["--fade-delay" as string]: "700ms" }}>
          <p className="prose-body max-w-[34ch] text-cocoa lg:max-w-[38ch]">{hero.intro}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Cta href={whatsappLink("sobrancelhas")} icon="whatsapp" className="w-full sm:w-auto">
              Agendar horário
            </Cta>
            <Cta href="#sobrancelhas" variant="text" className="self-start sm:self-auto">
              Conhecer serviços
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
