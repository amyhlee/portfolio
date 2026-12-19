import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

interface OgImageProps {
  label: string;
  title: string;
  footer: string;
}

export function renderOgImage({ label, title, footer }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        color: "white",
        backgroundColor: "#141414",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          lineHeight: 1.05,
          letterSpacing: -2,
          maxWidth: 980,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", fontSize: 28, opacity: 0.8 }}>
        {footer}
      </div>
    </div>,
    ogSize,
  );
}
