import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const lines = ["#E4572E", "#E9A800", "#139A98", "#3A57E8", "#7B2CBF", "#0F9D58"];

/** Share image in the site's dark navy style. Used by the home page and by lessons, challenges and guides. */
export function ogImage({ eyebrow, title, subtitle, accent = "#51BAFF" }: { eyebrow: string; title: string; subtitle?: string; accent?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#F4F6FB", background: "radial-gradient(70% 60% at 50% 0%, #17306b 0%, #070818 70%)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>WebDev Path</div>
          <div style={{ display: "flex", fontSize: 24, padding: "8px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", color: "#C9D3E6" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 48 ? 60 : 72, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 30, marginTop: 22, color: "#AEB9CF" }}>{subtitle}</div>}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {lines.map((c) => <div key={c} style={{ flex: 1, height: 12, borderRadius: 6, background: c === lines[0] ? accent : c, opacity: c === lines[0] ? 1 : 0.85 }} />)}
        </div>
      </div>
    ),
    ogSize,
  );
}
