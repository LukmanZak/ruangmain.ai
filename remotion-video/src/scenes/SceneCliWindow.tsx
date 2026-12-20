import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AntigravityPixelLogo, MacWindow } from "../components/MacChrome";
import { FONTS, SCENES } from "../config/timeline";

export const SceneCliWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const sw = SCENES.s5_cli.phaseBSwitch ?? 216;
  const isHeadless = frame >= sw;
  const phaseAOut = interpolate(frame, [sw - 12, sw], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phaseBIn = spring({ frame: frame - sw, fps, config: { damping: 15, stiffness: 130 } });
  const cursorOn = Math.floor(frame / 10) % 2 === 0;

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
            background: "rgba(245,158,11,0.22)",
            border: "1.5px solid rgba(251,191,36,0.48)",
            backdropFilter: "blur(16px)",
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: "#FEF3C7",
            letterSpacing: "0.04em",
          }}
        >
          <span>03 · ANTIGRAVITY CLI</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ color: "#FFFFFF" }}>{isHeadless ? "HEADLESS · SSH · FLAG -p" : "TERMINAL TUI · agy"}</span>
        </div>
      </div>

      {/* Faithful macOS Terminal window matching cli-hero.png */}
      <MacWindow
        title={isHeadless ? "ssh prod-server — agy -p — 100×36" : "dev@macbook — agy — 100×36"}
        theme="terminal"
        style={{
          position: "absolute",
          left: 52,
          top: 168,
          width: 976,
          height: 1180,
          transform: `translateY(${interpolate(winIn, [0, 1], [60, 0])}px) scale(${interpolate(winIn, [0, 1], [0.94, 1])})`,
          opacity: winIn,
        }}
        titleRight={
          <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, color: "#9CA3AF" }}>zsh</span>
        }
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#20242C",
            padding: "36px 38px",
            fontFamily: FONTS.mono,
            fontSize: 23,
            lineHeight: 1.55,
            color: "#E5E7EB",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {!isHeadless ? (
            /* Phase A: Faithful reproduction of official cli-hero.png */
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                opacity: phaseAOut,
                transform: `translateY(${(1 - phaseAOut) * -18}px)`,
              }}
            >
              <div style={{ marginBottom: 24 }}>
                <span style={{ color: "#4ADE80", fontWeight: 700 }}>dev@macbook</span>
                <span style={{ color: "#9CA3AF" }}> ~/my-app % </span>
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>agy</span>
              </div>

              {/* Authentic pixel rainbow "A" logo */}
              <div style={{ marginBottom: 22 }}>
                <AntigravityPixelLogo block={14} />
              </div>

              <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 26 }}>
                Welcome to <span style={{ color: "#60A5FA" }}>Antigravity CLI</span>!
              </div>

              {/* Inline preview box mirroring cli-hero.png */}
              <div
                style={{
                  border: "1.5px solid rgba(255,255,255,0.18)",
                  borderRadius: 14,
                  padding: "24px 26px",
                  background: "rgba(15, 18, 24, 0.56)",
                  marginBottom: 30,
                }}
              >
                <div style={{ marginBottom: 14 }}>
                  <span style={{ color: "#60A5FA", fontWeight: 700 }}>{"> you:"}</span> add a greeting function
                </div>
                <div style={{ marginBottom: 18 }}>
                  <span style={{ color: "#4ADE80", fontWeight: 700 }}>AGY:</span> Here&apos;s the change:
                </div>

                <div style={{ fontSize: 21, lineHeight: 1.65, whiteSpace: "pre" }}>
                  <div style={{ color: "#9CA3AF" }}>3  import &quot;fmt&quot;</div>
                  <div style={{ color: "#9CA3AF" }}>4</div>
                  <div style={{ background: "rgba(185, 28, 28, 0.45)", color: "#FECACA", padding: "0 10px", borderRadius: 4 }}>
                    5 - func main() {"{"}
                  </div>
                  <div style={{ background: "rgba(21, 128, 61, 0.45)", color: "#BBF7D0", padding: "0 10px", borderRadius: 4 }}>
                    5 + func greet(name string) {"{"}
                  </div>
                  <div style={{ background: "rgba(21, 128, 61, 0.45)", color: "#BBF7D0", padding: "0 10px", borderRadius: 4 }}>
                    6 +   fmt.Printf(&quot;Hello, %s!\n&quot;, name)
                  </div>
                  <div style={{ color: "#D1D5DB" }}>7  {"}"}</div>
                </div>
              </div>

              {/* Slash commands row */}
              <div style={{ fontSize: 19, color: "#9CA3AF", marginBottom: 14 }}>Slash commands inside TUI:</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 34 }}>
                {[
                  { cmd: "/diff", desc: "Review patch" },
                  { cmd: "/usage", desc: "Quota summary" },
                  { cmd: "/permissions", desc: "Safety rules" },
                  { cmd: "/help", desc: "All commands" },
                ].map((c) => (
                  <div
                    key={c.cmd}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ color: "#FACC15", fontWeight: 700, fontSize: 20 }}>{c.cmd}</span>
                    <span style={{ color: "#9CA3AF", fontSize: 17 }}>{c.desc}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "auto", fontSize: 22, color: "#D1D5DB" }}>
                <span style={{ color: "#60A5FA", fontWeight: 700 }}>{"> "}</span>
                <span>_</span>
                <span style={{ display: "inline-block", width: 13, height: 24, background: cursorOn ? "#FACC15" : "transparent", verticalAlign: "middle", marginLeft: 4 }} />
              </div>
            </div>
          ) : (
            /* Phase B: Headless one-off mode (`agy -p`) on remote SSH server */
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                opacity: phaseBIn,
                transform: `translateY(${interpolate(phaseBIn, [0, 1], [24, 0])}px)`,
              }}
            >
              <div style={{ marginBottom: 22 }}>
                <span style={{ color: "#FACC15", fontWeight: 700 }}>ops@prod-server</span>
                <span style={{ color: "#9CA3AF" }}> /var/log/api $</span>
              </div>

              <div
                style={{
                  background: "rgba(15, 18, 24, 0.72)",
                  border: "1.5px solid rgba(250, 204, 21, 0.35)",
                  borderRadius: 16,
                  padding: "22px 24px",
                  marginBottom: 28,
                }}
              >
                <div style={{ color: "#9CA3AF", fontSize: 18, marginBottom: 10 }}># Headless mode (no TUI, print to stdout)</div>
                <div style={{ color: "#FFFFFF", fontSize: 24, fontWeight: 700 }}>
                  <span style={{ color: "#4ADE80" }}>agy</span>{" "}
                  <span style={{ color: "#FACC15" }}>-p</span>{" "}
                  <span style={{ color: "#93C5FD" }}>&quot;cek error log terakhir&quot;</span>
                </div>
              </div>

              <div style={{ color: "#9CA3AF", fontSize: 20, marginBottom: 12 }}>[stdout]</div>
              <div
                style={{
                  background: "rgba(0, 185, 92, 0.10)",
                  borderLeft: "4px solid #00B95C",
                  padding: "20px 24px",
                  borderRadius: "0 14px 14px 0",
                  color: "#E5E7EB",
                  fontSize: 22,
                  lineHeight: 1.65,
                  marginBottom: 34,
                }}
              >
                <div>1. Timeout DB pool at 08:14:22 UTC</div>
                <div>2. Retry spike: /v2/checkout (503)</div>
                <div style={{ color: "#4ADE80", marginTop: 8 }}>Suggestion: increase pool_max 20 -&gt; 40</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    fontSize: 20,
                  }}
                >
                  <div style={{ color: "#9CA3AF", fontSize: 16, marginBottom: 6 }}>CONFIG FILE</div>
                  <div style={{ color: "#93C5FD", fontWeight: 700 }}>~/.gemini/antigravity-cli/settings.json</div>
                </div>
                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    fontSize: 20,
                  }}
                >
                  <div style={{ color: "#9CA3AF", fontSize: 16, marginBottom: 6 }}>MACHINE OUTPUT</div>
                  <div style={{ color: "#FACC15", fontWeight: 700 }}>agy -p &quot;...&quot; --output-format json</div>
                </div>
                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontSize: 19,
                    color: "#D1D5DB",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span>Cocok untuk: SSH · CI/CD · Shell Script</span>
                  <span style={{ color: "#4ADE80", fontWeight: 700 }}>No GUI</span>
                </div>
              </div>

              <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", fontSize: 18, color: "#9CA3AF" }}>
                <span>Exit: Ctrl+D Ctrl+D</span>
                <span style={{ color: "#4ADE80" }}>exit code 0</span>
              </div>
            </div>
          )}
        </div>
      </MacWindow>
    </div>
  );
};
