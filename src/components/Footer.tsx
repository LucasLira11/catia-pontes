import { site } from "@/config/site";
import { instagramLink, whatsappLink } from "@/lib/whatsapp";
import { navItems } from "@/config/nav";

export function Footer() {
  const ig = instagramLink();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink pb-28 text-sand/60 lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p
          aria-hidden="true"
          className="display select-none border-t border-sand/15 pt-10 text-[clamp(3rem,17vw,13rem)] leading-[0.85] text-paper/90"
        >
          {site.brand.brandName.split(" ")[0]}
          <em className="text-sand/40"> {site.brand.brandName.split(" ").slice(1).join(" ")}</em>
        </p>

        <div className="mt-10 flex flex-col gap-8 text-sm lg:flex-row lg:items-end lg:justify-between">
          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex min-h-11 items-center hover:text-paper">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-paper">
                  WhatsApp
                </a>
              </li>
              {ig && (
                <li>
                  <a href={ig} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-paper">
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </nav>
          <p>
            © {year} {site.brand.professionalName} · {site.brand.descriptor}
          </p>
        </div>
      </div>
    </footer>
  );
}
