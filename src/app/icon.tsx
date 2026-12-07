import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

/**
 * Favicon : utilise /public/images/logo/favicon.png (sinon le logo officiel) s'il existe,
 * sinon un monogramme provisoire.
 */
export default function Icon() {
  for (const name of ["favicon.png", "logo.png", "logo.jpg", "logo.jpeg"]) {
    const file = path.join(process.cwd(), "public/images/logo", name);
    if (fs.existsSync(file)) {
      const mime = name.endsWith(".png") ? "image/png" : "image/jpeg";
      const data = `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;
      return new ImageResponse(
        (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "white" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          </div>
        ),
        size,
      );
    }
  }
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d1b2e",
          color: "#d9c39b",
          fontSize: 34,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        H
      </div>
    ),
    size,
  );
}
