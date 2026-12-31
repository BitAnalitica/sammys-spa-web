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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2B1B24",
          borderRadius: 32,
          border: "3px solid #B89A5E",
          color: "#C9877A",
          fontSize: 40,
          fontStyle: "italic",
          fontFamily: "Georgia, serif",
        }}
      >
        S
      </div>
    ),
    size,
  );
}
