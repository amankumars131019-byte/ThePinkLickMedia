import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Hex values mirror the design tokens in app/globals.css (ImageResponse can't read CSS variables).
const C = { pink: "#FF2E88", ink: "#0B0B0F", muted: "#9CA3AF", border: "#262632" };

async function font(file: string) {
  return readFile(path.join(process.cwd(), "node_modules/@fontsource", file));
}

/** Branded 1200×630 Open Graph image. */
export async function renderOg({ eyebrow, title, emphasis }: { eyebrow: string; title: string; emphasis?: string }) {
  const [serif, serifItalic, sans] = await Promise.all([
    font("fraunces/files/fraunces-latin-600-normal.woff"),
    font("fraunces/files/fraunces-latin-600-italic.woff"),
    font("inter-tight/files/inter-tight-latin-500-normal.woff"),
  ]);

  const idx = emphasis ? title.lastIndexOf(emphasis) : -1;
  const before = idx >= 0 ? title.slice(0, idx) : title;
  const em = idx >= 0 && emphasis ? emphasis : "";
  const after = idx >= 0 && emphasis ? title.slice(idx + emphasis.length) : "";
  const size = title.length > 60 ? 64 : title.length > 36 ? 76 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: `radial-gradient(circle at 85% 110%, rgba(255,46,136,0.45) 0%, rgba(11,11,15,0) 55%), ${C.ink}`,
          color: "white",
          fontFamily: "Inter Tight",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, border: `1px solid ${C.border}`, borderRadius: 999, padding: "10px 22px", fontSize: 22, letterSpacing: 2, textTransform: "uppercase" }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: C.pink }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: 34 }}>
            The<span style={{ color: C.pink, fontStyle: "italic" }}>Pinklick</span>Media
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontFamily: "Fraunces", fontSize: size, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1040 }}>
          <span>{before}</span>
          {em && <span style={{ color: C.pink, fontStyle: "italic" }}>{em}</span>}
          {after && <span>{after}</span>}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: C.muted }}>Social content · Reels · Paid ads · Branding · AI content</div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: serif, weight: 600, style: "normal" },
        { name: "Fraunces", data: serifItalic, weight: 600, style: "italic" },
        { name: "Inter Tight", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
