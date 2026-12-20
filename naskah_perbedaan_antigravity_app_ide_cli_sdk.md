# Naskah — Perbedaan Antigravity App, IDE, CLI, dan SDK (Full Desktop, Tanpa Talking Head)

## Brief Naskah

* **Topik:** Perbedaan empat cara utama memakai Google Antigravity — **App** (desktop), **IDE** (beserta ekstensinya), **CLI (`agy`)**, dan **SDK (`google-antigravity` untuk Python)**.
* **Format Visual:** **100% Desktop macOS di Remotion (tanpa Talking Head)** dengan **transisi *continuous morph*** — satu jendela utama berubah mulus mengikuti tema: *Dock Genie Launch* → **App** (terang + *rainbow glow*) → **morph warna & tema** ke **IDE** (gelap + *Agent Panel* pelangi) → **Bridge *split-to-terminal*** → **CLI** (terminal + piksel pelangi `"A"`) → **morph *stdout* ke konsol bawah** **SDK** (Python) → **fan-out** ke Matriks 4 baris → **Spotlight CTA** di desktop.
* **Pesan Inti (1 kalimat):** Keempatnya memakai ekosistem agent AI yang sama, bedanya ada di tempat kamu bekerja: **App** sebagai pusat komando desktop lintas proyek, **IDE** untuk ngoding visual di editor, **CLI** untuk kerja cepat di terminal dan *headless*, serta **SDK** untuk menanamkan mesin agent ke dalam kode dan otomasi Python sendiri.
* **Durasi Target:** **~85 detik** (**256 kata**), **8 chunk VO** (tanpa segmen kamera). Nol emoji di teks layar maupun aset visual.
* **Catatan Pipeline Audio/VO:** Setiap chunk siap untuk TTS tanpa tanda seru (`!`) di awal kalimat.
  * *Catatan pengucapan TTS:* `App` ("ep"), `IDE` ("ai-di-i"), `CLI` ("si-el-ai"), `SDK` ("es-di-kei"), `agy` (cek saat render TTS), `MCP` ("em-si-pi"), `Ctrl I` ("kontrol ai"), `SSH` ("es-es-ha").
* **Catatan Akurasi Fakta:**
  * **Antigravity App** (sebelumnya *Antigravity 2.0*) adalah aplikasi desktop Electron untuk mengelola dan memantau agent secara paralel lintas proyek di luar IDE — dilengkapi sidebar proyek, *scheduled tasks*, manajemen *plugins / skills / MCP servers*, panel samping browser bawaan, serta pengaturan *permissions / sandbox*.
  * **Standalone Antigravity IDE** menyediakan *Tab / Supercomplete*, *Tab to Jump*, *Inline Command* (`Ctrl+I` / `⌘+I`), dan panel agent untuk **akun Google personal**. Pengguna Google Workspace, Team, PAYG, atau Gemini Enterprise menggunakan **Antigravity App**, **CLI**, atau **IDE Extensions** (VS Code, JetBrains, Android Studio, Visual Studio, Zed, Xcode, Eclipse).
  * **App**, **IDE Extensions**, dan **CLI** memakai autentikasi lokal bersama dan membaca konfigurasi `.agents/`, sedangkan **SDK** (`pip install google-antigravity`, Python 3.10+) mengatur autentikasi (`GEMINI_API_KEY`, ADC/Vertex/Gemini Enterprise, atau model lokal), *tools*, dan *policy* secara eksplisit di dalam kode (dengan opsi memakai ulang *skills* bersama).

---

## Alur Naskah per Segmen (Semua VO)

| id | key | peran | tipe & kata | narasi (dengan tag) | transisi masuk / morph utama | +/-detik |
|---:|---|---|---|---|---|---:|
| 1 | `hook_empat_versi` | Hook | VO · 31 kata | `[curious]` Pernah bingung nggak, pas buka dokumentasi Google Antigravity, kok ada App, IDE, CLI, sampai SDK? `[pause]` Semuanya sama-sama agent AI, terus bedanya di mana? Salah pilih, alur kerjamu malah jadi ribet sendiri. | 4 kartu launcher muncul di desktop macOS dengan efek *spring* & logo asli. | 11s |
| 2 | `antigravity_app` | Penjelasan 1 (App Desktop) | VO · 38 kata | `[warm]` Pertama, Antigravity App. Ini aplikasi desktop kayak pusat komando di luar editor kode. `[pause]` Cocok buat jalanin beberapa agent paralel lintas proyek, ngatur jadwal tugas otomatis, kelola plugin dan MCP, sampai pantau hasil dan browser bawaan dari satu tempat. | **Dock Genie Launch** dari ikon Antigravity App → jendela terang *frosted* + *rainbow ambient glow*. Di tengah scene *cross-slide* ke Subagents & Scheduled Tasks. | 13s |
| 3 | `antigravity_ide` | Penjelasan 2 (IDE & Extensions) | VO · 38 kata | `[warm]` Kedua, Antigravity IDE. Ini editor kode visual buat kamu yang ngoding langsung di depan file. `[pause]` Ada autocomplete Tab dan Supercomplete, perintah blok Ctrl I, plus review diff visual. Kalau betah di VS Code atau JetBrains, ada juga ekstensinya. | **Continuous Theme Morph:** jendela terang berubah mulus menjadi gelap (IDE), *rainbow glow* App menyusut menjadi bingkai pelangi *Agent Panel*. Di akhir muncul sheet *Official Extensions*. | 13s |
| 4 | `bridge_visual_ke_ringan` | Bridge Transisi (Desktop) | VO · 21 kata | `[warm]` Nah, App dan IDE itu buat kerja visual. Dua sisanya ini dipakai pas kamu butuh yang lebih ringan atau full otomatis. | **Split-to-Terminal Morph:** kartu visual `APP & IDE` melipat ke atas/kiri lalu *morph* menjadi bar prompt `>_ TERMINAL` & `<> KODE`. | 6s |
| 5 | `antigravity_cli` | Penjelasan 3 (CLI / `agy`) | VO · 38 kata | `[serious]` Ketiga, Antigravity CLI lewat perintah agy di terminal. `[pause]` Jauh lebih enteng buat kerja cepat di shell atau server remote tanpa tampilan berat. Bisa mode interaktif pakai perintah slash, atau mode headless satu kali jalan lewat flag minus p. | **Prompt Zoom Morph:** bar `>_` membesar menjadi jendela Terminal macOS penuh dengan logo piksel pelangi `"A"` & diff Go → slide tab ke `ssh prod-server` (`agy -p`). | 13s |
| 6 | `antigravity_sdk` | Penjelasan 4 (SDK Python) | VO · 39 kata | `[excited]` Keempat, Antigravity SDK lewat library Python google-antigravity. `[pause]` Ini bukan aplikasi buat diajak ngobrol di layar, tapi mesin agent yang kamu tanam ke kode sendiri. Jadi kamu atur kunci API, izin tools, sampai alur multi-agent otomatis di skrip atau pipeline. | **Console Dock Morph:** output Terminal turun mengecil menjadi konsol bawah `agent_pipeline.py` sementara bagian atas *morph* jadi kode Python → lanjut ke diagram 3 blok pipeline. | 13s |
| 7 | `panduan_pilih` | Ringkasan Cara Memilih | VO · 34 kata | `[warm]` Biar gampang milih: mau atur banyak agent lintas proyek, buka App. Mau ngoding langsung di editor, pakai IDE. `[pause]` Mau sat-set di terminal atau SSH, pakai CLI. Mau tanam agent ke aplikasi sendiri, pakai SDK. | **Fan-Out Morph:** jendela SDK mengecil dan mekar menjadi 4 kartu matriks berjajar vertikal + pill `.agents/`. | 10s |
| 8 | `cta_desktop` | Penutup & CTA (Desktop) | VO · 17 kata | `[warm]` Kalau kerjaanmu sekarang paling cocok pakai yang mana: App, IDE, CLI, atau SDK? Tulis di komentar ya. | **Spotlight Launcher CTA:** 4 ikon asli mengambang di tengah desktop macOS + kartu CTA bersih *Tulis di komentar*. | 6s |

* **Total Estimasi:** **256 kata** · **~85 detik** (100% animasi desktop macOS, tanpa Talking Head).

---

## Teks Bersih Siap Copy (Semua VO)

1. **VO Chunk 1 (31 kata):**
   `Pernah bingung nggak, pas buka dokumentasi Google Antigravity, kok ada App, IDE, CLI, sampai SDK? Semuanya sama-sama agent AI, terus bedanya di mana? Salah pilih, alur kerjamu malah jadi ribet sendiri.`
2. **VO Chunk 2 (38 kata):**
   `Pertama, Antigravity App. Ini aplikasi desktop kayak pusat komando di luar editor kode. Cocok buat jalanin beberapa agent paralel lintas proyek, ngatur jadwal tugas otomatis, kelola plugin dan MCP, sampai pantau hasil dan browser bawaan dari satu tempat.`
3. **VO Chunk 3 (38 kata):**
   `Kedua, Antigravity IDE. Ini editor kode visual buat kamu yang ngoding langsung di depan file. Ada autocomplete Tab dan Supercomplete, perintah blok Ctrl I, plus review diff visual. Kalau betah di VS Code atau JetBrains, ada juga ekstensinya.`
4. **VO Chunk 4 — Bridge (21 kata):**
   `Nah, App dan IDE itu buat kerja visual. Dua sisanya ini dipakai pas kamu butuh yang lebih ringan atau full otomatis.`
5. **VO Chunk 5 (38 kata):**
   `Ketiga, Antigravity CLI lewat perintah agy di terminal. Jauh lebih enteng buat kerja cepat di shell atau server remote tanpa tampilan berat. Bisa mode interaktif pakai perintah slash, atau mode headless satu kali jalan lewat flag minus p.`
6. **VO Chunk 6 (39 kata):**
   `Keempat, Antigravity SDK lewat library Python google-antigravity. Ini bukan aplikasi buat diajak ngobrol di layar, tapi mesin agent yang kamu tanam ke kode sendiri. Jadi kamu atur kunci API, izin tools, sampai alur multi-agent otomatis di skrip atau pipeline.`
7. **VO Chunk 7 (34 kata):**
   `Biar gampang milih: mau atur banyak agent lintas proyek, buka App. Mau ngoding langsung di editor, pakai IDE. Mau sat-set di terminal atau SSH, pakai CLI. Mau tanam agent ke aplikasi sendiri, pakai SDK.`
8. **VO Chunk 8 — CTA (17 kata):**
   `Kalau kerjaanmu sekarang paling cocok pakai yang mana: App, IDE, CLI, atau SDK? Tulis di komentar ya.`

---

## Ringkasan Matriks Perbandingan

| Aspek | Antigravity App | Antigravity IDE (& Extensions) | Antigravity CLI (`agy`) | Antigravity SDK (Python) |
|---|---|---|---|---|
| **Lingkungan utama** | Aplikasi desktop (*command center* di luar IDE) | Editor kode visual (standalone / VS Code, JetBrains, dll.) | Terminal / shell / server remote | Kode Python, skrip, & pipeline otomatis |
| **Cara interaksi** | Chat canvas, `@mentions`, *scheduled tasks*, panel browser & artifacts | Autocomplete Tab, `Ctrl+I`, panel agent, *diff* visual | TUI interaktif (slash command) atau *headless* (`agy -p`) | API asinkron (`async with Agent(config)`) |
| **Autentikasi** | Login lokal bersama (personal, Workspace, Enterprise) | Login lokal bersama (standalone khusus akun personal; ekstensi juga mendukung akun bisnis) | Login lokal bersama (personal, Workspace, Enterprise) | Eksplisit di kode (API key, ADC/Vertex, model lokal) |
| **Konfigurasi** | UI *Settings* global & per-proyek, *Plugins*, *MCP* | Otomatis baca `.agents/` & pengaturan editor | Baca `.agents/` & `~/.gemini/antigravity-cli/settings.json` | Diatur di kode (`LocalAgentConfig`, *policy*, *tools*) |
| **Cocok untuk** | Orkestrasi banyak agent paralel lintas proyek | *Pair programming* & review *diff* langsung di file | Kerja cepat di terminal, SSH, CI, & *one-off prompt* | Membangun aplikasi/otomasi yang memanggil agent |

---

## Draft Caption Instagram

> Buka dokumentasi Google Antigravity terus bingung lihat ada App, IDE, CLI, dan SDK? Padahal keempatnya punya peran yang jelas banget:
>
> 1. Antigravity App: Aplikasi desktop sebagai pusat komando di luar editor kode — cocok buat orkestrasi banyak agent paralel lintas proyek, jadwal tugas otomatis, kelola plugin/MCP, sampai pantau hasil dari satu layar.
> 2. Antigravity IDE (dan Ekstensi): Buat kamu yang suka ngoding visual, review diff langsung di file, dan pakai autocomplete Tab atau panel agent di editor (ada juga ekstensi untuk VS Code, JetBrains, Zed, Xcode, dll.).
> 3. Antigravity CLI (`agy`): Ringan, langsung di terminal atau server remote. Bisa mode interaktif pakai perintah slash, atau mode headless sekali jalan lewat `agy -p`.
> 4. Antigravity SDK (`google-antigravity`): Library Python untuk menanamkan mesin agent langsung ke dalam aplikasi, skrip, atau pipeline otomatis buatanmu sendiri — lengkap dengan kontrol API key, tools, dan policy lewat kode.
>
> Kalau kerjaanmu sekarang paling cocok pakai yang mana: App, IDE, CLI, atau SDK? Tulis di bawah ya.
>
> #googleantigravity #aicoding #developerindonesia #programming #python #cli #ide #sdk #teknologi #belajarprogramming

---

## Data dan Sumber

* **Dokumentasi resmi Google Antigravity** (`antigravity.google`): *Choosing a surface*, *Feature overview*, *Antigravity App*, *IDE Extensions*, *CLI Reference* (`agy`, mode `-p` / `--print`, `~/.gemini/antigravity-cli/settings.json`), serta *SDK Overview & Quickstart*.
* **Antigravity IDE & Extensions** (`antigravity.google/docs/ide/extensions`): Standalone AI-first IDE berbasis VS Code (*Tab / Supercomplete*, *Tab to Jump*, `Ctrl+I` / `⌘+I`, *Sidebar Chat & Agent*, *Inline Diffs*), plus ekstensi resmi untuk VS Code, JetBrains, Android Studio, Visual Studio, Zed, Xcode, dan Eclipse.
* **Repositori Publik Python SDK:** `google-antigravity/antigravity-sdk-python` (paket PyPI `google-antigravity`, Python 3.10+, async context manager `Agent(config)`, dukungan Gemini API / Vertex / Gemini Enterprise / model lokal).
