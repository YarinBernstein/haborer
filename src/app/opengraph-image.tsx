import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const runtime = "nodejs";
export const alt = "הבורר — תן לבינה המלאכותית להכריע";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The satori version bundled inside next/og does not correctly reorder RTL
// glyphs (Hebrew renders back-to-front even with direction: "rtl" set).
// Pre-reversing the string cancels out that bug and renders correctly.
const rtl = (s: string) => s.split("").reverse().join("");

export default function OpengraphImage() {
  const rubik400 = readFileSync(join(process.cwd(), "src/app/opengraph-image/Rubik-400.woff"));
  const rubik900 = readFileSync(join(process.cwd(), "src/app/opengraph-image/Rubik-900.woff"));
  const iconSvg = readFileSync(join(process.cwd(), "public/icon.svg"), "utf-8");
  const iconDataUri = `data:image/svg+xml;base64,${Buffer.from(iconSvg).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #e11d2e 0%, #7c3aed 50%, #1d4fe1 100%)",
          fontFamily: "Rubik",
          direction: "rtl",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconDataUri}
          width={180}
          height={180}
          style={{ borderRadius: "9999px", boxShadow: "0 12px 40px rgba(0,0,0,0.35)" }}
        />
        <div style={{ display: "flex", fontSize: 104, fontWeight: 900, color: "#ffffff", marginTop: 36 }}>
          {rtl("הבורר")}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            fontWeight: 400,
            color: "#ffffff",
            opacity: 0.92,
            marginTop: 12,
          }}
        >
          {rtl("אל תהיה חכם, תהיה צודק")}
        </div>
      </div>
    ),
    {
      width: size.width,
      height: size.height,
      fonts: [
        { name: "Rubik", data: rubik900, weight: 900, style: "normal" },
        { name: "Rubik", data: rubik400, weight: 400, style: "normal" },
      ],
    }
  );
}
