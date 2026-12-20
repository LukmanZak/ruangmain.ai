export const FPS = 24;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SAFE_LEFT = 64;
export const SAFE_RIGHT = 64;
export const SAFE_WIDTH = WIDTH - SAFE_LEFT - SAFE_RIGHT; // 952

export const MENUBAR_H = 54;
export const DOCK_BOTTOM = 44;
export const CAPTION_TOP = 1480;

export const MORPH_FRAMES = 24; // 1.0s continuous morph window between themes

export const FONTS = {
  ui: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "Inter", system-ui, sans-serif`,
  mono: `"SF Mono", "JetBrains Mono", "Cascadia Code", "Fira Code", Consolas, monospace`,
};

export const PALETTE = {
  textLight: "#F5F7FA",
  textMuted: "rgba(245, 247, 250, 0.72)",
  textDark: "#1D1D1F",
  blue: "#3186FF",
  green: "#00B95C",
  yellow: "#FFE432",
  amber: "#F59E0B",
  red: "#FC413D",
  accentCyan: "#38BDF8",
  panelDark: "#1E222A",
  panelDarkDeep: "#14171D",
  appCanvas: "#EFEFEF",
  appSurface: "#F8F8F8",
  appBorder: "rgba(0, 0, 0, 0.08)",
};

export type DockAppKey = "finder" | "app" | "ide" | "vscode" | "terminal" | "python" | "jetbrains";

export interface SceneDef {
  id: number;
  key: string;
  label: string;
  startFrame: number;
  durationFrames: number;
  voFile: string;
  voDurationSec: number;
  phaseBSwitch?: number; // local frame where Phase A -> Phase B transitions
  activeApp: DockAppKey;
  menuTitle: string;
  menus: string[];
}

// 100% macOS Desktop (NO Talking Head), frame-synced to Rasalgethi VO (gemini-4-live, NO atempo)
// Total = 2620 frames (109.17s @ 24fps)
export const SCENES = {
  s1_hook: {
    id: 1,
    key: "s1_hook",
    label: "Hook · 4 Bentuk",
    startFrame: 0,
    durationFrames: 320, // VO 12.89s + 0.44s pad
    voFile: "assets/vo_scene1.wav",
    voDurationSec: 12.89,
    activeApp: "finder" as DockAppKey,
    menuTitle: "Finder",
    menus: ["File", "Edit", "View", "Go", "Window", "Help"],
  },
  s2_app: {
    id: 2,
    key: "s2_app",
    label: "01 · Antigravity App",
    startFrame: 320,
    durationFrames: 393, // VO 15.925s + 0.45s pad
    voFile: "assets/vo_scene2.wav",
    voDurationSec: 15.925,
    phaseBSwitch: 140, // right at "Cocok buat jalanin beberapa agent paralel..."
    activeApp: "app" as DockAppKey,
    menuTitle: "Antigravity",
    menus: ["File", "Edit", "Projects", "Agents", "Window", "Help"],
  },
  s3_ide: {
    id: 3,
    key: "s3_ide",
    label: "02 · Antigravity IDE",
    startFrame: 713,
    durationFrames: 397, // VO 16.12s + 0.42s pad
    voFile: "assets/vo_scene3.wav",
    voDurationSec: 16.12,
    phaseBSwitch: 286, // right at "Kalau betah di VS Code atau JetBrains..."
    activeApp: "ide" as DockAppKey,
    menuTitle: "Antigravity IDE",
    menus: ["File", "Edit", "Selection", "View", "Go", "Run", "Help"],
  },
  s4_bridge: {
    id: 4,
    key: "s4_bridge",
    label: "Bridge · Visual -> Ringan",
    startFrame: 1110,
    durationFrames: 200, // VO 7.90s + 0.43s pad
    voFile: "assets/vo_scene4.wav",
    voDurationSec: 7.9,
    activeApp: "finder" as DockAppKey,
    menuTitle: "Finder",
    menus: ["File", "Edit", "View", "Go", "Window", "Help"],
  },
  s5_cli: {
    id: 5,
    key: "s5_cli",
    label: "03 · Antigravity CLI",
    startFrame: 1310,
    durationFrames: 367, // VO 14.845s + 0.45s pad
    voFile: "assets/vo_scene5.wav",
    voDurationSec: 14.845,
    phaseBSwitch: 216, // right at "Bisa mode interaktif pakai perintah slash..."
    activeApp: "terminal" as DockAppKey,
    menuTitle: "Terminal",
    menus: ["Shell", "Edit", "View", "Window", "Help"],
  },
  s6_sdk: {
    id: 6,
    key: "s6_sdk",
    label: "04 · Antigravity SDK",
    startFrame: 1677,
    durationFrames: 426, // VO 17.325s + 0.43s pad
    voFile: "assets/vo_scene6.wav",
    voDurationSec: 17.325,
    phaseBSwitch: 250, // right at "Jadi kamu atur kunci API..."
    activeApp: "python" as DockAppKey,
    menuTitle: "Python · SDK",
    menus: ["File", "Edit", "Run", "Pipeline", "Window", "Help"],
  },
  s7_matrix: {
    id: 7,
    key: "s7_matrix",
    label: "Ringkasan · Cara Memilih",
    startFrame: 2103,
    durationFrames: 322, // VO 12.99s + 0.43s pad
    voFile: "assets/vo_scene7.wav",
    voDurationSec: 12.99,
    activeApp: "finder" as DockAppKey,
    menuTitle: "Finder",
    menus: ["File", "Edit", "View", "Go", "Window", "Help"],
  },
  s8_cta: {
    id: 8,
    key: "s8_cta",
    label: "CTA · Spotlight Desktop",
    startFrame: 2425,
    durationFrames: 195, // VO 7.02s + 1.1s outro tail
    voFile: "assets/vo_scene8.wav",
    voDurationSec: 7.02,
    activeApp: "app" as DockAppKey,
    menuTitle: "Antigravity",
    menus: ["File", "Edit", "Projects", "Agents", "Window", "Help"],
  },
} satisfies Record<string, SceneDef>;

export const SCENE_LIST: SceneDef[] = Object.values(SCENES);
export const TOTAL_FRAMES = 2620; // 109.17s

export interface CaptionCue {
  startFrame: number;
  endFrame: number;
  text: string;
  highlight?: string;
}

// Frame-synced to exact Rasalgethi VO sentences
export const CAPTIONS: CaptionCue[] = [
  // S1 Hook (0..320)
  { startFrame: 0, endFrame: 170, text: "Kok ada App, IDE, CLI,\nsampai SDK di Google Antigravity?", highlight: "App, IDE, CLI," },
  { startFrame: 170, endFrame: 320, text: "Semuanya sama-sama agent AI,\nterus bedanya di mana?", highlight: "bedanya di mana?" },
  // S2 App (320..713)
  { startFrame: 320, endFrame: 460, text: "Antigravity App: pusat komando\ndesktop di luar editor kode.", highlight: "Antigravity App" },
  { startFrame: 460, endFrame: 713, text: "Agent paralel, jadwal tugas,\nplugin MCP, sampai browser bawaan.", highlight: "Agent paralel" },
  // S3 IDE (713..1110)
  { startFrame: 713, endFrame: 999, text: "Antigravity IDE: editor visual\ndengan Tab, Ctrl+I, dan diff.", highlight: "Antigravity IDE" },
  { startFrame: 999, endFrame: 1110, text: "Betah di VS Code atau JetBrains?\nAda juga ekstensi resminya.", highlight: "ekstensi resminya" },
  // S4 Bridge (1110..1310)
  { startFrame: 1110, endFrame: 1310, text: "App dan IDE buat kerja visual.\nDua sisanya lebih ringan atau otomatis.", highlight: "lebih ringan atau otomatis" },
  // S5 CLI (1310..1677)
  { startFrame: 1310, endFrame: 1526, text: "Antigravity CLI lewat perintah agy.\nEnteng di shell dan server remote.", highlight: "perintah agy" },
  { startFrame: 1526, endFrame: 1677, text: "Bisa interaktif pakai slash command,\natau headless lewat flag -p.", highlight: "flag -p" },
  // S6 SDK (1677..2103)
  { startFrame: 1677, endFrame: 1927, text: "Antigravity SDK: library Python\nyang ditanam ke kode sendiri.", highlight: "Antigravity SDK" },
  { startFrame: 1927, endFrame: 2103, text: "Atur API key, izin tools,\ndan alur multi-agent otomatis.", highlight: "multi-agent otomatis" },
  // S7 Matrix (2103..2425)
  { startFrame: 2103, endFrame: 2265, text: "Lintas proyek: App.\nNgoding langsung: IDE.", highlight: "App" },
  { startFrame: 2265, endFrame: 2425, text: "Terminal & SSH: CLI.\nBikin aplikasi otomatis: SDK.", highlight: "CLI" },
  // S8 CTA (2425..2620)
  { startFrame: 2425, endFrame: 2620, text: "Kamu paling cocok pakai yang mana?\nTulis di komentar ya.", highlight: "Tulis di komentar" },
];
