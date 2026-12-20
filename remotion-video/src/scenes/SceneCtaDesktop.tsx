import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AntigravityPixelLogo, AppSquircle } from "../components/MacChrome";
import { FONTS } from "../config/timeline";

const OPTIONS = [
  { key: "app" as const, label: "APP", sub: "Desktop", accent: "#3186FF" },
  { key: "ide" as const, label: "IDE", sub: "Editor", accent: "#00B95C" },
  { key: "terminal" as const, label: "CLI", sub: "Terminal", accent: "#F59E0B", pixel: true },
  { key: "python" as const, label: "SDK", sub: "Python", accent: "#38BDF8" },
];

export const SceneCtaDesktop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barIn = spring({ frame, fps, config: { damping: 15, stiffness: 120 } });
  const btnIn = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 135 } });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Soft centered ambient aura */}
      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 380,
          height: 620,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(49,134,255,0.28) 0%, rgba(168,85,247,0.18) 40%, rgba(0,185,92,0.14) 68%, transparent 82%)",
          filter: "blur(48px)",
          pointerEvents: "none",
        }}
      />

      {/* macOS Spotlight-style Floating Command Card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 340,
          background: "rgba(22, 27, 42, 0.80)",
          backdropFilter: "blur(36px)",
          WebkitBackdropFilter: "blur(36px)",
          borderRadius: 38,
          border: "1.5px solid rgba(255,255,255,0.22)",
          padding: "56px 40px 52px",
          boxShadow: "0 40px 96px rgba(0,0,0,0.56), inset 0 1px 0 rgba(255,255,255,0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${interpolate(barIn, [0, 1], [48, 0])}px) scale(${interpolate(barIn, [0, 1], [0.92, 1])})`,
          opacity: barIn,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 24,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 14px 32px rgba(49,134,255,0.34)",
            marginBottom: 28,
          }}
        >
          <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 64, height: 64, objectFit: "contain" }} />
        </div>

        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 48,
            fontWeight: 800,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.14,
            letterSpacing: "-0.03em",
            marginBottom: 14,
          }}
        >
          Tim Kamu{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #60A5FA, #34D399, #FACC15, #F87171)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Yang Mana?
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(245,247,250,0.74)",
            marginBottom: 46,
            textAlign: "center",
          }}
        >
          Satu ekosistem Google Antigravity, empat cara kerja
        </div>

        {/* 4 matching app icons */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, width: "100%", marginBottom: 46 }}>
          {OPTIONS.map((opt, i) => {
            const s = spring({ frame: frame - (8 + i * 5), fps, config: { damping: 14, stiffness: 140 } });
            const bob = Math.sin((frame + i * 16) / 22) * 6;
            return (
              <div
                key={opt.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                  padding: "22px 10px",
                  borderRadius: 26,
                  background: "rgba(255,255,255,0.07)",
                  border: `1.5px solid ${opt.accent}55`,
                  transform: `translateY(${interpolate(s, [0, 1], [30, 0]) + bob}px)`,
                  opacity: s,
                }}
              >
                {opt.pixel ? (
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 22,
                      background: "linear-gradient(180deg, #252A36 0%, #14171E 100%)",
                      border: "1.5px solid rgba(255,255,255,0.16)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AntigravityPixelLogo block={7} />
                  </div>
                ) : (
                  <AppSquircle app={opt.key} size={96} />
                )}
                <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
                  {opt.label}
                </div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 17, fontWeight: 500, color: "rgba(245,247,250,0.68)" }}>
                  {opt.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean CTA Pill Button */}
        <div
          style={{
            padding: "20px 44px",
            borderRadius: 99,
            background: "linear-gradient(95deg, #3186FF 0%, #2563EB 100%)",
            boxShadow: "0 16px 38px rgba(49,134,255,0.42)",
            fontFamily: FONTS.ui,
            fontSize: 27,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
            transform: `scale(${interpolate(btnIn, [0, 1], [0.9, 1])})`,
            opacity: btnIn,
          }}
        >
          Tulis pilihanmu di komentar
        </div>
      </div>
    </div>
  );
};
