import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AntigravityPixelLogo, AppSquircle } from "../components/MacChrome";
import { DockAppKey, FONTS } from "../config/timeline";

interface RowItem {
  key: DockAppKey;
  name: string;
  tag: string;
  bestFor: string;
  accent: string;
  usePixel?: boolean;
}

const ROWS: RowItem[] = [
  {
    key: "app",
    name: "Antigravity App",
    tag: "DESKTOP",
    bestFor: "Orkestrasi banyak agent lintas proyek & jadwal",
    accent: "#3186FF",
  },
  {
    key: "ide",
    name: "Antigravity IDE",
    tag: "EDITOR",
    bestFor: "Ngoding visual, Tab, Ctrl+I & diff (+ ekstensi)",
    accent: "#00B95C",
  },
  {
    key: "terminal",
    name: "Antigravity CLI",
    tag: "TERMINAL",
    bestFor: "Cepat di shell, SSH & mode headless agy -p",
    accent: "#F59E0B",
    usePixel: true,
  },
  {
    key: "python",
    name: "Antigravity SDK",
    tag: "PYTHON",
    bestFor: "Tanam agent ke aplikasi, skrip & pipeline",
    accent: "#38BDF8",
  },
];

export const SceneMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 64,
          right: 64,
          textAlign: "center",
          transform: `translateY(${interpolate(headerIn, [0, 1], [-20, 0])}px)`,
          opacity: headerIn,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 42, height: 42, objectFit: "contain" }} />
          <span style={{ fontFamily: FONTS.ui, fontSize: 24, fontWeight: 700, color: "#93C5FD", letterSpacing: "0.06em" }}>
            RINGKASAN CEPAT
          </span>
        </div>
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 52,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
          }}
        >
          Pilih Sesuai Alur Kerja
        </div>
      </div>

      {/* 4-row frosted comparison matrix */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {ROWS.map((row, i) => {
          const s = spring({ frame: frame - (8 + i * 10), fps, config: { damping: 15, stiffness: 130 } });
          return (
            <div
              key={row.key}
              style={{
                background: "rgba(22, 27, 42, 0.78)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                border: `1.5px solid ${row.accent}66`,
                borderRadius: 28,
                padding: "28px 30px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                boxShadow: "0 20px 44px rgba(0,0,0,0.38)",
                transform: `translateX(${interpolate(s, [0, 1], [-48, 0])}px)`,
                opacity: s,
              }}
            >
              {row.usePixel ? (
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 20,
                    background: "linear-gradient(180deg, #252A36 0%, #14171E 100%)",
                    border: "1.5px solid rgba(255,255,255,0.16)",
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
                  <AppSquircle app={row.key} size={88} />
                </div>
              )}

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <span style={{ fontFamily: FONTS.ui, fontSize: 30, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
                    {row.name}
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 99,
                      background: `${row.accent}28`,
                      border: `1px solid ${row.accent}66`,
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: row.accent,
                    }}
                  >
                    {row.tag}
                  </span>
                </div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 23, fontWeight: 500, color: "rgba(245,247,250,0.82)", lineHeight: 1.35 }}>
                  {row.bestFor}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared .agents/ config footer pill */}
      <div
        style={{
          position: "absolute",
          top: 1078,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            padding: "14px 30px",
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.22)",
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 700,
            color: "#E2E8F0",
          }}
        >
          App, IDE &amp; CLI berbagi login + folder <span style={{ color: "#7CC4FF" }}>.agents/</span>
        </div>
      </div>
    </div>
  );
};
