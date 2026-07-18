import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 35%, #16213d 0%, #070a13 100%)",
          border: "2px solid #c9a961",
        }}
      >
        <div
          style={{
            color: "#c9a961",
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
          }}
        >
          YE
        </div>
      </div>
    ),
    { ...size }
  );
}
