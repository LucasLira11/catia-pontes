import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.brand.professionalName} — Design de sobrancelhas`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Busca a fonte Bodoni Moda (TTF) para a imagem de compartilhamento. Em caso de falha, usa a fonte padrão. */
async function loadDisplayFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital@1&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const name = site.brand.professionalName;
  const tagline = "Cada olhar tem o seu próprio desenho.";
  const font = await loadDisplayFont(name + tagline + "DESIGN DE SOBRANCELHAS");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#49382f",
          color: "#f7f4ef",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: "#e8ded2" }}>
          Design de sobrancelhas
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, lineHeight: 1, fontFamily: font ? "Bodoni" : undefined, fontStyle: "italic" }}>
            {name}
          </div>
          <div style={{ marginTop: 28, fontSize: 40, color: "#e8ded2", fontFamily: font ? "Bodoni" : undefined, fontStyle: "italic" }}>
            {tagline}
          </div>
        </div>
        <svg width="220" height="66" viewBox="0 0 160 48">
          <path
            fill="#e8ded2"
            d="M8 30 C 30 18, 70 8, 108 7 C 124 6.5, 139 11, 153 22.5 C 138 15, 124 13.6, 108 14.2 C 74 15.2, 36 25, 12 39 C 7.5 37.5, 5.8 33.2, 8 30 Z"
          />
        </svg>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Bodoni", data: font, style: "italic", weight: 400 }] : undefined,
    },
  );
}
