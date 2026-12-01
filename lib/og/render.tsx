import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { PageCardModel, ShareCardModel, SquareCardModel } from "./model";

const C = {
  night: "#0a0e13",
  ink: "#e9eef3",
  muted: "#8fa0ae",
  mint: "#34d399",
  mintDeep: "#123b2d",
  hairline: "rgba(151,166,180,0.14)",
};

type FontWeight = 300 | 400 | 500 | 600 | 700;

let fonts: Promise<{ name: string; data: Buffer; weight: FontWeight; style: "normal" }[]> | undefined;

/** Fonts are committed in assets/fonts so builds never depend on Google Fonts being reachable. */
function loadFonts() {
  const dir = join(process.cwd(), "assets", "fonts");
  const font = async (file: string, name: string, weight: FontWeight) => ({
    name,
    data: await readFile(join(dir, file)),
    weight,
    style: "normal" as const,
  });
  fonts ??= Promise.all([
    font("SpaceGrotesk-Light.ttf", "Space Grotesk", 300),
    font("SpaceGrotesk-Medium.ttf", "Space Grotesk", 500),
    font("SpaceGrotesk-SemiBold.ttf", "Space Grotesk", 600),
    font("SpaceGrotesk-Bold.ttf", "Space Grotesk", 700),
    font("JetBrainsMono-Regular.ttf", "JetBrains Mono", 400),
  ]);
  return fonts;
}

function Icon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22">
      <rect x="1" y="13" width="4" height="8" rx="1" fill={C.mint} />
      <rect x="9" y="7" width="4" height="14" rx="1" fill={C.mint} />
      <rect x="17" y="1" width="4" height="20" rx="1" fill={C.mint} />
    </svg>
  );
}

const display = "Space Grotesk";
const mono = "JetBrains Mono";
const cacheHeaders = { "Cache-Control": "public, max-age=31536000, immutable" };

export async function renderShareCard(model: ShareCardModel) {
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
          background: C.night,
          color: C.ink,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            bottom: -110,
            fontFamily: display,
            fontWeight: 300,
            fontSize: 440,
            lineHeight: 1,
            letterSpacing: "-0.07em",
            color: C.mintDeep,
          }}
        >
          {model.backgroundNumber}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Icon size={30} />
          <span style={{ fontFamily: display, fontWeight: 700, fontSize: 34, letterSpacing: "-0.03em" }}>signal</span>
          <span style={{ fontFamily: mono, fontSize: 20, color: C.mint, marginLeft: 8 }}>{model.label}</span>
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 820,
            fontFamily: display,
            fontWeight: 600,
            fontSize: model.titleSize,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
          }}
        >
          {model.title}
        </div>
        <div style={{ display: "flex", fontFamily: mono, fontSize: 20, letterSpacing: "0.02em", color: C.muted }}>
          {model.byline}
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts(), headers: cacheHeaders },
  );
}

export async function renderSquareCard(model: SquareCardModel, author: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 88,
          background: C.night,
          color: C.ink,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span
            style={{ fontFamily: display, fontWeight: 300, fontSize: 180, lineHeight: 0.8, letterSpacing: "-0.06em", color: C.mint }}
          >
            {model.number}
          </span>
          <span
            style={{
              fontFamily: mono,
              fontSize: 24,
              letterSpacing: "0.1em",
              color: C.mint,
              border: "2px solid rgba(52,211,153,0.5)",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            {model.chip}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontFamily: display,
            fontWeight: 500,
            fontSize: model.textSize,
            lineHeight: 1.12,
            letterSpacing: "-0.035em",
          }}
        >
          {model.quoted ? `“${model.text}”` : model.text}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 36,
            borderTop: `2px solid ${C.hairline}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Icon size={36} />
            <span style={{ fontFamily: display, fontWeight: 700, fontSize: 40, letterSpacing: "-0.03em" }}>signal</span>
          </div>
          <span style={{ fontFamily: mono, fontSize: 24, color: C.muted }}>{author}</span>
        </div>
      </div>
    ),
    { width: 1080, height: 1080, fonts: await loadFonts(), headers: cacheHeaders },
  );
}

export async function renderPageCard(model: PageCardModel, byline: string) {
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
          background: C.night,
          color: C.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Icon size={30} />
          <span style={{ fontFamily: display, fontWeight: 700, fontSize: 34, letterSpacing: "-0.03em" }}>signal</span>
          <span style={{ fontFamily: mono, fontSize: 20, color: C.muted, marginLeft: 8 }}>{byline}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontFamily: display,
              fontWeight: 600,
              fontSize: model.title.length > 24 ? 72 : 128,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              maxWidth: 1000,
            }}
          >
            {model.title}
          </div>
          <div style={{ display: "flex", fontSize: 28, lineHeight: 1.4, color: C.muted, maxWidth: 900, fontFamily: display }}>
            {model.subtitle}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts(), headers: cacheHeaders },
  );
}
