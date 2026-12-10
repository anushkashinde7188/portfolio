import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          background:
            "linear-gradient(135deg, #E9DFF8 0%, #FAF7F5 52%, #F3DDE6 100%)",
          border: "1.5px solid #302839",
          color: "#302839",
          fontSize: 18,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
        }}
      >
        a
      </div>
    ),
    { ...size }
  );
}
