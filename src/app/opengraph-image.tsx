import { ImageResponse } from "next/og";

export const alt = "Anushka Shinde — AI Engineer & Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 12% 14%, #E9DFF8 0%, transparent 48%), radial-gradient(circle at 88% 18%, #F3DDE6 0%, transparent 48%), radial-gradient(circle at 14% 88%, #E3F4DC 0%, transparent 45%), radial-gradient(circle at 86% 86%, #DEF0F7 0%, transparent 46%), #FAF7F5",
          color: "#292929",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#827986",
          }}
        >
          anushka.
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontFamily: "Georgia, serif",
              lineHeight: 1.05,
              color: "#292929",
            }}
          >
            Anushka Shinde.
          </div>
          <div
            style={{
              fontSize: 34,
              fontFamily: "Georgia, serif",
              color: "#625D67",
            }}
          >
            AI Engineer &amp; Full-Stack Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: 20,
            color: "#302839",
          }}
        >
          <span>Artificial Intelligence</span>
          <span>·</span>
          <span>Generative AI</span>
          <span>·</span>
          <span>Full-Stack Systems</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
