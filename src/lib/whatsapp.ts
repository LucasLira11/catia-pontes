import { site } from "@/config/site";
import type { WhatsAppMessageKey } from "@/config/types";

/**
 * Gera o link do WhatsApp com a mensagem pré-configurada.
 * Com número configurado: abre a conversa direta.
 * Sem número: abre o WhatsApp com o texto pronto para a visitante escolher o contato
 * (fallback para não quebrar o site enquanto o número não é preenchido).
 */
export function whatsappLink(key: WhatsAppMessageKey = "geral"): string {
  const text = encodeURIComponent(site.whatsappMessages[key]);
  const number = site.contact.whatsapp.replace(/\D/g, "");
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://api.whatsapp.com/send?text=${text}`;
}

export function instagramLink(): string | null {
  const user = site.contact.instagram.replace(/^@/, "").trim();
  return user ? `https://www.instagram.com/${user}/` : null;
}

export function instagramHandle(): string | null {
  const user = site.contact.instagram.replace(/^@/, "").trim();
  return user ? `@${user}` : null;
}
