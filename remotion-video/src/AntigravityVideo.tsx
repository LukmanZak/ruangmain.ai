import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { MacDock, MacMenuBar, MacWallpaper } from "./components/MacChrome";
import { CaptionBar } from "./components/CaptionBar";
import { MorphEnergyRibbon, WindowMorphBridgeCard, morphEase } from "./components/MorphTransitions";
import { DockAppKey, MORPH_FRAMES, SCENE_LIST, SCENES } from "./config/timeline";
import { SceneHookDesktop } from "./scenes/SceneHookDesktop";
import { SceneAppWindow } from "./scenes/SceneAppWindow";
import { SceneIdeWindow } from "./scenes/SceneIdeWindow";
import { SceneBridgeSplit } from "./scenes/SceneBridgeSplit";
import { SceneCliWindow } from "./scenes/SceneCliWindow";
import { SceneSdkWindow } from "./scenes/SceneSdkWindow";
import { SceneMatrix } from "./scenes/SceneMatrix";
import { SceneCtaDesktop } from "./scenes/SceneCtaDesktop";

interface MorphSpec {
  atFrame: number;
  fromBg: string;
  toBg: string;
  fromApp: DockAppKey;
  toApp: DockAppKey;
  fromLabel: string;
  toLabel: string;
  fromTitle: string;
  toTitle: string;
  accent: string;
  kind: "window" | "ribbon";
}

const MORPHS: MorphSpec[] = [
  {
    atFrame: SCENES.s3_ide.startFrame,
    fromBg: "#EFEFEF",
    toBg: "#14171D",
    fromApp: "app",
    toApp: "ide",
    fromLabel: "APP",
    toLabel: "IDE",
    fromTitle: "Antigravity",
    toTitle: "src/auth.ts — Antigravity IDE",
    accent: "#00B95C",
    kind: "window",
  },
  {
    atFrame: SCENES.s5_cli.startFrame,
    fromBg: "#14171D",
    toBg: "#20242C",
    fromApp: "ide",
    toApp: "terminal",
    fromLabel: "IDE",
    toLabel: "CLI",
    fromTitle: "Terminal",
    toTitle: "dev@macbook — agy",
    accent: "#F59E0B",
    kind: "ribbon",
  },
  {
    atFrame: SCENES.s6_sdk.startFrame,
    fromBg: "#20242C",
    toBg: "#111827",
    fromApp: "terminal",
    toApp: "python",
    fromLabel: "CLI",
    toLabel: "SDK",
    fromTitle: "ssh prod-server — agy -p",
    toTitle: "agent_pipeline.py — Python 3.12",
    accent: "#38BDF8",
    kind: "window",
  },
  {
    atFrame: SCENES.s7_matrix.startFrame,
    fromBg: "#111827",
    toBg: "#111827",
    fromApp: "python",
    toApp: "finder",
    fromLabel: "SDK",
    toLabel: "ALL",
    fromTitle: "",
    toTitle: "",
    accent: "#3186FF",
    kind: "ribbon",
  },
];

// Non-overlapping clean opacity handoff so scene title pills NEVER stack on top of each other
function getSceneStyle(frame: number, start: number, dur: number, first = false, last = false): React.CSSProperties {
  const half = MORPH_FRAMES / 2;
  const inP = first ? 1 : morphEase(interpolate(frame, [start, start + half], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const outP = last ? 1 : morphEase(interpolate(frame, [start + dur - half, start + dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const opacity = Math.min(inP, outP);
  const scale = first ? 1 : 0.95 + inP * 0.05;
  const outScale = last ? 1 : 0.96 + outP * 0.04;
  return {
    opacity,
    transform: `scale(${Math.min(scale, outScale)})`,
  };
}

export const AntigravityVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const currentScene =
    SCENE_LIST.find((s) => frame >= s.startFrame && frame < s.startFrame + s.durationFrames) ?? SCENES.s1_hook;

  const activeMorph = MORPHS.find(
    (m) => frame >= m.atFrame - MORPH_FRAMES / 2 && frame <= m.atFrame + MORPH_FRAMES / 2
  );
  const morphProg = activeMorph
    ? (frame - (activeMorph.atFrame - MORPH_FRAMES / 2)) / MORPH_FRAMES
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1228", overflow: "hidden" }}>
      <MacWallpaper />
      <MacMenuBar appName={currentScene.menuTitle} menus={currentScene.menus} />

      {/* Rasalgethi VO tracks — frame-synced per scene (gemini-4-live, -16 LUFS, NO atempo) */}
      {SCENE_LIST.map((sc) => (
        <Sequence key={`vo-${sc.id}`} from={sc.startFrame} durationInFrames={sc.durationFrames}>
          <Audio src={staticFile(sc.voFile)} volume={1.0} />
        </Sequence>
      ))}

      {/* Subtle macOS Dock pop when switching active apps */}
      {[SCENES.s2_app.startFrame, SCENES.s3_ide.startFrame, SCENES.s5_cli.startFrame, SCENES.s6_sdk.startFrame].map((f) => (
        <Sequence key={`pop-${f}`} from={f} durationInFrames={16}>
          <Audio src={staticFile("assets/sfx/dock_pop.wav")} volume={0.26} />
        </Sequence>
      ))}

      {/* Silky morph whoosh across continuous transitions */}
      {MORPHS.map((m) => (
        <Sequence key={`whoosh-${m.atFrame}`} from={Math.max(0, m.atFrame - 8)} durationInFrames={20}>
          <Audio src={staticFile("assets/sfx/morph_whoosh.wav")} volume={0.24} />
        </Sequence>
      ))}

      {/* Subtle UI tick at internal Phase A -> Phase B switches */}
      {[
        SCENES.s2_app.startFrame + (SCENES.s2_app.phaseBSwitch ?? 140),
        SCENES.s3_ide.startFrame + (SCENES.s3_ide.phaseBSwitch ?? 286),
        SCENES.s5_cli.startFrame + (SCENES.s5_cli.phaseBSwitch ?? 216),
        SCENES.s6_sdk.startFrame + (SCENES.s6_sdk.phaseBSwitch ?? 250),
      ].map((f) => (
        <Sequence key={`tick-${f}`} from={f} durationInFrames={12}>
          <Audio src={staticFile("assets/sfx/ui_tick.wav")} volume={0.22} />
        </Sequence>
      ))}

      {/* Warm resolve chime on Matrix summary & Spotlight CTA */}
      {[SCENES.s7_matrix.startFrame + 6, SCENES.s8_cta.startFrame + 4].map((f) => (
        <Sequence key={`chime-${f}`} from={f} durationInFrames={20}>
          <Audio src={staticFile("assets/sfx/soft_chime.wav")} volume={0.22} />
        </Sequence>
      ))}

      <Sequence from={SCENES.s1_hook.startFrame} durationInFrames={SCENES.s1_hook.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s1_hook.startFrame, SCENES.s1_hook.durationFrames, true, false)}>
          <SceneHookDesktop />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s2_app.startFrame} durationInFrames={SCENES.s2_app.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s2_app.startFrame, SCENES.s2_app.durationFrames)}>
          <SceneAppWindow />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s3_ide.startFrame} durationInFrames={SCENES.s3_ide.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s3_ide.startFrame, SCENES.s3_ide.durationFrames)}>
          <SceneIdeWindow />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s4_bridge.startFrame} durationInFrames={SCENES.s4_bridge.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s4_bridge.startFrame, SCENES.s4_bridge.durationFrames)}>
          <SceneBridgeSplit />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s5_cli.startFrame} durationInFrames={SCENES.s5_cli.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s5_cli.startFrame, SCENES.s5_cli.durationFrames)}>
          <SceneCliWindow />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s6_sdk.startFrame} durationInFrames={SCENES.s6_sdk.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s6_sdk.startFrame, SCENES.s6_sdk.durationFrames)}>
          <SceneSdkWindow />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s7_matrix.startFrame} durationInFrames={SCENES.s7_matrix.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s7_matrix.startFrame, SCENES.s7_matrix.durationFrames)}>
          <SceneMatrix />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={SCENES.s8_cta.startFrame} durationInFrames={SCENES.s8_cta.durationFrames}>
        <AbsoluteFill style={getSceneStyle(frame, SCENES.s8_cta.startFrame, SCENES.s8_cta.durationFrames, false, true)}>
          <SceneCtaDesktop />
        </AbsoluteFill>
      </Sequence>

      {/* Frosted Icon-to-Icon Window Morph Transition */}
      {activeMorph && activeMorph.kind === "window" && (
        <WindowMorphBridgeCard
          progress={morphProg}
          fromBg={activeMorph.fromBg}
          toBg={activeMorph.toBg}
          fromApp={activeMorph.fromApp}
          toApp={activeMorph.toApp}
          fromLabel={activeMorph.fromLabel}
          toLabel={activeMorph.toLabel}
          fromTitle={activeMorph.fromTitle}
          toTitle={activeMorph.toTitle}
          accent={activeMorph.accent}
        />
      )}
      {activeMorph && <MorphEnergyRibbon progress={morphProg} tint={activeMorph.accent} />}

      <MacDock activeApp={currentScene.activeApp} sceneFrame={frame - currentScene.startFrame} />
      <CaptionBar />
    </AbsoluteFill>
  );
};
