/**
 * Export 14 storyboard stills (1080x1920 JPEG) — 100% macOS Desktop, NO Talking Head, NO audio/MP4.
 * Includes dedicated mid-morph frames showing App -> IDE, Bridge -> CLI, and CLI -> SDK transitions!
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const REMOTION_DIR = path.join(ROOT, "remotion-video");
const OUT_DIR = path.join(REMOTION_DIR, "out", "stills");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Remove old Talking Head / obsolete stills so out/stills stays clean
for (const oldFile of fs.readdirSync(OUT_DIR)) {
  if (oldFile.endsWith(".jpg")) fs.unlinkSync(path.join(OUT_DIR, oldFile));
}

const shots = [
  { name: "01_hook_desktop_4apps.jpg", frame: 72, desc: "Hook: Desktop macOS + 4 kartu app (App, IDE, CLI, SDK)" },
  { name: "02_app_new_chat.jpg", frame: 336, desc: "Antigravity App: Sidebar + Composer New Chat + Rainbow Glow" },
  { name: "03_app_subagents_scheduled.jpg", frame: 492, desc: "Antigravity App: Parallel Subagents + Scheduled Tasks" },
  { name: "04_morph_app_to_ide.jpg", frame: 576, desc: "MORPH MIDPOINT: Light App -> Dark IDE Window Morph" },
  { name: "05_ide_editor_diff.jpg", frame: 660, desc: "Antigravity IDE: Editor + Diff + Explorer + Agent Panel" },
  { name: "06_ide_extensions_strip.jpg", frame: 816, desc: "Antigravity IDE: Official Extensions (logo SVG asli)" },
  { name: "07_bridge_split_to_terminal.jpg", frame: 960, desc: "Bridge Desktop (tanpa TH): App & IDE -> CLI & SDK" },
  { name: "08_cli_interactive_tui.jpg", frame: 1120, desc: "Antigravity CLI: Terminal TUI + Pixel A + Go Diff" },
  { name: "09_cli_headless_ssh.jpg", frame: 1272, desc: "Antigravity CLI: SSH Headless mode (agy -p)" },
  { name: "10_morph_cli_to_sdk.jpg", frame: 1344, desc: "MORPH MIDPOINT: Terminal CLI -> Python SDK Morph" },
  { name: "11_sdk_python_code.jpg", frame: 1420, desc: "Antigravity SDK: agent_pipeline.py + pip install" },
  { name: "12_sdk_pipeline_diagram.jpg", frame: 1580, desc: "Antigravity SDK: Diagram Auth -> Policy -> Pipeline" },
  { name: "13_matrix_4_surfaces.jpg", frame: 1790, desc: "Ringkasan: Matriks 4 baris + folder .agents/" },
  { name: "14_cta_spotlight_desktop.jpg", frame: 1968, desc: "CTA Desktop (tanpa TH): Spotlight 4 ikon + tombol komentar" },
];

const REMOTION_BIN = path.join(REMOTION_DIR, "node_modules", ".bin", "remotion.cmd");
const bundleDir = path.join(ROOT, "build", "remotion-bundle");
fs.mkdirSync(bundleDir, { recursive: true });

console.log("1/2 Bundling Remotion project once...");
const bundleRes = spawnSync(
  REMOTION_BIN,
  ["bundle", "src/index.ts", "--out-dir", bundleDir],
  { cwd: REMOTION_DIR, stdio: "inherit", shell: true }
);
if (bundleRes.status !== 0) process.exit(bundleRes.status ?? 1);

console.log(`\n2/2 Exporting ${shots.length} storyboard stills (NO MP4, NO audio)...`);
for (const shot of shots) {
  const outPath = path.join(OUT_DIR, shot.name);
  console.log(`  -> ${shot.name} (frame ${shot.frame}) · ${shot.desc}`);
  const r = spawnSync(
    REMOTION_BIN,
    [
      "still",
      bundleDir,
      "AntigravitySurfaces",
      outPath,
      `--frame=${shot.frame}`,
      "--image-format=jpeg",
      "--jpeg-quality=90",
      "--gl=angle",
    ],
    { cwd: REMOTION_DIR, stdio: "inherit", shell: true }
  );
  if (r.status !== 0) {
    console.error(`FAILED on ${shot.name}`);
    process.exit(r.status ?? 1);
  }
}

console.log(`\nDone! ${shots.length} stills saved in ${OUT_DIR}`);
