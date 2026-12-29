# AGENTS.md — Instruksi AI Coding Agent (First Step)

File ini dipakai oleh **Google Antigravity** (atau AI coding agent lain) agar langsung memahami struktur, aturan desain, dan arah pengembangan repositori **First Step**.

## Ringkasan Proyek

**First Step** adalah *All-in-One Life & Project Tracker* berbasis **React + Vite + Tailwind CSS** yang terintegrasi dengan **AI Copilot** di dalam aplikasi dan menggunakan **Bruno** (`.bru`) untuk pengujian dan dokumentasi REST API.

## Prinsip & Aturan Pengembangan

1. **Bahasa & UI**:
   - Seluruh label antarmuka dan dokumentasi ditulis dalam **Bahasa Indonesia** yang natural.
   - Pertahankan tema **dark mode minimalis** (`bg-slate-950`, kartu `bg-slate-900/90`, border `border-slate-800`, aksen `emerald` dan `cyan`, sudut membulat `rounded-2xl`).
   - Pastikan tampilan selalu **responsif** di desktop maupun mobile.
2. **Arsitektur Frontend**:
   - Saat memecah `src/App.jsx`, pisahkan ke:
     - `src/components/` (`Sidebar`, `Header`, `AiDrawer`, `QuickCaptureModal`, `PriorityBadge`, `StatusBadge`)
     - `src/pages/` (`Dashboard`, `AiCopilot`, `Tasks`, `Habits`, `Projects`, `Goals`, `Finance`, `Vault`)
     - `src/hooks/useTrackerState.js` (state + `localStorage` fallback)
     - `src/api/client.js` (Axios/Fetch wrapper ke backend)
3. **Kontrak API & Bruno**:
   - Setiap perubahan path, method, atau payload JSON di backend **wajib** disinkronkan dengan file `.bru` di folder `bruno/` dan tabel endpoint di `DESIGN.md`.
   - Prefix seluruh endpoint API: `/api/v1`.
4. **Keamanan & AI Integration**:
   - **Jangan pernah** menaruh API key LLM (`GEMINI_API_KEY`, dll.) di kode frontend (`src/`). Semua panggilan LLM harus melewati backend (`POST /api/v1/ai/agent`).
   - Pertahankan pola **konfirmasi pengguna**: setiap aksi AI yang membuat/mengubah data (`applyBlueprint`, `applySingleTask`) harus tampil sebagai saran tombol di UI, bukan mengubah database diam-diam.
   - Jangan commit `.env`, `node_modules/`, atau `dist/`.
5. **Verifikasi Sebelum Selesai**:
   - Setelah perubahan signifikan, jalankan `npm run build` dan pastikan tidak ada error.
