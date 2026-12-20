import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MacWindow } from "../components/MacChrome";
import { FONTS, SCENES } from "../config/timeline";

const EXTENSIONS = [
  { name: "VS Code", file: "logos/vscode.svg", bg: "#FFFFFF" },
  { name: "JetBrains", file: "logos/jetbrains.svg", bg: "#0B0D12" },
  { name: "Android Studio", file: "logos/androidstudio.svg", bg: "#1E293B" },
  { name: "Xcode", file: "logos/xcode.svg", bg: "#EFF6FF" },
  { name: "Visual Studio", file: "logos/visualstudio.svg", bg: "#FFFFFF" },
];

export const SceneIdeWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const sw = SCENES.s3_ide.phaseBSwitch ?? 286;
  const isExtPhase = frame >= sw;
  const extIn = spring({ frame: frame - sw, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Top badge */}
      <div
        style={{
          position: "absolute",
          top: 88,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "9px 24px",
            borderRadius: 99,
            background: "rgba(0,185,92,0.22)",
            border: "1.5px solid rgba(52,211,153,0.48)",
            backdropFilter: "blur(16px)",
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: "#D1FAE5",
            letterSpacing: "0.04em",
          }}
        >
          <span>02 · ANTIGRAVITY IDE</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ color: "#FFFFFF" }}>{isExtPhase ? "IDE EXTENSIONS RESMI" : "EDITOR + TAB + DIFF"}</span>
        </div>
      </div>

      {/* Main dark VS Code-based Antigravity IDE macOS window */}
      <MacWindow
        title="src/auth.ts — Antigravity IDE"
        theme="dark"
        style={{
          position: "absolute",
          left: 52,
          top: 168,
          width: 976,
          height: 1180,
          transform: `translateY(${interpolate(winIn, [0, 1], [60, 0])}px) scale(${isExtPhase ? interpolate(extIn, [0, 1], [1, 0.94]) : interpolate(winIn, [0, 1], [0.94, 1])})`,
          opacity: isExtPhase ? interpolate(extIn, [0, 1], [1, 0.42]) : winIn,
        }}
        titleRight={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 22, height: 22, objectFit: "contain" }} />
            <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: "#60A5FA" }}>IDE</span>
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#14171D" }}>
          {/* Tab bar */}
          <div
            style={{
              height: 48,
              background: "#1B1F27",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "stretch",
              fontFamily: FONTS.mono,
              fontSize: 17,
            }}
          >
            <div
              style={{
                padding: "0 22px",
                background: "#14171D",
                borderTop: "2.5px solid #3186FF",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#38BDF8" }}>TS</span> auth.ts
            </div>
            <div style={{ padding: "0 22px", color: "#6B7280", display: "flex", alignItems: "center" }}>server.ts</div>
            <div style={{ padding: "0 22px", color: "#6B7280", display: "flex", alignItems: "center" }}>README.md</div>
          </div>

          {/* Code Editor Canvas with Supercomplete + Inline Diff */}
          <div style={{ flex: 1, padding: "24px 26px", fontFamily: FONTS.mono, fontSize: 22, lineHeight: 1.62, position: "relative" }}>
            {[
              { n: 12, code: 'export async function verifySession(tok: string) {', type: "norm" },
              { n: 13, code: '  const raw = await cache.get(`sess:${tok}`);', type: "norm" },
              { n: 14, code: '  if (!raw) return null;', type: "del" },
              { n: 14, code: '  if (!raw) throw new UnauthorizedError("expired");', type: "add" },
              { n: 15, code: '  const session = JSON.parse(raw);', type: "norm" },
              { n: 16, code: '  if (session.revoked) return null;', type: "add" },
              { n: 17, code: '  return session;', type: "norm" },
              { n: 18, code: '}', type: "norm" },
            ].map((ln, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  background:
                    ln.type === "del"
                      ? "rgba(252, 65, 61, 0.22)"
                      : ln.type === "add"
                      ? "rgba(0, 185, 92, 0.20)"
                      : "transparent",
                  borderLeft:
                    ln.type === "del"
                      ? "4px solid #FC413D"
                      : ln.type === "add"
                      ? "4px solid #00B95C"
                      : "4px solid transparent",
                  padding: "2px 14px",
                  borderRadius: 4,
                  marginLeft: -8,
                  marginRight: -8,
                }}
              >
                <span style={{ width: 42, color: "#525866", userSelect: "none", flexShrink: 0 }}>{ln.n}</span>
                <span style={{ width: 22, color: ln.type === "del" ? "#FC413D" : ln.type === "add" ? "#4ADE80" : "transparent", flexShrink: 0 }}>
                  {ln.type === "del" ? "-" : ln.type === "add" ? "+" : " "}
                </span>
                <span style={{ color: ln.type === "del" ? "#FCA5A5" : ln.type === "add" ? "#DCFCE7" : "#D4D8E1" }}>
                  {ln.code}
                </span>
              </div>
            ))}

            {/* Floating Tab Supercomplete badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginTop: 18,
                padding: "8px 18px",
                borderRadius: 12,
                background: "rgba(49,134,255,0.18)",
                border: "1px solid rgba(96,165,250,0.45)",
                fontFamily: FONTS.ui,
                fontSize: 18,
                fontWeight: 700,
                color: "#93C5FD",
              }}
            >
              <span style={{ padding: "2px 8px", borderRadius: 6, background: "#3186FF", color: "#FFF", fontFamily: FONTS.mono, fontSize: 16 }}>
                Tab
              </span>
              <span>Supercomplete · Accept diff</span>
            </div>

            {/* Inline Command Ctrl+I floating bar */}
            <div
              style={{
                marginTop: 22,
                background: "#202530",
                borderRadius: 18,
                padding: "16px 20px",
                border: "1.5px solid rgba(255,255,255,0.16)",
                boxShadow: "0 18px 40px rgba(0,0,0,0.48)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 600, color: "#E5E7EB" }}>
                Refactor check expiry &amp; add unit test...
              </div>
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.10)",
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                Ctrl + I
              </div>
            </div>

            {/* Explorer & Status mini-split to fill IDE workspace authentically */}
            <div
              style={{
                marginTop: 26,
                display: "grid",
                gridTemplateColumns: "0.9fr 1.1fr",
                gap: 18,
              }}
            >
              <div
                style={{
                  background: "#191D26",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "16px 18px",
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  lineHeight: 1.75,
                }}
              >
                <div style={{ fontFamily: FONTS.ui, fontSize: 13, fontWeight: 700, color: "#6B7280", letterSpacing: "0.08em", marginBottom: 6 }}>
                  EXPLORER · .AGENTS
                </div>
                <div style={{ color: "#93C5FD", fontWeight: 700 }}>▸ src/auth.ts  (M)</div>
                <div style={{ color: "#9CA3AF" }}>  src/server.ts</div>
                <div style={{ color: "#9CA3AF" }}>  src/auth.test.ts</div>
                <div style={{ color: "#4ADE80" }}>  .agents/rules.md</div>
              </div>

              <div
                style={{
                  background: "#11141A",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "16px 18px",
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  lineHeight: 1.75,
                }}
              >
                <div style={{ display: "flex", gap: 16, fontFamily: FONTS.ui, fontSize: 13, fontWeight: 700, color: "#6B7280", letterSpacing: "0.06em", marginBottom: 6 }}>
                  <span>PROBLEMS 0</span>
                  <span style={{ color: "#E5E7EB", borderBottom: "2px solid #3186FF", paddingBottom: 2 }}>TERMINAL</span>
                </div>
                <div style={{ color: "#9CA3AF" }}>$ npm test -- auth.test.ts</div>
                <div style={{ color: "#4ADE80", fontWeight: 700 }}>PASS  14/14 tests passed</div>
                <div style={{ color: "#60A5FA" }}>Diff ready: +2 / -1 hunk</div>
              </div>
            </div>
          </div>

          {/* Faithful Antigravity IDE Agent Side Panel composer (bottom strip, inspired by ide-agent.jpg) */}
          <div
            style={{
              background: "#F4F6FA",
              padding: "28px 28px 34px",
              borderTop: "1px solid rgba(255,255,255,0.16)",
              position: "relative",
            }}
          >
            <div style={{ fontFamily: FONTS.ui, fontSize: 18, fontWeight: 600, color: "#6B7280", marginBottom: 14 }}>
              Agent Panel · Start new conversation in Demo App
            </div>
            {/* Rainbow bordered composer EXACTLY like official ide-agent.jpg */}
            <div
              style={{
                padding: 3.5,
                borderRadius: 24,
                background: "linear-gradient(95deg, #3186FF 0%, #FC413D 34%, #FFE432 68%, #00B95C 100%)",
                boxShadow: "0 14px 36px rgba(49,134,255,0.20)",
              }}
            >
              <div style={{ background: "#FFFFFF", borderRadius: 21, padding: "20px 22px" }}>
                <div style={{ fontFamily: FONTS.ui, fontSize: 24, color: "#8E8E93", fontWeight: 500, marginBottom: 24 }}>
                  Ask anything, @ for context
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: FONTS.ui, fontSize: 19, fontWeight: 600, color: "#1D1D1F" }}>
                    <span style={{ fontSize: 26, fontWeight: 400 }}>+</span>
                    <span>▾ Planning</span>
                    <span>▾ Gemini model</span>
                  </div>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: "#0B84FF",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 26,
                      fontWeight: 700,
                    }}
                  >
                    →
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MacWindow>

      {/* Phase B: Floating macOS Sheet — Official IDE Extensions with REAL SVGs */}
      {isExtPhase && (
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            top: 380,
            background: "rgba(22, 26, 38, 0.90)",
            backdropFilter: "blur(32px)",
            WebkitBackdropFilter: "blur(32px)",
            border: "1.5px solid rgba(255,255,255,0.22)",
            borderRadius: 34,
            padding: "44px 36px",
            boxShadow: "0 36px 88px rgba(0,0,0,0.62)",
            transform: `translateY(${interpolate(extIn, [0, 1], [60, 0])}px) scale(${interpolate(extIn, [0, 1], [0.92, 1])})`,
            opacity: extIn,
            zIndex: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 14 }}>
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 38, height: 38, objectFit: "contain" }} />
            <span style={{ fontFamily: FONTS.ui, fontSize: 34, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
              Official IDE Extensions
            </span>
          </div>
          <div style={{ fontFamily: FONTS.ui, fontSize: 22, color: "rgba(245,247,250,0.74)", textAlign: "center", marginBottom: 34 }}>
            Tetap di editor favoritmu — panel agent langsung terpasang
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {EXTENSIONS.map((ext) => (
              <div
                key={ext.name}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 24,
                  padding: "24px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 20,
                    background: ext.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.34)",
                  }}
                >
                  <img src={staticFile(ext.file)} style={{ width: 54, height: 54, objectFit: "contain" }} />
                </div>
                <span style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 700, color: "#F5F7FA", textAlign: "center" }}>
                  {ext.name}
                </span>
              </div>
            ))}
            {/* Clean badge for Zed & Eclipse */}
            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 24,
                padding: "24px 16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  background: "#1E293B",
                  border: "1px solid rgba(255,255,255,0.22)",
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#E2E8F0",
                }}
              >
                ZED · ECLIPSE
              </div>
              <span style={{ fontFamily: FONTS.ui, fontSize: 18, fontWeight: 600, color: "rgba(245,247,250,0.72)" }}>
                & Editor Lainnya
              </span>
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              padding: "14px 20px",
              borderRadius: 14,
              background: "rgba(0,185,92,0.16)",
              border: "1px solid rgba(52,211,153,0.36)",
              fontFamily: FONTS.ui,
              fontSize: 19,
              fontWeight: 600,
              color: "#D1FAE5",
              textAlign: "center",
            }}
          >
            Standalone IDE: akun personal · Extensions: personal & bisnis
          </div>
        </div>
      )}
    </div>
  );
};
