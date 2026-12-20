import React from "react";
import { useCurrentFrame } from "remotion";
import { CAPTIONS, CAPTION_TOP, FONTS, SAFE_LEFT, SAFE_WIDTH } from "../config/timeline";

function renderHighlighted(text: string, highlight?: string) {
  const lines = text.split("\n").slice(0, 2);
  return lines.map((line, li) => {
    let content: React.ReactNode = line;
    if (highlight) {
      const idx = line.toLowerCase().indexOf(highlight.toLowerCase());
      if (idx !== -1) {
        const before = line.slice(0, idx);
        const match = line.slice(idx, idx + highlight.length);
        const after = line.slice(idx + highlight.length);
        content = (
          <>
            {before}
            <span
              style={{
                background: "rgba(49, 134, 255, 0.28)",
                color: "#7CC4FF",
                padding: "1px 7px",
                borderRadius: 8,
              }}
            >
              {match}
            </span>
            {after}
          </>
        );
      }
    }
    return (
      <div key={li} style={{ minHeight: "1.34em" }}>
        {content}
      </div>
    );
  });
}

export const CaptionBar: React.FC = () => {
  const frame = useCurrentFrame();
  const active = CAPTIONS.find((c) => frame >= c.startFrame && frame < c.endFrame);
  if (!active) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_LEFT,
        top: CAPTION_TOP,
        width: SAFE_WIDTH,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 95,
      }}
    >
      <div
        style={{
          background: "rgba(15, 19, 30, 0.78)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 24,
          padding: "16px 30px",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.42)",
          maxWidth: SAFE_WIDTH,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.ui,
            fontSize: 36,
            fontWeight: 700,
            lineHeight: 1.38,
            color: "#F5F7FA",
            letterSpacing: "-0.015em",
          }}
        >
          {renderHighlighted(active.text, active.highlight)}
        </div>
      </div>
    </div>
  );
};
