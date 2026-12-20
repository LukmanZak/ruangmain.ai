import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { MacWindow } from "../components/MacChrome";
import { FONTS, SCENES } from "../config/timeline";

export const SceneSdkWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const winIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const sw = SCENES.s6_sdk.phaseBSwitch ?? 250;
  const isPipeline = frame >= sw;
  const pipeIn = spring({ frame: frame - sw, fps, config: { damping: 15, stiffness: 130 } });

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
            background: "rgba(56,189,248,0.20)",
            border: "1.5px solid rgba(56,189,248,0.50)",
            backdropFilter: "blur(16px)",
            fontFamily: FONTS.ui,
            fontSize: 21,
            fontWeight: 700,
            color: "#E0F2FE",
            letterSpacing: "0.04em",
          }}
        >
          <span>04 · ANTIGRAVITY SDK</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ color: "#FFFFFF" }}>{isPipeline ? "POLICY & PIPELINE OTOMATIS" : "PYTHON LIBRARY"}</span>
        </div>
      </div>

      {/* macOS Python SDK Window */}
      <MacWindow
        title="agent_pipeline.py — Python 3.12"
        theme="dark"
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
            <img src={staticFile("logos/python.svg")} style={{ width: 22, height: 22 }} />
            <img src={staticFile("logos/antigravity-logo.png")} style={{ width: 22, height: 22, objectFit: "contain" }} />
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#111827" }}>
          {/* Top Package Banner */}
          <div
            style={{
              padding: "20px 28px",
              background: "linear-gradient(90deg, rgba(49,134,255,0.18), rgba(56,189,248,0.10))",
              borderBottom: "1px solid rgba(255,255,255,0.09)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img src={staticFile("logos/python.svg")} style={{ width: 38, height: 38 }} />
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>
                  google-antigravity
                </div>
                <div style={{ fontFamily: FONTS.ui, fontSize: 16, color: "#93C5FD" }}>
                  Python 3.10+ · Programmatic Agent Harness
                </div>
              </div>
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                background: "#0F172A",
                border: "1px solid rgba(56,189,248,0.38)",
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: "#38BDF8",
              }}
            >
              pip install google-antigravity
            </div>
          </div>

          {/* Code block */}
          <div
            style={{
              padding: "28px 30px",
              fontFamily: FONTS.mono,
              fontSize: 21,
              lineHeight: 1.66,
              color: "#E2E8F0",
              flex: isPipeline ? undefined : 1,
            }}
          >
            <div>
              <span style={{ color: "#C084FC" }}>import</span> asyncio
            </div>
            <div>
              <span style={{ color: "#C084FC" }}>from</span> google.antigravity <span style={{ color: "#C084FC" }}>import</span> (
            </div>
            <div style={{ paddingLeft: 28, color: "#7DD3FC" }}>Agent, LocalAgentConfig, CapabilitiesConfig</div>
            <div>)</div>
            <div style={{ height: 14 }} />
            <div>
              <span style={{ color: "#C084FC" }}>async def</span> <span style={{ color: "#60A5FA" }}>main</span>():
            </div>
            <div style={{ paddingLeft: 28 }}>
              config = <span style={{ color: "#FACC15" }}>LocalAgentConfig</span>(
            </div>
            <div style={{ paddingLeft: 56 }}>
              capabilities=<span style={{ color: "#FACC15" }}>CapabilitiesConfig</span>()
            </div>
            <div style={{ paddingLeft: 28 }}>)</div>
            <div style={{ paddingLeft: 28, marginTop: 10 }}>
              <span style={{ color: "#C084FC" }}>async with</span> <span style={{ color: "#FACC15" }}>Agent</span>(config) <span style={{ color: "#C084FC" }}>as</span> agent:
            </div>
            <div style={{ paddingLeft: 56 }}>
              res = <span style={{ color: "#C084FC" }}>await</span> agent.<span style={{ color: "#60A5FA" }}>chat</span>(
            </div>
            <div style={{ paddingLeft: 84, color: "#86EFAC" }}>&quot;Audit PR #42 and summarize risks.&quot;</div>
            <div style={{ paddingLeft: 56 }}>)</div>
            <div style={{ paddingLeft: 56 }}>
              <span style={{ color: "#60A5FA" }}>print</span>(<span style={{ color: "#C084FC" }}>await</span> res.<span style={{ color: "#60A5FA" }}>text</span>())
            </div>
            {!isPipeline && (
              <>
                <div style={{ height: 18 }} />
                <div>
                  <span style={{ color: "#C084FC" }}>if</span> __name__ == <span style={{ color: "#86EFAC" }}>&quot;__main__&quot;</span>:
                </div>
                <div style={{ paddingLeft: 28 }}>
                  asyncio.<span style={{ color: "#60A5FA" }}>run</span>(<span style={{ color: "#60A5FA" }}>main</span>())
                </div>
              </>
            )}
          </div>

          {!isPipeline ? (
            /* Integrated Run Output Strip */
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.12)",
                background: "#0B0F19",
                padding: "24px 30px 34px",
                fontFamily: FONTS.mono,
                fontSize: 20,
              }}
            >
              <div style={{ color: "#94A3B8", marginBottom: 10 }}>
                $ export GEMINI_API_KEY=&quot;...&quot; && python agent_pipeline.py
              </div>
              <div style={{ color: "#4ADE80", lineHeight: 1.55 }}>
                [Agent] Spawned localharness runtime
                <br />
                [Agent] Streaming thoughts &amp; tool calls...
              </div>
              <div style={{ marginTop: 22, display: "flex", gap: 12 }}>
                {["GEMINI_API_KEY", "Vertex / ADC", "Local Model"].map((b) => (
                  <div
                    key={b}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 10,
                      background: "rgba(56,189,248,0.14)",
                      border: "1px solid rgba(56,189,248,0.34)",
                      color: "#BAE6FD",
                      fontSize: 16,
                      fontWeight: 700,
                    }}
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Phase B: 3-Block Programmatic Architecture Overlay */
            <div
              style={{
                flex: 1,
                background: "#0B1120",
                borderTop: "1.5px solid rgba(56,189,248,0.30)",
                padding: "28px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 14,
                transform: `translateY(${interpolate(pipeIn, [0, 1], [32, 0])}px)`,
                opacity: pipeIn,
              }}
            >
              {[
                {
                  step: "01",
                  title: "AUTH & MODEL BACKEND",
                  desc: "GEMINI_API_KEY · Vertex / ADC · Local LiteRT",
                  color: "#3186FF",
                },
                {
                  step: "02",
                  title: "POLICY & CUSTOM TOOLS",
                  desc: "LocalAgentConfig · deny_all() · MCP · Hooks",
                  color: "#F59E0B",
                },
                {
                  step: "03",
                  title: "PIPELINE OTOMATIS",
                  desc: "CI Review · Batch Job · Multi-Agent Workflow",
                  color: "#00B95C",
                },
              ].map((node, i) => {
                const nodeIn = spring({ frame: frame - (sw + 4 + i * 10), fps, config: { damping: 14, stiffness: 135 } });
                return (
                <React.Fragment key={node.step}>
                  <div
                    style={{
                      padding: "20px 24px",
                      borderRadius: 20,
                      background: "rgba(255,255,255,0.06)",
                      border: `1.5px solid ${node.color}70`,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      transform: `translateY(${interpolate(nodeIn, [0, 1], [24, 0])}px)`,
                      opacity: nodeIn,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: node.color,
                        color: "#FFFFFF",
                        fontFamily: FONTS.mono,
                        fontSize: 20,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {node.step}
                    </div>
                    <div>
                      <div style={{ fontFamily: FONTS.ui, fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>
                        {node.title}
                      </div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: "#CBD5E1", marginTop: 4 }}>
                        {node.desc}
                      </div>
                    </div>
                  </div>
                  {i < 2 && (
                    <div style={{ textAlign: "center", color: "rgba(255,255,255,0.45)", fontSize: 22, fontWeight: 800, lineHeight: 0.8, opacity: nodeIn }}>
                      ↓
                    </div>
                  )}
                </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
      </MacWindow>
    </div>
  );
};
