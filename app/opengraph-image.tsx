
import { ImageResponse } from "next/og";


export const alt = "Deepesh Kumar Pandey — Backend and Systems Software Engineer";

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
          justifyContent: "center",
          padding: "80px",
          background: "#0E1116",
          color: "#F3F4F6",
          border: "2px solid #262C36",
        }}
      >
        <div
          style={{
            color: "#F97316",
            fontSize: 22,
            letterSpacing: 5,
            marginBottom: 35,
          }}
        >
          PORTFOLIO / 2026
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          Deepesh Kumar Pandey
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 30,
            color: "#F97316",
          }}
        >
          Backend & Systems Software Engineer
        </div>

        <div
          style={{
            marginTop: 35,
            fontSize: 22,
            color: "#9CA3AF",
          }}
        >
          Go · C++ · Concurrency · Backend Infrastructure
        </div>

        <div
          style={{
            marginTop: 65,
            fontSize: 20,
            color: "#6B7280",
          }}
        >
          github.com/deepesh-kumar-pandey
        </div>
      </div>
    ),
    size
  );
}
