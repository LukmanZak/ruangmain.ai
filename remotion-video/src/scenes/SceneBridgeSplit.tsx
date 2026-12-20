import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AntigravityPixelLogo, AppSquircle } from "../components/MacChrome";
import { FONTS, SCENES } from "../config/timeline";

export const SceneBridgeSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const splitProg = spring({ frame: frame - 18, fps, config: { damping: 14, stiffness: 115 } });
  const bottomIn = spring({ frame: frame - 32, fps, config: { damping: 14, stiffness: 120 } });
  const exitStart = SCENES.s4_bridge.durationFrames - 26;
  const exitZoom = interpolate(frame, [exitStart, SCENES.s4_bridge.durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Top half: Visual group (App & IDE) gently receding */}
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 60,
          right: 60,
          transform: `translateY(${interpolate(splitProg, [0, 1], [120, 0]) - exitZoom * 80}px) scale(${interpolate(splitProg, [0, 1], [1, 0.90])})`,
          opacity: interpolate(topIn, [0, 1], [0, 1]) * interpolate(splitProg, [0, 1], [1, 0.56]) * (1 - exitZoom * 0.7),
        }}
      >
        <div
          style={{
            textAlign: "center",
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: "#93C5FD",
            letterSpacing: "0.08em",
            marginBottom: 18,
          }}
        >
          KERJA VISUAL · LANGSUNG DI LAYAR
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div
            style={{
              background: "rgba(239, 242, 248, 0.90)",
              borderRadius: 28,
              padding: "28px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
            }}
          >
            <AppSquircle app="app" size={76} />
            <div>
              <div style={{ fontFamily: FONTS.ui, fontSize: 26, fontWeight: 800, color: "#1D1D1F" }}>App</div>
              <div style={{ fontFamily: FONTS.ui, fontSize: 18, fontWeight: 600, color: "#6E6E73" }}>Desktop</div>
            </div>
          </div>
          <div
            style={{
              background: "rgba(24, 29, 44, 0.88)",
              border: "1.5px solid rgba(52,211,153,0.45)",
              borderRadius: 28,
              padding: "28px 24px",
              display: "flex",
              alignItems: "center",
              gap: 18,
              boxShadow: "0 20px 44px rgba(0,0,0,0.40)",
            }}
          >
            <AppSquircle app="ide" size={76} />
            <div>
              <div style={{ fontFamily: FONTS.ui, fontSize: 26, fontWeight: 800, color: "#FFFFFF" }}>IDE</div>
              <div style={{ fontFamily: FONTS.ui, fontSize: 18, fontWeight: 600, color: "#9CA3AF" }}>Editor Visual</div>
            </div>
          </div>
        </div>
      </div>

      {/* Center Animated Morph Connector Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 472,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: splitProg * (1 - exitZoom * 0.8),
        }}
      >
        <div
          style={{
            width: 4,
            height: interpolate(splitProg, [0, 1], [10, 74]),
            background: "linear-gradient(180deg, #3186FF, #F59E0B)",
            borderRadius: 99,
          }}
        />
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(20px)",
            border: "1.5px solid rgba(250,204,21,0.52)",
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 700,
            color: "#FEF3C7",
            letterSpacing: "0.06em",
            boxShadow: "0 0 32px rgba(245,158,11,0.28)",
          }}
        >
          BUTUH LEBIH RINGAN ATAU OTOMATIS?
        </div>
        <div
          style={{
            width: 4,
            height: interpolate(splitProg, [0, 1], [10, 74]),
            background: "linear-gradient(180deg, #F59E0B, #38BDF8)",
            borderRadius: 99,
          }}
        />
      </div>

      {/* Bottom half: Terminal & Code group rising into focus */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 60,
          right: 60,
          transform: `translateY(${interpolate(bottomIn, [0, 1], [68, 0]) - exitZoom * 110}px) scale(${1 + exitZoom * 0.08})`,
          opacity: bottomIn,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* CLI Card (will visually expand into the Terminal window next!) */}
          <div
            style={{
              background: "#20242C",
              border: "2px solid rgba(245,158,11,0.68)",
              borderRadius: 30,
              padding: "36px 34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 28px 64px rgba(0,0,0,0.50), 0 0 40px rgba(245,158,11,0.20)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 24,
                  background: "#14171D",
                  border: "1.5px solid rgba(255,255,255,0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AntigravityPixelLogo block={7} />
              </div>
              <div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 34, fontWeight: 800, color: "#FFFFFF" }}>
                  Antigravity CLI
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: "#FACC15", marginTop: 6 }}>
                  $ agy · Ringan di terminal &amp; SSH
                </div>
              </div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 32, color: "#FACC15", fontWeight: 800 }}>→</div>
          </div>

          {/* SDK Card */}
          <div
            style={{
              background: "#111827",
              border: "2px solid rgba(56,189,248,0.56)",
              borderRadius: 30,
              padding: "36px 34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 28px 64px rgba(0,0,0,0.48)",
              opacity: 1 - exitZoom * 0.55,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <AppSquircle app="python" size={96} />
              <div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 34, fontWeight: 800, color: "#FFFFFF" }}>
                  Antigravity SDK
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: "#7DD3FC", marginTop: 6 }}>
                  Python · Otomasi &amp; multi-agent
                </div>
              </div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 32, color: "#38BDF8", fontWeight: 800 }}>→</div>
          </div>
        </div>
      </div>
    </div>
  );
};
