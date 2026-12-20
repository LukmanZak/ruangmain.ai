import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MacWindow } from "../components/MacChrome";
import { FONTS, SCENES } from "../config/timeline";

const SIDEBAR_ITEMS = [
  { label: "New Conversation", active: true },
  { label: "Projects", active: false },
  { label: "Scheduled Tasks", active: false },
  { label: "Plugins & MCP", active: false },
  { label: "Settings", active: false },
];

const SUBAGENTS = [
  { name: "Database and Config Researcher", meta: "Invoked research subagent", done: true },
  { name: "API and Middleware Researcher", meta: "Invoked research subagent", done: true },
  { name: "Bootstrap and Types Researcher", meta: "Running analysis...", done: false },
];

const TASKS = [
  { title: "Check CI status for open PRs", freq: "Hourly", on: true },
  { title: "Frontend perf audit, draft PR", freq: "Daily · 8:00 AM", on: true },
  { title: "Summarize yesterday commits", freq: "Daily · 9:00 AM", on: true },
];

export const SceneAppWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const sw = SCENES.s2_app.phaseBSwitch ?? 140;
  const isPhaseB = frame >= sw;
  const phaseAOut = interpolate(frame, [sw - 12, sw], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phaseBIn = spring({ frame: frame - sw, fps, config: { damping: 15, stiffness: 125 } });
  const spinDeg = (frame * 14) % 360;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Top chapter badge */}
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
            background: "rgba(49,134,255,0.22)",
            border: "1.5px solid rgba(96,165,250,0.48)",
            backdropFilter: "blur(16px)",
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: "#DBEAFE",
            letterSpacing: "0.04em",
          }}
        >
          <span>01 · ANTIGRAVITY APP</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ color: "#FFFFFF" }}>{isPhaseB ? "SUBAGENTS & SCHEDULED" : "DESKTOP COMMAND CENTER"}</span>
        </div>
      </div>

      {/* Main macOS Window — faithful light frosted Antigravity App look with rainbow glow */}
      <MacWindow
        title="Antigravity"
        theme="light"
        rainbowGlow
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
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 22, height: 22, objectFit: "contain" }} />
            <span style={{ fontFamily: FONTS.ui, fontSize: 15, fontWeight: 600, color: "#6E6E73" }}>App</span>
          </div>
        }
      >
        {/* Subtle rainbow interior edge glow matching app-new-chat.png */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 65% 45% at 0% 100%, rgba(255,228,50,0.16), transparent 65%)," +
              "radial-gradient(ellipse 60% 45% at 100% 0%, rgba(49,134,255,0.18), transparent 65%)," +
              "radial-gradient(ellipse 55% 40% at 100% 100%, rgba(0,185,92,0.14), transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ display: "flex", width: "100%", height: "100%", position: "relative" }}>
          {/* Left-hand Sidebar (faithful Antigravity App layout) */}
          <div
            style={{
              width: 244,
              background: "rgba(235, 236, 240, 0.86)",
              borderRight: "1px solid rgba(0,0,0,0.08)",
              padding: "22px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 10px 18px" }}>
              <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 32, height: 32, objectFit: "contain" }} />
              <span style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 800, color: "#1D1D1F", letterSpacing: "-0.02em" }}>
                Antigravity
              </span>
            </div>

            {SIDEBAR_ITEMS.map((item) => {
              const active = isPhaseB ? item.label === "Scheduled Tasks" : item.active;
              return (
                <div
                  key={item.label}
                  style={{
                    padding: "13px 14px",
                    borderRadius: 12,
                    background: active ? "rgba(255,255,255,0.94)" : "transparent",
                    boxShadow: active ? "0 2px 8px rgba(0,0,0,0.06)" : undefined,
                    fontFamily: FONTS.ui,
                    fontSize: 18,
                    fontWeight: active ? 700 : 500,
                    color: active ? "#1D1D1F" : "#515154",
                  }}
                >
                  {item.label}
                </div>
              );
            })}

            <div style={{ marginTop: 24, padding: "0 14px", fontFamily: FONTS.ui, fontSize: 14, fontWeight: 700, color: "#8E8E93", letterSpacing: "0.06em" }}>
              WORKSPACES
            </div>
            {["web-dashboard", "mobile-api", "docs-site"].map((ws, i) => (
              <div
                key={ws}
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  color: i === 0 ? "#1D1D1F" : "#6E6E73",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: i === 0 ? "#3186FF" : i === 1 ? "#00B95C" : "#F59E0B" }} />
                {ws}
              </div>
            ))}

            <div style={{ flex: 1 }} />
            {/* Bottom built-in Browser Side Panel badge */}
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: "rgba(49,134,255,0.10)",
                border: "1px solid rgba(49,134,255,0.22)",
                fontFamily: FONTS.ui,
                fontSize: 15,
                fontWeight: 700,
                color: "#1D4ED8",
              }}
            >
              Built-in Browser Pane
            </div>
          </div>

          {/* Right Main Chat Canvas */}
          <div style={{ flex: 1, padding: "36px 34px", position: "relative", overflow: "hidden" }}>
            {!isPhaseB ? (
              /* Phase A: Faithful reproduction of official app-new-chat.png */
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  height: "100%",
                  opacity: phaseAOut,
                  transform: `translateY(${(1 - phaseAOut) * -22}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" stroke="#1D1D1F" strokeWidth="2" />
                  </svg>
                  <span style={{ fontFamily: FONTS.ui, fontSize: 28, fontWeight: 700, color: "#1D1D1F" }}>new-project</span>
                  <span style={{ fontSize: 22, color: "#6E6E73" }}>▾</span>
                </div>

                {/* Main prompt composer card */}
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 26,
                    padding: "28px 26px 22px",
                    boxShadow: "0 12px 34px rgba(0,0,0,0.08)",
                    border: "1.5px solid rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ fontFamily: FONTS.ui, fontSize: 26, color: "#8E8E93", fontWeight: 500, marginBottom: 46 }}>
                    Ask anything, @ to mention, / for actions
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <span style={{ fontSize: 28, color: "#3A3A3C", fontWeight: 400 }}>+</span>
                      <div
                        style={{
                          padding: "8px 16px",
                          borderRadius: 12,
                          background: "#F2F2F7",
                          fontFamily: FONTS.ui,
                          fontSize: 20,
                          fontWeight: 600,
                          color: "#1D1D1F",
                        }}
                      >
                        Gemini 4 Neon ▾
                      </div>
                    </div>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: "#E5E5EA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <rect x="9" y="3" width="6" height="11" rx="3" stroke="#1D1D1F" strokeWidth="2" />
                        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Worktree + branch bar */}
                <div
                  style={{
                    marginTop: -6,
                    marginLeft: 18,
                    marginRight: 18,
                    padding: "16px 22px 14px",
                    borderRadius: "0 0 20px 20px",
                    background: "rgba(229,229,234,0.82)",
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    fontFamily: FONTS.ui,
                    fontSize: 19,
                    fontWeight: 600,
                    color: "#515154",
                  }}
                >
                  <span>New Worktree ⌃</span>
                  <span>branch: main ▾</span>
                </div>

                {/* Floating Local / New Worktree popover */}
                <div
                  style={{
                    marginTop: 14,
                    marginLeft: 20,
                    width: 260,
                    background: "#FFFFFF",
                    borderRadius: 18,
                    padding: "12px",
                    boxShadow: "0 16px 36px rgba(0,0,0,0.12)",
                    border: "1px solid rgba(0,0,0,0.08)",
                    fontFamily: FONTS.ui,
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#1D1D1F",
                  }}
                >
                  <div style={{ padding: "10px 14px", borderRadius: 10 }}>Local</div>
                  <div style={{ padding: "10px 14px", borderRadius: 10, background: "#F2F2F7" }}>New Worktree</div>
                </div>

                {/* Highlight pills at bottom */}
                <div style={{ marginTop: 48, display: "flex", flexWrap: "wrap", gap: 12 }}>
                  {["Multi-Project", "Plugins & MCP", "Permissions", "No Editor Needed"].map((tag) => (
                    <div
                      key={tag}
                      style={{
                        padding: "10px 18px",
                        borderRadius: 99,
                        background: "rgba(255,255,255,0.85)",
                        border: "1px solid rgba(0,0,0,0.09)",
                        fontFamily: FONTS.ui,
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#1D1D1F",
                      }}
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Phase B: Faithful app-subagents.png + app-scheduled.png */
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  transform: `translateY(${interpolate(phaseBIn, [0, 1], [32, 0])}px)`,
                  opacity: phaseBIn,
                }}
              >
                {/* Prompt bubble */}
                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 18,
                    padding: "16px 22px",
                    fontFamily: FONTS.ui,
                    fontSize: 21,
                    fontWeight: 600,
                    color: "#1D1D1F",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
                  }}
                >
                  Explore the codebase using parallel subagents and explain it.
                </div>

                {/* Parallel subagents stack */}
                <div style={{ fontFamily: FONTS.ui, fontSize: 19, fontWeight: 700, color: "#3A3A3C" }}>
                  Explored 2 folders ›
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {SUBAGENTS.map((ag) => (
                    <div
                      key={ag.name}
                      style={{
                        background: "rgba(255,255,255,0.88)",
                        borderRadius: 18,
                        padding: "18px 20px",
                        border: "1px solid rgba(0,0,0,0.08)",
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      {ag.done ? (
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            background: "#00B95C",
                            color: "#FFF",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 800,
                            fontSize: 16,
                            flexShrink: 0,
                          }}
                        >
                          ✓
                        </div>
                      ) : (
                        <div
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            border: "3px solid rgba(49,134,255,0.25)",
                            borderTopColor: "#3186FF",
                            transform: `rotate(${spinDeg}deg)`,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <div>
                        <div style={{ fontFamily: FONTS.ui, fontSize: 21, fontWeight: 700, color: "#1D1D1F" }}>
                          {ag.name}
                        </div>
                        <div style={{ fontFamily: FONTS.ui, fontSize: 17, color: "#6E6E73", marginTop: 2 }}>
                          {ag.meta}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Scheduled Tasks card (faithful to app-scheduled.png) */}
                <div
                  style={{
                    marginTop: 18,
                    background: "rgba(255,255,255,0.95)",
                    borderRadius: 24,
                    padding: "24px 24px",
                    border: "1px solid rgba(0,0,0,0.09)",
                    boxShadow: "0 16px 38px rgba(0,0,0,0.10)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                    <span style={{ fontFamily: FONTS.ui, fontSize: 25, fontWeight: 800, color: "#1D1D1F" }}>
                      Scheduled Tasks
                    </span>
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: 10,
                        background: "#E5E5EA",
                        fontFamily: FONTS.ui,
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#1D1D1F",
                      }}
                    >
                      + New
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    {TASKS.map((t) => (
                      <div key={t.title} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                        <div>
                          <div style={{ fontFamily: FONTS.ui, fontSize: 20, fontWeight: 600, color: "#1D1D1F" }}>{t.title}</div>
                          <div style={{ fontFamily: FONTS.ui, fontSize: 16, fontWeight: 500, color: "#6E6E73", marginTop: 2 }}>{t.freq}</div>
                        </div>
                        {/* Authentic blue macOS/Antigravity toggle */}
                        <div
                          style={{
                            width: 58,
                            height: 32,
                            borderRadius: 99,
                            background: "#4F6DF5",
                            padding: 3,
                            display: "flex",
                            justifyContent: "flex-end",
                            alignItems: "center",
                            flexShrink: 0,
                          }}
                        >
                          <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </MacWindow>
    </div>
  );
};
