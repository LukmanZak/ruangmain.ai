# Storyboard Visual — Perbedaan Antigravity App, IDE, CLI, dan SDK (100% macOS Desktop + Morph Transitions)

> Mode: **Storyboard Remotion (tanpa Talking Head, tanpa audio dulu)**. Semua frame dirender langsung dari komposisi Remotion `AntigravitySurfaces` (`1080×1920`, `24 fps`, total `2040` frame / `85s`) di `remotion-video/out/stills/`.

## Konsep Visual & Transisi Morph
* **100% macOS Desktop Berkelanjutan:** Satu shell desktop (Menu Bar atas + wallpaper *midnight Sequoia* + Dock kaca buram bawah) tetap hidup dari detik `0` sampai `85`. Tidak ada potongan ke kamera / Talking Head.
* **Transisi Continuous Morph (`MORPH_FRAMES = 24` / `1.0s`):**
  * **App → IDE:** Jendela terang *frosted* (`#EFEFEF`) berubah warna mulus menjadi editor gelap (`#14171D`) disertai *rainbow energy ribbon* yang menyapu layar.
  * **IDE → Bridge → CLI:** Kartu visual `App & IDE` surut ke atas, muncul konektor bercahaya, lalu dua kartu `CLI & SDK` naik sebelum `>_` mengembang menjadi jendela Terminal penuh.
  * **CLI → SDK:** Jendela Terminal (`#20242C`) bermetamorfosis mulus menjadi jendela Python SDK (`#111827`).
  * **SDK → Matrix → CTA:** Jendela terurai menjadi matriks 4 baris, lalu menguncup ke *Spotlight Launcher CTA* di desktop.
* **Zona Aman Caption:** `y = 1480` (di atas Dock, di bawah jendela utama), **nol emoji** di seluruh UI/teks layar.

---

## Daftar 14 Frame Storyboard

| # | File Still | Frame | Detik | Scene / Transisi | Isi Visual Utama |
|---:|---|---:|---:|---|---|
| 01 | `01_hook_desktop_4apps.jpg` | `72` | 3.0s | Hook | Desktop macOS + 4 kartu launcher (`App`, `IDE`, `CLI`, `SDK`) dengan logo asli. |
| 02 | `02_app_new_chat.jpg` | `336` | 14.0s | Antigravity App | Jendela desktop light frosted dengan *rainbow ambient glow*, sidebar, `new-project ▾`, `Gemini 4 Neon ▾`, popover `Local / New Worktree`. |
| 03 | `03_app_subagents_scheduled.jpg` | `492` | 20.5s | Antigravity App | *Parallel subagents* + kartu `Scheduled Tasks` dengan toggle biru aktif. |
| 04 | `04_morph_app_to_ide.jpg` | `576` | 24.0s | **Morph App → IDE** | Midpoint transisi: jendela berubah tema terang → gelap + badge `MORPH: APP -> IDE` + pita energi pelangi. |
| 05 | `05_ide_editor_diff.jpg` | `660` | 27.5s | Antigravity IDE | Editor gelap VS Code (`src/auth.ts`), *inline diff*, `Tab Supercomplete`, `Ctrl + I`, Explorer `.AGENTS`, mini Terminal, dan *Agent Panel* berbingkai pelangi. |
| 06 | `06_ide_extensions_strip.jpg` | `816` | 34.0s | Antigravity IDE | Sheet *Official IDE Extensions* dengan logo SVG asli: VS Code, JetBrains, Android Studio, Xcode, Visual Studio + Zed & Eclipse. |
| 07 | `07_bridge_split_to_terminal.jpg` | `960` | 40.0s | **Bridge Desktop** | Pengganti Talking Head 1: `App & IDE` (visual) surut di atas, konektor kuning menghubungkan ke kartu `CLI` & `SDK` di bawah. |
| 08 | `08_cli_interactive_tui.jpg` | `1120` | 46.7s | Antigravity CLI | Terminal macOS (`zsh`) mengikuti `cli-hero.png`: logo piksel pelangi `"A"`, diff Go berindentasi rapi, dan slash commands. |
| 09 | `09_cli_headless_ssh.jpg` | `1272` | 53.0s | Antigravity CLI | Sesi `ssh prod-server` menjalankan `agy -p`, output `[stdout]`, `settings.json`, dan `--output-format json`. |
| 10 | `10_morph_cli_to_sdk.jpg` | `1344` | 56.0s | **Morph CLI → SDK** | Midpoint transisi: Terminal `#20242C` bermetamorfosis ke Python SDK `#111827` + badge `MORPH: CLI -> SDK` + pita cyan. |
| 11 | `11_sdk_python_code.jpg` | `1420` | 59.2s | Antigravity SDK | `agent_pipeline.py` lengkap (`asyncio.run(main())`), `pip install google-antigravity`, logo Python & Antigravity, output `localharness`. |
| 12 | `12_sdk_pipeline_diagram.jpg` | `1580` | 65.8s | Antigravity SDK | Diagram 3 blok: `01 Auth & Model Backend` → `02 Policy & Custom Tools` → `03 Pipeline Otomatis`. |
| 13 | `13_matrix_4_surfaces.jpg` | `1790` | 74.6s | Ringkasan | Matriks 4 baris kaca buram lengkap dengan ikon asli + pill folder `.agents/`. |
| 14 | `14_cta_spotlight_desktop.jpg` | `1968` | 82.0s | **CTA Desktop** | Pengganti Talking Head 2: kartu *Spotlight* dengan 4 ikon asli + tombol *Tulis pilihanmu di komentar*. |
