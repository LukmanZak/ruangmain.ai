import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AppSquircle, AntigravityPixelLogo } from "../components/MacChrome";
import { DockAppKey, FONTS } from "../config/timeline";

interface SurfaceCard {
  key: DockAppKey;
  badge: string;
  title: string;
  sub: string;
  accent: string;
  usePixel?: boolean;
}

const CARDS: SurfaceCard[] = [
  {
    key: "app",
    badge: "01",
    title: "Antigravity App",
    sub: "Pusat komando desktop\nlintas proyek & subagent",
    accent: "#3186FF",
  },
  {
    key: "ide",
    badge: "02",
    title: "Antigravity IDE",
    sub: "Editor visual, Tab, Ctrl+I\n& ekstensi editor populer",
    accent: "#00B95C",
  },
  {
    key: "terminal",
    badge: "03",
    title: "Antigravity CLI",
    sub: "Perintah agy di terminal\n& server headless",
    accent: "#F59E0B",
    usePixel: true,
  },
  {
    key: "python",
    badge: "04",
    title: "Antigravity SDK",
    sub: "Library Python untuk\notomasi & pipeline",
    accent: "#38BDF8",
  },
];

export const SceneHookDesktop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {/* Clean top title lockup with real Google Antigravity logo */}
      <div
        style={{
          position: "absolute",
          top: 138,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${interpolate(headerIn, [0, 1], [-22, 0])}px)`,
          opacity: headerIn,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 24px 10px 14px",
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.22)",
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 26, height: 26, objectFit: "contain" }} />
          </div>
          <span
            style={{
              fontFamily: FONTS.ui,
              fontSize: 22,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.02em",
            }}
          >
            Google Antigravity
          </span>
        </div>

        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 58,
            fontWeight: 800,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            textShadow: "0 6px 28px rgba(0,0,0,0.45)",
          }}
        >
          4 Bentuk,{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #60A5FA, #34D399, #FACC15, #F87171)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Beda Fungsi
          </span>
        </div>
        <div
          style={{
            marginTop: 14,
            fontFamily: FONTS.ui,
            fontSize: 25,
            fontWeight: 500,
            color: "rgba(245,247,250,0.78)",
            textAlign: "center",
          }}
        >
          Pilih sesuai cara kamu ngoding di macOS
        </div>
      </div>

      {/* macOS Desktop 2x2 Launcher Grid */}
      <div
        style={{
          position: "absolute",
          top: 458,
          left: 66,
          right: 66,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
        }}
      >
        {CARDS.map((card, i) => {
          const s = spring({ frame: frame - (8 + i * 8), fps, config: { damping: 14, stiffness: 135 } });
          const bob = Math.sin((frame + i * 24) / 28) * 5;
          return (
            <div
              key={card.key}
              style={{
                background: "rgba(24, 29, 44, 0.72)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                border: "1.5px solid rgba(255,255,255,0.18)",
                borderRadius: 32,
                padding: "36px 28px 34px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 26px 56px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.18)",
                transform: `translateY(${interpolate(s, [0, 1], [48, 0]) + bob}px) scale(${interpolate(s, [0, 1], [0.88, 1])})`,
                opacity: s,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 22,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: card.accent,
                  background: "rgba(255,255,255,0.08)",
                  padding: "4px 12px",
                  borderRadius: 99,
                  border: `1px solid ${card.accent}55`,
                }}
              >
                {card.badge}
              </div>

              <div style={{ marginTop: 22, marginBottom: 24, height: 112, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {card.usePixel ? (
                  <div
                    style={{
                      width: 112,
                      height: 112,
                      borderRadius: 26,
                      background: "linear-gradient(180deg, #252A36 0%, #14171E 100%)",
                      border: "2px solid rgba(255,255,255,0.18)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
                    }}
                  >
                    <AntigravityPixelLogo block={8} />
                  </div>
                ) : (
                  <AppSquircle app={card.key} size={112} />
                )}
              </div>

              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 31,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                  marginBottom: 10,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 21,
                  fontWeight: 500,
                  lineHeight: 1.38,
                  color: "rgba(245,247,250,0.74)",
                  whiteSpace: "pre-line",
                }}
              >
                {card.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle connection pill underneath grid */}
      <div
        style={{
          position: "absolute",
          top: 1255,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [40, 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 28px",
            borderRadius: 99,
            background: "rgba(255,255,255,0.10)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.20)",
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 600,
            color: "#E2E8F0",
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#00B95C" }} />
          <span>Satu ekosistem agent · Empat antarmuka berbeda</span>
        </div>
      </div>
    </div>
  );
};
