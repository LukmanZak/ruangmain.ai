import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { AntigravityPixelLogo, AppSquircle, MacWallpaper } from "./components/MacChrome";
import { FONTS } from "./config/timeline";

/**
 * High-contrast Instagram Reels Cover / Thumbnail (1080x1920, center-safe for 4:5 & 3:4 IG profile grid crop!).
 * Zero emoji, real Google Antigravity + Python logos, unmistakable instant-read hook.
 */
export const ThumbnailIG: React.FC = () => {
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B1228" }}>
      <MacWallpaper />

      {/* Extra central spotlight glow so it pops in IG grid next to other thumbnails */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 420,
          height: 980,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(49,134,255,0.44) 0%, rgba(168,85,247,0.28) 38%, rgba(0,185,92,0.16) 62%, transparent 78%)",
          filter: "blur(56px)",
        }}
      />

      {/* Center-safe 4:5 IG Grid Zone (y = 285..1635) */}
      <div
        style={{
          position: "absolute",
          top: 300,
          bottom: 300,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top brand badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 28px 12px 14px",
            borderRadius: 99,
            background: "rgba(255,255,255,0.14)",
            backdropFilter: "blur(24px)",
            border: "1.5px solid rgba(255,255,255,0.26)",
            marginBottom: 34,
            boxShadow: "0 12px 32px rgba(0,0,0,0.34)",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 32, height: 32, objectFit: "contain" }} />
          </div>
          <span style={{ fontFamily: FONTS.ui, fontSize: 26, fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.02em" }}>
            GOOGLE ANTIGRAVITY
          </span>
        </div>

        {/* Big Punchy 2-Line Headline */}
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 96,
            fontWeight: 900,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            textShadow: "0 12px 40px rgba(0,0,0,0.56)",
          }}
        >
          JANGAN
        </div>
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 92,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            background: "linear-gradient(90deg, #60A5FA 0%, #34D399 36%, #FACC15 70%, #F87171 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 24,
          }}
        >
          SALAH PILIH!
        </div>

        {/* Crisp sub-headline */}
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 34,
            fontWeight: 700,
            color: "#E2E8F0",
            textAlign: "center",
            marginBottom: 48,
            letterSpacing: "-0.015em",
          }}
        >
          Bedanya App, IDE, CLI, dan SDK
        </div>

        {/* Clean 2x2 macOS Launcher Preview Card */}
        <div
          style={{
            width: "100%",
            background: "rgba(18, 23, 38, 0.80)",
            backdropFilter: "blur(32px)",
            border: "2px solid rgba(255,255,255,0.22)",
            borderRadius: 42,
            padding: "40px 34px",
            boxShadow: "0 36px 88px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.22)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
        >
          {[
            { app: "app" as const, label: "APP", sub: "Desktop Command", accent: "#3186FF" },
            { app: "ide" as const, label: "IDE", sub: "Editor Visual", accent: "#00B95C" },
            { app: "terminal" as const, label: "CLI", sub: "Terminal · agy", accent: "#F59E0B", pixel: true },
            { app: "python" as const, label: "SDK", sub: "Python Library", accent: "#38BDF8" },
          ].map((it) => (
            <div
              key={it.label}
              style={{
                background: "rgba(255,255,255,0.07)",
                border: `2px solid ${it.accent}77`,
                borderRadius: 28,
                padding: "26px 20px",
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              {it.pixel ? (
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 22,
                    background: "linear-gradient(180deg, #252A36 0%, #14171E 100%)",
                    border: "1.5px solid rgba(255,255,255,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <AntigravityPixelLogo block={6.5} />
                </div>
              ) : (
                <div style={{ flexShrink: 0 }}>
                  <AppSquircle app={it.app} size={88} />
                </div>
              )}
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 36, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.05 }}>
                  {it.label}
                </div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 600, color: "rgba(245,247,250,0.78)", marginTop: 6 }}>
                  {it.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
