import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — Software Engineer & Technology Entrepreneur`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#070b14",
          color: "#eef1f6",
          fontFamily: "serif",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#eef1f6",
              color: "#070b14",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 24, fontFamily: "sans-serif", color: "#9aa4b5" }}>{profile.location.short}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -1 }}>{profile.name}</div>
          <div style={{ marginTop: 24, fontSize: 32, fontFamily: "sans-serif", color: "#9aa4b5" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontFamily: "sans-serif", color: "#5b82ff" }}>
          <div style={{ width: 40, height: 2, background: "#5b82ff" }} />
          Founder, {profile.company.name}
        </div>
      </div>
    ),
    size,
  );
}
