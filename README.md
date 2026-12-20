# Google Antigravity — Perbedaan App, IDE, CLI, dan SDK

Proyek Reels vertikal (`1080×1920`, `24 fps`) berbasis **Remotion** dengan tampilan **desktop macOS** berkelanjutan dan transisi *continuous morph* — membahas empat *surface* resmi Google Antigravity: **App**, **IDE (& Extensions)**, **CLI (`agy`)**, dan **SDK (`google-antigravity` Python)**.

> Catatan repositori: sesuai kebutuhan penyimpanan, file **audio** (`*.wav`) dan **video render** (`*.mp4`) dikecualikan lewat `.gitignore`. Seluruh kode sumber Remotion, naskah, storyboard, caption IG, logo resmi, referensi UI, thumbnail, dan frame QA tetap disertakan.

## Isi utama
- `naskah_perbedaan_antigravity_app_ide_cli_sdk.md` — Naskah lengkap (full VO, tanpa Talking Head)
- `storyboard.md` — Peta 14 frame storyboard & spesifikasi transisi *morph*
- `caption-ig.txt` — Caption Instagram siap posting
- `thumbnail-ig.jpg` — Cover Reels (`1080×1920`, *center-safe* untuk grid `4:5` & `3:4`)
- `scenes.json` — Konfigurasi teks segmen untuk TTS
- `storyboard-stills.mjs` — Script ekspor ulang 14 frame storyboard JPEG
- `remotion-video/` — Kode sumber Remotion (`src/`, `public/logos/`, `out/stills/`)
- `ref-assets/` — Referensi UI resmi dari `antigravity.google`
- `build/vo_timings.json`, `build/qa-frames/`, `build/qa-final-audio/` — Timing VO & gambar hasil QA
- `tools/` — Script pipeline VO (`gemini-4-live`, *Rasalgethi*), DSP post-processing, dan generator SFX

## Menjalankan preview & render
```powershell
cd remotion-video
npm install     # jika node_modules belum tersedia
npm run dev     # preview interaktif di Remotion Studio
npm run stills  # ekspor ulang 14 frame storyboard
```

Untuk menghasilkan ulang audio VO & SFX sebelum render MP4 penuh:
```powershell
python tools/make_sfx.py
node tools/tts_antigravity.mjs   # membutuhkan GEMINI_API_KEY di .env.local
```
