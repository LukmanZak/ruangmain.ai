import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { AppSquircle, AntigravityPixelLogo } from "./MacChrome";
import { DockAppKey } from "../config/timeline";

/* ---------- Smooth Cubic Ease-In-Out ---------- */
export function morphEase(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/* ---------- Linear RGB Mix returning rgba() for true frosted morph ---------- */
export function mixHexAlpha(hexA: string, hexB: string, t: number, alpha: number): string {
  const p = Math.max(0, Math.min(1, t));
  const a = hexA.replace("#", "");
  const b = hexB.replace("#", "");
  const ar = parseInt(a.slice(0, 2), 16);
  const ag = parseInt(a.slice(2, 4), 16);
  const ab = parseInt(a.slice(4, 6), 16);
  const br = parseInt(b.slice(0, 2), 16);
  const bg = parseInt(b.slice(2, 4), 16);
  const bb = parseInt(b.slice(4, 6), 16);
  const r = Math.round(ar + (br - ar) * p);
  const g = Math.round(ag + (bg - ag) * p);
  const bl = Math.round(ab + (bb - ab) * p);
  return `rgba(${r}, ${g}, ${bl}, ${alpha.toFixed(3)})`;
}

/* ---------- Ambient Morph Flash Ribbon ---------- */
export const MorphEnergyRibbon: React.FC<{ progress: number; tint?: string }> = ({
  progress,
  tint = "#3186FF",
}) => {
  if (progress <= 0.01 || progress >= 0.99) return null;
  const bell = Math.sin(progress * Math.PI);
  const sweepY = interpolate(progress, [0, 1], [1280, 220]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 45, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: sweepY - 190,
          height: 380,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${tint}66 0%, rgba(168,85,247,0.30) 40%, rgba(0,185,92,0.16) 65%, transparent 78%)`,
          filter: "blur(48px)",
          opacity: bell * 0.85,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: sweepY,
          height: 3,
          borderRadius: 99,
          background: `linear-gradient(90deg, transparent, ${tint}, #FFE432, #00B95C, transparent)`,
          opacity: bell * 0.78,
          boxShadow: `0 0 26px ${tint}`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Frosted Glass Morph Window with Real App-to-App Icon Morph ---------- */
export const WindowMorphBridgeCard: React.FC<{
  progress: number;
  fromBg: string;
  toBg: string;
  fromApp: DockAppKey;
  toApp: DockAppKey;
  fromLabel: string;
  toLabel: string;
  fromTitle: string;
  toTitle: string;
  accent: string;
}> = ({ progress, fromBg, toBg, fromApp, toApp, fromLabel, toLabel, fromTitle, toTitle, accent }) => {
  const e = morphEase(progress);
  const bell = Math.sin(e * Math.PI);
  const bg = mixHexAlpha(fromBg, toBg, e, 0.56 + bell * 0.24);
  const titleColor = e < 0.5 ? "#2C2C2E" : "#F3F4F6";
  const barBg = mixHexAlpha("#EEEEF0", "#20242E", e, 0.82);
  const scale = 1 - bell * 0.035;
  const radius = 24 + bell * 14;
  const fromIconScale = interpolate(e, [0, 0.5, 1], [1.0, 0.96, 0.82]);
  const toIconScale = interpolate(e, [0, 0.5, 1], [0.82, 1.06, 1.0]);
  const lineFill = Math.round(e * 100);

  const renderIcon = (app: DockAppKey, size: number) =>
    app === "terminal" ? (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.23),
          background: "linear-gradient(180deg, #252A36 0%, #14171E 100%)",
          border: "1.5px solid rgba(255,255,255,0.22)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 14px 30px rgba(0,0,0,0.42)",
        }}
      >
        <AntigravityPixelLogo block={size / 13.5} />
      </div>
    ) : (
      <AppSquircle app={app} size={size} />
    );

  return (
    <div
      style={{
        position: "absolute",
        left: 52,
        top: 168,
        width: 976,
        height: 1180,
        borderRadius: radius,
        background: bg,
        backdropFilter: `blur(${Math.round(bell * 28)}px)`,
        WebkitBackdropFilter: `blur(${Math.round(bell * 28)}px)`,
        border: `1.5px solid rgba(255,255,255,${0.20 + bell * 0.28})`,
        boxShadow: `0 36px 90px rgba(0,0,0,0.52), 0 0 ${Math.round(bell * 68)}px ${accent}66`,
        overflow: "hidden",
        transform: `scale(${scale})`,
        opacity: Math.min(1, bell * 1.45),
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* Subtle morphing rainbow interior bloom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 68% 48% at 50% 50%, ${accent}38 0%, rgba(49,134,255,0.16) 45%, transparent 76%)`,
        }}
      />

      {/* Morphing Titlebar */}
      <div
        style={{
          height: 52,
          background: barBg,
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", gap: 10 }}>
          <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#FF5F57" }} />
          <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#FEBC2E" }} />
          <span style={{ width: 15, height: 15, borderRadius: "50%", background: "#28C840" }} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif`,
            fontSize: 19,
            fontWeight: 600,
            color: titleColor,
          }}
        >
          {e < 0.5 ? fromTitle : toTitle}
        </div>
      </div>

      {/* Center Frosted Morph Track: Real Icon A ---> Real Icon B */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 44,
            padding: "44px 54px",
            borderRadius: 36,
            background: "rgba(18, 22, 34, 0.78)",
            border: `1.5px solid rgba(255,255,255,0.22)`,
            boxShadow: `0 28px 70px rgba(0,0,0,0.48), 0 0 48px ${accent}44`,
          }}
        >
          {/* From Icon */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${fromIconScale})`, opacity: interpolate(e, [0, 0.5, 1], [1, 0.85, 0.45]) }}>
            {renderIcon(fromApp, 118)}
            <span style={{ fontFamily: `"SF Mono", "JetBrains Mono", monospace`, fontSize: 22, fontWeight: 700, color: "#E5E7EB" }}>
              {fromLabel}
            </span>
          </div>

          {/* Glowing Morph Progress Bridge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 200 }}>
            <div style={{ width: "100%", height: 6, borderRadius: 99, background: "rgba(255,255,255,0.16)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${Math.max(18, lineFill)}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: `linear-gradient(90deg, #3186FF, ${accent})`,
                  boxShadow: `0 0 18px ${accent}`,
                }}
              />
            </div>
            <span style={{ fontFamily: `"SF Mono", "JetBrains Mono", monospace`, fontSize: 16, fontWeight: 700, color: "#93C5FD", letterSpacing: "0.08em" }}>
              SWITCHING
            </span>
          </div>

          {/* To Icon */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${toIconScale})`, opacity: interpolate(e, [0, 0.45, 1], [0.45, 1, 1]) }}>
            {renderIcon(toApp, 118)}
            <span style={{ fontFamily: `"SF Mono", "JetBrains Mono", monospace`, fontSize: 22, fontWeight: 700, color: "#FFFFFF" }}>
              {toLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
