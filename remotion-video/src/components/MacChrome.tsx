import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DOCK_BOTTOM, DockAppKey, FONTS, MENUBAR_H, PALETTE } from "../config/timeline";

/* ---------- Authentic macOS Wallpaper (Midnight Sequoia / Aurora vibe) ---------- */
export const MacWallpaper: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 18;
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #0B1228 0%, #16183A 38%, #1E1638 68%, #0E1F34 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle organic Sequoia-style color bands */}
      <div
        style={{
          position: "absolute",
          left: -180 + drift,
          top: -120,
          width: 980,
          height: 980,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(49,134,255,0.42) 0%, rgba(49,134,255,0) 68%)",
          filter: "blur(48px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -240 - drift * 0.8,
          top: 260,
          width: 920,
          height: 920,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168,85,247,0.34) 0%, rgba(168,85,247,0) 68%)",
          filter: "blur(56px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 120,
          bottom: -160,
          width: 980,
          height: 760,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,185,92,0.24) 0%, rgba(56,189,248,0.16) 40%, rgba(0,0,0,0) 72%)",
          filter: "blur(52px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -60,
          bottom: 180,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(252,65,61,0.18) 0%, rgba(255,228,50,0.08) 45%, rgba(0,0,0,0) 72%)",
          filter: "blur(60px)",
        }}
      />
      {/* Subtle geometric silk wave inspired by macOS Sonoma */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.22 }}
      >
        <defs>
          <linearGradient id="macWave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3186FF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00B95C" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="macWave2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FC413D" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#3186FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0B1228" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M -100 1300 C 260 980, 620 1420, 1180 1040 L 1180 1960 L -100 1960 Z" fill="url(#macWave1)" />
        <path d="M -100 540 C 300 840, 740 360, 1180 680 L 1180 0 L -100 0 Z" fill="url(#macWave2)" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Crisp Apple Glyph SVG ---------- */
const AppleGlyph: React.FC<{ size?: number; color?: string }> = ({ size = 21, color = "#FFFFFF" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

/* ---------- macOS Top Menu Bar ---------- */
export const MacMenuBar: React.FC<{ appName: string; menus: string[] }> = ({ appName, menus }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: MENUBAR_H,
      zIndex: 90,
      background: "rgba(18, 22, 34, 0.56)",
      backdropFilter: "blur(28px)",
      WebkitBackdropFilter: "blur(28px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      display: "flex",
      alignItems: "center",
      padding: "0 26px",
      gap: 24,
      fontFamily: FONTS.ui,
      fontSize: 20,
      color: "#F5F7FA",
      letterSpacing: "-0.01em",
    }}
  >
    <AppleGlyph size={20} color="#FFFFFF" />
    <span style={{ fontWeight: 700, marginRight: 2 }}>{appName}</span>
    <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: 0.9, fontSize: 19, fontWeight: 500 }}>
      {menus.slice(0, 4).map((m) => (
        <span key={m}>{m}</span>
      ))}
    </div>
    <div style={{ flex: 1 }} />
    {/* Right status tray: Battery, Wi-Fi, Spotlight, Control Center, Clock */}
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: 0.94 }}>
      {/* Battery */}
      <svg width="28" height="15" viewBox="0 0 28 15" fill="none">
        <rect x="1" y="1.5" width="23" height="12" rx="3" stroke="white" strokeWidth="1.5" opacity="0.85" />
        <rect x="3.5" y="4" width="16.5" height="7" rx="1.5" fill="white" />
        <path d="M25.5 5.2v4.6a1.5 1.5 0 0 0 0-4.6z" fill="white" opacity="0.7" />
      </svg>
      {/* Wi-Fi */}
      <svg width="22" height="17" viewBox="0 0 24 18" fill="none">
        <path d="M2.5 6.5C8 1.5 16 1.5 21.5 6.5" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M6.2 10.5C9.5 7.5 14.5 7.5 17.8 10.5" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="12" cy="14.5" r="2" fill="white" />
      </svg>
      {/* Spotlight Search */}
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
        <circle cx="10.5" cy="10.5" r="6.5" stroke="white" strokeWidth="2.2" />
        <path d="M15.5 15.5L20.5 20.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {/* Control Center */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="6.5" rx="3.25" stroke="white" strokeWidth="1.8" />
        <circle cx="7" cy="7.25" r="2" fill="white" />
        <rect x="3" y="13.5" width="18" height="6.5" rx="3.25" stroke="white" strokeWidth="1.8" />
        <circle cx="17" cy="16.75" r="2" fill="white" />
      </svg>
      <span style={{ fontSize: 19, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>Min 20 Des  15:50</span>
    </div>
  </div>
);

/* ---------- Authentic macOS App Squircle Icons ---------- */
export const AppSquircle: React.FC<{ app: DockAppKey; size?: number }> = ({ app, size = 78 }) => {
  const r = Math.round(size * 0.23);

  if (app === "finder") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "linear-gradient(180deg, #56B8FF 0%, #1F7BF2 100%)",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 6px 14px rgba(0,0,0,0.34), inset 0 1px 1px rgba(255,255,255,0.45)",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "52%",
            background: "linear-gradient(180deg, #E8F3FF 0%, #CBE2FA 100%)",
            clipPath: "polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%, 18% 58%, 6% 52%)",
          }}
        />
        <svg viewBox="0 0 64 64" width={size} height={size} style={{ position: "relative" }}>
          <rect x="17" y="18" width="4.5" height="10" rx="2" fill="#1C2D4A" />
          <rect x="42.5" y="18" width="4.5" height="10" rx="2" fill="#1C2D4A" />
          <path d="M16 40 C24 49, 40 49, 48 40" stroke="#1C2D4A" strokeWidth="3.6" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (app === "app") {
    // Official Google Antigravity App icon (white squircle + authentic rainbow arch PNG)
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "linear-gradient(180deg, #FFFFFF 0%, #F1F5FB 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 16px rgba(0,0,0,0.34), inset 0 1px 1px rgba(255,255,255,0.95)",
        }}
      >
        <img
          src={staticFile("logos/antigravity-logo.png")}
          style={{ width: size * 0.72, height: size * 0.72, objectFit: "contain" }}
        />
      </div>
    );
  }

  if (app === "ide") {
    // Antigravity IDE icon (dark graphite squircle + official rainbow arch + subtle code badge)
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "linear-gradient(155deg, #252A36 0%, #12151D 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: "0 6px 16px rgba(0,0,0,0.40), inset 0 1px 1px rgba(255,255,255,0.18)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <img
          src={staticFile("logos/antigravity-logo.png")}
          style={{ width: size * 0.64, height: size * 0.64, objectFit: "contain" }}
        />
        <div
          style={{
            position: "absolute",
            right: -3,
            bottom: -3,
            padding: "2px 6px",
            borderRadius: 6,
            background: "#3186FF",
            color: "#FFF",
            fontFamily: FONTS.mono,
            fontSize: Math.max(10, Math.round(size * 0.16)),
            fontWeight: 800,
            boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
            border: "1.5px solid #12151D",
          }}
        >
          {"</>"}
        </div>
      </div>
    );
  }

  if (app === "vscode") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 14px rgba(0,0,0,0.34), inset 0 1px 1px rgba(255,255,255,0.8)",
        }}
      >
        <img src={staticFile("logos/vscode.svg")} style={{ width: size * 0.68, height: size * 0.68 }} />
      </div>
    );
  }

  if (app === "jetbrains") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "#0B0D12",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 14px rgba(0,0,0,0.34), inset 0 1px 1px rgba(255,255,255,0.16)",
        }}
      >
        <img src={staticFile("logos/jetbrains.svg")} style={{ width: size * 0.72, height: size * 0.72 }} />
      </div>
    );
  }

  if (app === "terminal") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: r,
          background: "linear-gradient(180deg, #32363F 0%, #17191E 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 6px 14px rgba(0,0,0,0.40), inset 0 1px 1px rgba(255,255,255,0.22)",
          border: "2px solid rgba(255,255,255,0.18)",
          fontFamily: FONTS.mono,
          color: "#F5F7FA",
          fontSize: size * 0.34,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        {">_"}
      </div>
    );
  }

  // python (SDK)
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: r,
        background: "linear-gradient(180deg, #1E293B 0%, #0F172A 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 6px 14px rgba(0,0,0,0.36), inset 0 1px 1px rgba(255,255,255,0.16)",
        border: "1px solid rgba(56,189,248,0.25)",
      }}
    >
      <img src={staticFile("logos/python.svg")} style={{ width: size * 0.68, height: size * 0.68 }} />
    </div>
  );
};

/* ---------- Authentic macOS Dock ---------- */
const DOCK_ORDER: DockAppKey[] = ["finder", "app", "ide", "vscode", "terminal", "python", "jetbrains"];

export const MacDock: React.FC<{ activeApp: DockAppKey | null; sceneFrame?: number }> = ({
  activeApp,
  sceneFrame = 0,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        bottom: DOCK_BOTTOM,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 85,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "16px 24px 20px",
          borderRadius: 34,
          background: "rgba(30, 34, 48, 0.56)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          border: "1.5px solid rgba(255, 255, 255, 0.22)",
          boxShadow: "0 22px 54px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255,255,255,0.18)",
        }}
      >
        {DOCK_ORDER.map((app) => {
          const isActive = app === activeApp;
          const scaleSpring = spring({
            frame: isActive ? sceneFrame : 0,
            fps,
            config: { damping: 12, stiffness: 180 },
          });
          const bounceArc =
            isActive && sceneFrame < 26
              ? -18 * Math.abs(Math.sin((sceneFrame / 26) * Math.PI * 2)) * (1 - sceneFrame / 26)
              : 0;
          const lift = (isActive ? interpolate(scaleSpring, [0, 1], [0, -10]) : 0) + bounceArc;
          const scale = isActive ? interpolate(scaleSpring, [0, 1], [1, 1.14]) : 1;
          const isRunning = app === "finder" || app === "app" || app === "ide" || app === "terminal" || app === "python";

          return (
            <div
              key={app}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                transform: `translateY(${lift}px) scale(${scale})`,
              }}
            >
              <AppSquircle app={app} size={82} />
              {isRunning && (
                <div
                  style={{
                    position: "absolute",
                    bottom: -11,
                    width: isActive ? 8 : 6,
                    height: isActive ? 8 : 6,
                    borderRadius: "50%",
                    background: isActive ? "#FFFFFF" : "rgba(255,255,255,0.58)",
                    boxShadow: isActive ? "0 0 8px rgba(255,255,255,0.8)" : undefined,
                  }}
                />
              )}
            </div>
          );
        })}
        {/* Subtle macOS Dock Divider */}
        <div
          style={{
            width: 1.5,
            height: 62,
            background: "rgba(255,255,255,0.22)",
            marginLeft: 2,
            marginRight: 2,
          }}
        />
        {/* Clean Folder / Trash icon */}
        <div
          style={{
            width: 78,
            height: 78,
            borderRadius: 18,
            background: "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))",
            border: "1px solid rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
            <path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" fill="#60A5FA" opacity="0.92" />
            <path d="M4 10h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7z" fill="#93C5FD" />
          </svg>
        </div>
      </div>
    </div>
  );
};

/* ---------- macOS Window Shell with Traffic Lights ---------- */
export const MacWindow: React.FC<{
  title: string;
  theme?: "dark" | "light" | "terminal";
  rainbowGlow?: boolean;
  style?: React.CSSProperties;
  titleRight?: React.ReactNode;
  children: React.ReactNode;
}> = ({ title, theme = "dark", rainbowGlow = false, style, titleRight, children }) => {
  const isLight = theme === "light";
  const barBg = isLight
    ? "rgba(238, 238, 240, 0.94)"
    : theme === "terminal"
    ? "#242832"
    : "#20242E";
  const bodyBg = isLight ? "#EFEFEF" : PALETTE.panelDark;
  const titleColor = isLight ? "#3A3A3C" : "rgba(245, 247, 250, 0.85)";
  const borderCol = isLight ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.13)";

  return (
    <div style={{ position: "relative", ...style }}>
      {rainbowGlow && (
        <div
          style={{
            position: "absolute",
            inset: -14,
            borderRadius: 34,
            background:
              "linear-gradient(125deg, rgba(49,134,255,0.58) 0%, rgba(0,185,92,0.44) 30%, rgba(255,228,50,0.42) 62%, rgba(252,65,61,0.54) 100%)",
            filter: "blur(28px)",
            opacity: 0.72,
            zIndex: 0,
          }}
        />
      )}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          background: bodyBg,
          border: `1.5px solid ${borderCol}`,
          boxShadow: "0 32px 80px rgba(0, 0, 0, 0.52), 0 4px 16px rgba(0, 0, 0, 0.28)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            height: 52,
            background: barBg,
            borderBottom: `1px solid ${isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)"}`,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            position: "relative",
            flexShrink: 0,
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: "flex", gap: 10, alignItems: "center", zIndex: 2 }}>
            <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#FF5F57", border: "0.5px solid rgba(0,0,0,0.18)" }} />
            <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#FEBC2E", border: "0.5px solid rgba(0,0,0,0.18)" }} />
            <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#28C840", border: "0.5px solid rgba(0,0,0,0.18)" }} />
          </div>
          {/* Centered title */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: FONTS.ui,
              fontSize: 19,
              fontWeight: 600,
              color: titleColor,
              pointerEvents: "none",
            }}
          >
            {title}
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ zIndex: 2, display: "flex", alignItems: "center", gap: 10 }}>{titleRight}</div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
};

/* ---------- Authentic Pixel Rainbow "A" Logo (matches cli-hero.png) ---------- */
export const AntigravityPixelLogo: React.FC<{ block?: number }> = ({ block = 13 }) => {
  // 8 rows x 9 cols matching the real Antigravity CLI rainbow pixel arch
  const rows: (string | null)[][] = [
    [null, null, null, "#F59E0B", "#FC413D", null, null, null, null],
    [null, null, "#FFE432", "#FB923C", "#F43F5E", "#EF4444", null, null, null],
    [null, null, "#84CC16", "#FACC15", "#F97316", "#EC4899", null, null, null],
    [null, "#22C55E", "#4ADE80", "#A855F7", "#8B5CF6", "#D946EF", "#A855F7", null, null],
    [null, "#10B981", "#38BDF8", "#6366F1", "#6366F1", "#818CF8", "#6366F1", null, null],
    ["#06B6D4", "#38BDF8", "#3B82F6", null, null, "#60A5FA", "#6366F1", "#6366F1", null],
    ["#3B82F6", "#3B82F6", null, null, null, null, "#3B82F6", "#4F46E5", null],
    ["#2563EB", null, null, null, null, null, null, "#3B82F6", null],
  ];
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 0 }}>
      {rows.map((row, ri) => (
        <div key={ri} style={{ display: "flex", gap: 0 }}>
          {row.map((color, ci) => (
            <div
              key={ci}
              style={{
                width: block,
                height: block,
                backgroundColor: color ?? "transparent",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
