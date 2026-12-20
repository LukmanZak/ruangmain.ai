import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTS } from "../config/timeline";

export const TalkingHeadSlot: React.FC<{
  slotLabel: string;
  timeRange: string;
  children?: React.ReactNode;
}> = ({ slotLabel, timeRange, children }) => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(circle at 50% 36%, #1E2942 0%, #101627 52%, #070A14 100%)",
      overflow: "hidden",
    }}
  >
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="thGridMac" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M 90 0 L 0 0 0 90" fill="none" stroke="rgba(245,247,250,0.05)" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="1080" height="1920" fill="url(#thGridMac)" />
      <line x1="90" y1="680" x2="990" y2="680" stroke="rgba(56,189,248,0.18)" strokeWidth="2" strokeDasharray="10 12" />
      <g opacity="0.20" transform="translate(540, 0)">
        <path
          d="M -320 1560 C -300 1160, -195 1030, -85 995 L 85 995 C 195 1030, 300 1160, 320 1560 Z"
          fill="#E2E8F0"
        />
        <rect x="-56" y="885" width="112" height="125" rx="34" fill="#E2E8F0" />
        <ellipse cx="0" cy="705" rx="142" ry="178" fill="#E2E8F0" />
        <ellipse cx="0" cy="705" rx="158" ry="194" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="12 10" />
      </g>
      {[
        "M 74 260 L 74 200 L 134 200",
        "M 946 200 L 1006 200 L 1006 260",
        "M 74 1660 L 74 1720 L 134 1720",
        "M 946 1720 L 1006 1720 L 1006 1660",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(49,134,255,0.44)" strokeWidth="4" strokeLinecap="round" />
      ))}
    </svg>

    <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 26px",
          borderRadius: 99,
          background: "rgba(255,255,255,0.08)",
          border: "1.5px solid rgba(255,255,255,0.20)",
          backdropFilter: "blur(18px)",
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#38BDF8" }} />
        <span
          style={{
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: "#F5F7FA",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {slotLabel} · {timeRange}
        </span>
      </div>
    </div>

    <div style={{ position: "absolute", top: 1185, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <span
        style={{
          fontFamily: FONTS.ui,
          fontSize: 20,
          fontWeight: 600,
          color: "rgba(245,247,250,0.46)",
          letterSpacing: "0.03em",
        }}
      >
        Placeholder area kamera · Video Talking Head menyusul
      </span>
    </div>

    {children}
  </AbsoluteFill>
);
