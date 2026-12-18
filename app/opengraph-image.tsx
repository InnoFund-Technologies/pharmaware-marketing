import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pharmaware: the pharmacy system that keeps up with the counter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource/poppins/files");

const [logo, semiBold, mediumItalic] = await Promise.all([
  readFile(join(process.cwd(), "public/logo.png"), "base64"),
  readFile(join(fontDir, "poppins-latin-600-normal.woff")),
  readFile(join(fontDir, "poppins-latin-500-italic.woff")),
]);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #ffffff 35%, #dcc8fb 100%)",
          color: "#1e1631",
          fontFamily: "Poppins",
          fontWeight: 600,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image doesn't work in ImageResponse */}
        <img src={`data:image/png;base64,${logo}`} alt="" width={371} height={80} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 80,
            lineHeight: 1.1,
            letterSpacing: "-0.015em",
          }}
        >
          <span>The pharmacy system</span>
          <span>that keeps up with</span>
          <div style={{ display: "flex" }}>
            <span
              style={{
                fontStyle: "italic",
                fontWeight: 500,
                backgroundImage: "linear-gradient(100deg, #a46cf0, #5a1dc4)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              the counter
            </span>
            <span>.</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: semiBold, weight: 600, style: "normal" },
        { name: "Poppins", data: mediumItalic, weight: 500, style: "italic" },
      ],
    },
  );
}
