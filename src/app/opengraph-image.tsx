import { ImageResponse } from "next/og";

export const alt = "AeroOps Solutions: Aviation Expertise. Operational Excellence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded default share image (brief 12.1: 1200 × 630). */
export default function OpengraphImage() {
  const rings = [120, 200, 280, 360, 440, 520];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #050f1e 0%, #0b1f3a 100%)",
          color: "#fff",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {rings.map((r) => (
          <div
            key={r}
            style={{
              position: "absolute",
              right: 120 - r,
              bottom: 60 - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              border: "1px solid rgba(156,195,230,0.25)",
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -2 }}>AeroOps</div>
          <div style={{ fontSize: 16, letterSpacing: 10, color: "#a7b1bc", marginTop: 4 }}>SOLUTIONS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ fontSize: 22, letterSpacing: 3, color: "#9cc3e6", marginBottom: 20 }}>
            OPERATIONS · COMPLIANCE · TRAINING · SEAPLANE &amp; WATER AERODROME
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Aviation Expertise. Operational Excellence.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
