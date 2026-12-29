# Rancangan Sistem & Arsitektur — First Step

Dokumen ini menjelaskan arsitektur teknis **First Step**, sebuah *All-in-One Life & Project Tracker* berbasis **React**, **Bruno** (API client ramah Git), dan **AI Copilot** yang terintegrasi langsung ke dalam workflow harian pengguna.

## 1. Tujuan & Konsep Inti

**First Step** membantu pengguna mengubah ide atau target besar menjadi langkah nyata yang terukur. Alih-alih sekadar menjadi aplikasi *to-do list*, setiap modul di dalamnya saling terhubung:

- **Masa Depan (Goals)** → dipecah menjadi **Project**
- **Project** → dipecah menjadi **Tugas** (bisa otomatis dibuat lewat **AI Copilot Blueprint**)
- **Tugas** → dikerjakan dengan **Focus Timer (Pomodoro)** di halaman **Keseharian**
- **Keseharian** → membangun konsistensi melalui **Habit**, **Mood**, dan **Jurnal**
- **Keuangan & Vault** → mendukung aspek finansial dan penyimpanan *insight*/referensi dari AI

## 2. Arsitektur Sistem

```mermaid
flowchart LR
    UI["React + Vite + Tailwind\n(Frontend First Step)"]
    API["REST API Backend\n(Express / Hono / Supabase)"]
    DB[("PostgreSQL Database")]
    LLM["AI Copilot Orchestrator\n(Gemini API / Tool Calling)"]
    Bruno["Bruno API Client\n(bruno/*.bru)"]

    UI -->|HTTPS JSON| API
    Bruno -.->|Testing & Docs| API
    API --> DB
    API -->|Prompt + Tracker Context| LLM
    LLM -->|Reply + Blueprint JSON| API
```

Pemisahan antara frontend, backend, dan orchestrator AI memastikan kunci API (`GEMINI_API_KEY`) tetap aman di sisi server.

## 3. Desain Database (ERD)

```mermaid
erDiagram
    GOALS ||--o{ PROJECTS : "diturunkan menjadi"
    PROJECTS ||--o{ TASKS : "berisi"
    HABITS ||--o{ HABIT_LOGS : "dicatat pada"

    GOALS {
        uuid id PK
        string title
        string area "Karier | Belajar | Finansial | Kesehatan"
        string horizon "Q1 2027 | 2027 | 3-5 Tahun"
        int progress "0-100"
        text note
        timestamp created_at
    }

    PROJECTS {
        uuid id PK
        uuid goal_id FK
        string name
        string status "Perencanaan | Berjalan | Selesai"
        date deadline
        text description
        timestamp created_at
    }

    TASKS {
        uuid id PK
        uuid project_id FK
        string title
        string priority "Tinggi | Sedang | Rendah"
        string status "Belum | Proses | Selesai"
        string category
        date due_date
        timestamp created_at
    }

    HABITS {
        uuid id PK
        string name
        int current_streak
        timestamp created_at
    }

    HABIT_LOGS {
        uuid id PK
        uuid habit_id FK
        date log_date
        boolean completed
    }

    DAILY_JOURNALS {
        uuid id PK
        date log_date
        string mood
        text content
    }

    FINANCE_TRANSACTIONS {
        uuid id PK
        string type "masuk | keluar"
        string title
        int amount
        string category
        date tx_date
        timestamp created_at
    }

    VAULT_ITEMS {
        uuid id PK
        string type "Catatan | Bookmark"
        string title
        text content
        string tag
        timestamp created_at
    }

    AI_THREADS {
        uuid id PK
        string title
        string mode "Project Builder | Coach & Review | Tanya Bebas"
        timestamp created_at
    }

    AI_MESSAGES {
        uuid id PK
        uuid thread_id FK
        string role "user | assistant"
        text content
        json blueprint_payload
        timestamp created_at
    }
```

## 4. Spesifikasi REST API (`/api/v1`)

Seluruh endpoint mengembalikan format JSON terstruktur dan sudah memiliki file pengujian pasangannya di folder `bruno/`.

| Modul | Method | Endpoint | Fungsi |
| :--- | :--- | :--- | :--- |
| Dashboard | `GET` | `/dashboard/summary` | Ringkasan KPI harian, habit aktif, dan fokus tugas |
| Tasks | `GET` | `/tasks` | Ambil daftar tugas (`?status=`, `?priority=`, `?q=`) |
| Tasks | `POST` | `/tasks` | Tambah tugas baru |
| Tasks | `PATCH` | `/tasks/:id/status` | Ubah status (`Belum` / `Proses` / `Selesai`) |
| Tasks | `DELETE` | `/tasks/:id` | Hapus tugas |
| Habits | `GET` | `/habits` | Ambil daftar habit beserta riwayat 7 hari |
| Habits | `POST` | `/habits/:id/check` | Toggle centang habit hari ini dan hitung ulang *streak* |
| Projects | `GET` | `/projects` | Ambil daftar project dengan progres otomatis |
| Projects | `POST` | `/projects` | Buat project baru |
| Goals | `GET` | `/goals` | Ambil daftar target jangka panjang |
| Goals | `PATCH` | `/goals/:id` | Perbarui progres atau catatan target |
| Finance | `GET` | `/finance` | Daftar transaksi dan ringkasan saldo |
| Finance | `POST` | `/finance` | Catat pemasukan atau pengeluaran baru |
| Vault | `GET` | `/vault` | Ambil daftar catatan, bookmark, dan *insight* AI |
| AI Copilot | `POST` | `/ai/agent` | Kirim prompt pengguna & konteks tracker, terima jawaban + blueprint |

## 5. Desain AI Copilot & Blueprint Generator

```mermaid
sequenceDiagram
    participant U as Pengguna
    participant R as React UI (First Step)
    participant B as Backend API
    participant L as LLM (AI Copilot)

    U->>R: "Langkah-langkah membuat website portofolio"
    R->>B: POST /api/v1/ai/agent
    B->>B: Ambil ringkasan goals, projects, tasks, habits
    B->>L: Kirim prompt + konteks + skema JSON blueprint
    L-->>B: Teks panduan + blueprint { projectName, tasks[] }
    B-->>R: Response JSON
    R-->>U: Tampilkan panduan + tombol "+ Buat Project & Tugas"
    U->>R: Klik tombol konfirmasi
    R->>B: POST /api/v1/projects & POST /api/v1/tasks
```

### Guardrails Keamanan

1. Kunci API LLM disimpan hanya di environment variable server (`.env`).
2. Semua aksi AI yang menulis atau menghapus data wajib melalui klik konfirmasi dari pengguna.
3. Simpan riwayat jawaban penting secara eksplisit melalui tombol **Simpan ke Vault**.

## 6. Standar Desain UI/UX

- **Palet Warna**: Latar utama `slate-950`, permukaan kartu `slate-900/90`, border `slate-800`, aksen utama `emerald-400/500`, aksen AI `cyan-400/500`, indikator prioritas tinggi `rose-400` dan sedang `amber-400`.
- **Responsivitas**: Sidebar tetap di desktop, drawer menu di mobile, serta panel **AI Copilot Cepat** (*slide-over drawer*) yang dapat dibuka dari semua halaman.

## 7. Roadmap

1. **Tahap 1 — Prototipe Frontend**: Selesai (`src/App.jsx` dengan penyimpanan `localStorage` dan simulasi AI Copilot).
2. **Tahap 2 — Backend & Koleksi Bruno**: Bangun API server (`server/` atau Supabase), hubungkan `src/api/client.js`, dan verifikasi via Bruno.
3. **Tahap 3 — AI Copilot Live**: Ganti fungsi `buildAiReply()` dengan panggilan ke endpoint `POST /api/v1/ai/agent`.
