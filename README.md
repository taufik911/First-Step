# First Step

![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=0B0F17)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3+-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Bruno](https://img.shields.io/badge/API_Client-Bruno-F4AA41?style=flat-square)
![AI Copilot](https://img.shields.io/badge/AI-Integrated_Copilot-8B5CF6?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-34D399?style=flat-square)

**First Step** adalah *All-in-One Life & Project Tracker* berbasis **React** dengan **AI Copilot** yang menyatu langsung di dalam aplikasi. Dirancang untuk membantumu mengubah ide atau target besar (misalnya membuat website portofolio, belajar skill baru, atau mengelola proyek kuliah/kerja) menjadi langkah nyata—lengkap dengan pelacakan tugas harian, kebiasaan, target masa depan, keuangan singkat, catatan, dan pengujian API menggunakan **Bruno**.

> Status saat ini: **MVP Frontend & Prototipe Interaktif siap jalan** (`localStorage`), lengkap dengan `DESIGN.md`, `AGENTS.md` (untuk **Google Antigravity**), dan koleksi starter **Bruno** (`.bru`).

## Latar Belakang & Tujuan

Banyak aplikasi tracker terpisah-pisah: daftar tugas di satu tempat, ide project di aplikasi lain, dan tanya jawab AI di tab browser berbeda. **First Step** menyatukan semuanya dalam satu *workspace dark mode* yang bersih:

- Mulai dari **tanya ke AI di dalam web** (misalnya: *"Langkah-langkah membuat website portofolio"*).
- AI menyusun panduan beserta **Blueprint Siap Pakai**.
- Sekali klik, **Project dan seluruh daftar Tugasnya** langsung masuk ke trackermu.
- Pantau progres harian lewat **Dashboard**, **Kanban Board**, **Habit Streak**, **Focus Timer**, **Keuangan**, dan **Vault**.

## Fitur Lengkap

| Modul | Fitur Utama |
| :--- | :--- |
| **Dashboard** | *AI Daily Briefing*, 4 kartu KPI (Tugas, Habit, Rata-rata Goal, Saldo), grafik aktivitas mingguan (`Recharts`), checklist habit cepat, dan fokus tugas berikutnya |
| **AI Copilot (Full Tab & Drawer)** | Bisa dibuka dari halaman mana saja via tombol **Tanya AI**; mendukung *multi-thread chat*, pilihan mode (*Project Builder*, *Coach & Review*, *Tanya Bebas*), **Blueprint Generator 1-klik** (buat Project + banyak Tugas sekaligus), *quick prompts*, dan tombol **Simpan ke Vault** |
| **Tugas (List & Kanban)** | CRUD tugas lengkap, siklus status (*Belum → Proses → Selesai*), filter status & prioritas, pencarian, serta toggle tampilan **List View** dan **Kanban Board** |
| **Keseharian** | *Habit tracker* dengan penghitung *streak* & grid riwayat 7 hari, tambah/hapus habit, **Focus Timer Pomodoro (25/5 menit)**, pemilih *mood*, dan jurnal harian |
| **Project** | Kartu project yang terhubung ke *Goal*, persentase progres otomatis dari jumlah tugas selesai, serta tombol **Minta AI Rancang Langkah** di tiap project |
| **Masa Depan (Goals)** | Target jangka menengah–panjang per area (*Karier, Belajar, Finansial, Kesehatan*), horizon waktu, *progress slider*, dan tombol **Pecah target ini dengan AI** |
| **Keuangan** | Pencatatan pemasukan dan pengeluaran sederhana dengan ringkasan total masuk, keluar, dan saldo bersih |
| **Vault** | Tempat menyimpan catatan cepat, *bookmark* URL, dan *insight* hasil diskusi dengan AI lengkap dengan fitur pencarian |
| **Quick Capture** | Modal **Catat Cepat** di header atas untuk menambahkan tugas, habit, atau catatan dari halaman mana pun |

## Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS 3, Lucide React, Recharts
- **API Client & Docs**: Bruno (format file teks `.bru` yang ramah Git)
- **Backend (Tahap 2)**: Node.js (Express/Hono) atau Supabase + PostgreSQL
- **AI Engine (Tahap 3)**: Gemini API / LLM API via backend dengan skema *structured output* & konfirmasi pengguna
- **AI Coding Workflow**: Google Antigravity (`AGENTS.md`)

## Arsitektur Sistem

```mermaid
flowchart LR
    UI["React + Vite + Tailwind\n(Frontend First Step)"]
    API["REST API Server\n(Node.js / Supabase)"]
    DB[("PostgreSQL")]
    AI["AI Copilot Service\n(Gemini API / Tool Calling)"]
    Bruno["Bruno API Client\n(bruno/*.bru)"]

    UI -->|HTTPS JSON| API
    Bruno -.->|Testing & Docs| API
    API --> DB
    API -->|Prompt + Tracker Context| AI
    AI -->|Reply + Blueprint JSON| API
```

Rancangan detail database (ERD), *sequence diagram* AI Copilot, dan spesifikasi kontrak endpoint tersedia di [DESIGN.md](DESIGN.md).

## Struktur Folder Repository

```text
first-step/
├── public/
├── src/
│   ├── App.jsx                   # Aplikasi utama First Step (React + Tailwind)
│   ├── main.jsx                  # Entry point Vite React
│   └── index.css                 # Direktif Tailwind CSS & gaya dasar
├── bruno/                        # Koleksi pengujian REST API Bruno (.bru)
│   ├── bruno.json
│   ├── environments/
│   │   └── local.bru             # Variabel {{baseUrl}} & {{token}}
│   ├── dashboard/
│   │   └── get-summary.bru
│   ├── tasks/
│   │   ├── get-tasks.bru
│   │   ├── create-task.bru
│   │   ├── update-task-status.bru
│   │   └── delete-task.bru
│   ├── habits/
│   │   ├── get-habits.bru
│   │   └── check-habit.bru
│   ├── projects/
│   │   ├── get-projects.bru
│   │   └── create-project.bru
│   ├── goals/
│   │   ├── get-goals.bru
│   │   └── update-goal.bru
│   ├── finance/
│   │   ├── get-transactions.bru
│   │   └── create-transaction.bru
│   ├── vault/
│   │   └── get-vault.bru
│   └── ai/
│       └── agent-chat.bru
├── .env.example                  # Contoh konfigurasi environment
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── AGENTS.md                     # Instruksi konteks untuk Google Antigravity
├── DESIGN.md                     # Rancangan sistem, ERD, & kontrak API
└── README.md
```

## Cara Menjalankan di Lokal

### 1. Clone atau Ekstrak Project
```bash
git clone https://github.com/[GITHUB_USERNAME]/first-step.git
cd first-step
```

### 2. Install Dependensi & Jalankan Frontend
```bash
npm install
npm run dev
```
Buka URL lokal yang tampil di terminal (biasanya `http://localhost:5173`). Pada mode awal ini, seluruh data disimpan otomatis di `localStorage` browser dan AI Copilot berjalan menggunakan simulasi lokal agar langsung bisa dicoba tanpa API key.

### 3. Build Produksi
```bash
npm run build
npm run preview
```

### 4. Konfigurasi Environment (Saat Masuk Tahap Backend)
Salin `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Isi variabel berikut:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
DATABASE_URL=postgresql://user:password@localhost:5432/first_step
GEMINI_API_KEY=your_api_key_here
PORT=3000
```
> **Penting:** Jangan pernah menyimpan `GEMINI_API_KEY` di frontend (`src/`). Semua panggilan LLM harus melewati server backend.

## Panduan Testing API dengan Bruno

1. Unduh dan buka aplikasi [Bruno](https://www.usebruno.com/).
2. Klik **Open Collection**, lalu pilih folder `bruno/` di dalam repository ini.
3. Pilih environment **`local`** di pojok kanan atas (`baseUrl`: `http://localhost:3000/api/v1`).
4. Jalankan request per modul (`dashboard`, `tasks`, `habits`, `projects`, `goals`, `finance`, `vault`, `ai`).

| Modul | Method | Endpoint | File Bruno |
| :--- | :--- | :--- | :--- |
| Dashboard | `GET` | `/dashboard/summary` | `bruno/dashboard/get-summary.bru` |
| Tasks | `GET` | `/tasks` | `bruno/tasks/get-tasks.bru` |
| Tasks | `POST` | `/tasks` | `bruno/tasks/create-task.bru` |
| Tasks | `PATCH` | `/tasks/:id/status` | `bruno/tasks/update-task-status.bru` |
| Tasks | `DELETE` | `/tasks/:id` | `bruno/tasks/delete-task.bru` |
| Habits | `GET` | `/habits` | `bruno/habits/get-habits.bru` |
| Habits | `POST` | `/habits/:id/check` | `bruno/habits/check-habit.bru` |
| Projects | `GET` | `/projects` | `bruno/projects/get-projects.bru` |
| Projects | `POST` | `/projects` | `bruno/projects/create-project.bru` |
| Goals | `GET` | `/goals` | `bruno/goals/get-goals.bru` |
| Goals | `PATCH` | `/goals/:id` | `bruno/goals/update-goal.bru` |
| Finance | `GET` | `/finance` | `bruno/finance/get-transactions.bru` |
| Finance | `POST` | `/finance` | `bruno/finance/create-transaction.bru` |
| Vault | `GET` | `/vault` | `bruno/vault/get-vault.bru` |
| AI Copilot | `POST` | `/ai/agent` | `bruno/ai/agent-chat.bru` |

## Cara Lanjutkan Pengembangan di Google Antigravity

Folder proyek ini sudah menyertakan **`AGENTS.md`** agar AI agent di **Google Antigravity** langsung paham aturan arsitektur dan gaya desain **First Step**.

1. Ekstrak `first-step-starter.zip`, lalu buka folder `first-step/` di **Google Antigravity**.
2. Jalankan `npm install` dan `npm run dev` di terminal.
3. Gunakan contoh prompt bertahap ini ke AI agent di Antigravity:

**Prompt 1 — Pecah Komponen Modular**
```text
Baca AGENTS.md, README.md, dan DESIGN.md.
Pecah src/App.jsx menjadi komponen dan halaman modular (src/components/, src/pages/, src/hooks/useTrackerState.js) tanpa menghilangkan fitur atau mengubah tema dark mode. Pastikan npm run build tetap sukses.
```

**Prompt 2 — Buat Backend API & Sinkronkan Bruno**
```text
Berdasarkan DESIGN.md dan semua file .bru di folder bruno/, buatkan backend REST API di folder server/ menggunakan Node.js + Express (atau Supabase).
Sambungkan frontend lewat src/api/client.js dengan fallback jika backend belum jalan. Perbarui file .bru jika ada perubahan payload.
```

**Prompt 3 — Sambungkan AI Copilot ke LLM Asli**
```text
Implementasikan endpoint POST /api/v1/ai/agent di backend menggunakan Gemini API (ambil GEMINI_API_KEY dari .env).
Kirim ringkasan tasks, habits, projects, dan goals pengguna sebagai konteks, lalu kembalikan JSON terstruktur berisi { text, blueprint, suggestions } agar tombol "+ Buat Project & Tugas" di frontend tetap bekerja.
```

## Roadmap

- [x] Prototipe interaktif React (*dark mode*) lengkap dengan 8 modul utama
- [x] AI Copilot terintegrasi (simulasi lokal) + Blueprint Generator 1-klik
- [x] Dokumen `README.md`, `DESIGN.md` (Mermaid.js), dan `AGENTS.md`
- [x] Konfigurasi starter Vite + Tailwind + koleksi lengkap Bruno (`.bru`)
- [ ] Pemecahan `src/App.jsx` menjadi komponen & hooks modular
- [ ] Implementasi backend REST API & database (PostgreSQL / Supabase)
- [ ] Integrasi LLM live (`POST /api/v1/ai/agent`)
- [ ] Autentikasi pengguna & sinkronisasi multi-perangkat

## Kontribusi

Kontribusi dan saran fitur selalu terbuka. Silakan *fork* repository ini, buat branch baru, lalu ajukan *Pull Request*.

## Lisensi

Proyek ini menggunakan lisensi [MIT](LICENSE) — © 2026 Taufik Hidayat.
