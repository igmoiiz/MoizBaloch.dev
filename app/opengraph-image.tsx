import { ImageResponse } from "next/og"

export const alt = "Abdul Moaiz, AI/ML engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse 70% 60% at 30% 30%, #1a1712 0%, #060606 70%)",
          color: "#efece4",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#d6c9a8", fontSize: 24, letterSpacing: 6 }}>
          <span style={{ fontFamily: "monospace" }}>AI/ML ENGINEER · MULTAN, PK</span>
          <span style={{ width: 64, height: 2, background: "rgba(214,201,168,0.5)" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 132, lineHeight: 1, letterSpacing: -3 }}>Abdul</span>
          <span style={{ fontSize: 132, lineHeight: 1.05, letterSpacing: -3, fontStyle: "italic", color: "#d6c9a8" }}>
            Moaiz
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 24,
            color: "#9a9a9a",
          }}
        >
          <span>LLMs · computer vision · healthcare AI</span>
          <span style={{ color: "#d6c9a8" }}>github.com/igmoiiz</span>
        </div>
      </div>
    ),
    size,
  )
}
