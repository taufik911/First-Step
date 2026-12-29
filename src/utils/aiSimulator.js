import { formatRupiah } from './formatters';

/**
 * Simulasi lokal AI Copilot (tanpa API key di frontend).
 * Nanti akan digantikan panggilan ke backend POST /api/v1/ai/agent.
 */
export function buildAiReply(rawPrompt, context) {
  const {
    goals,
    tasks,
    habits,
    projects,
    completedTasksCount,
    openTasksCount,
    habitsDoneCount,
    maxStreak,
    avgGoalProgress,
    balance,
  } = context;

  const q = rawPrompt.toLowerCase();

  // 1. Portfolio blueprint
  if (q.includes('portofolio') || q.includes('portfolio') || q.includes('porto')) {
    return {
      text:
        'Ini panduan lengkap **langkah-langkah membuat Website Portofolio** yang rapi dan menarik:\n\n' +
        '1. **Tentukan tujuan & target audiens**: apakah untuk magang, kerja frontend/fullstack, atau freelance.\n' +
        '2. **Pilih 3–4 project terbaik**: tulis singkat masalah, solusi, tech stack, serta link GitHub & live demo.\n' +
        '3. **Susun struktur halaman sederhana**: Hero (nama + peran), Tentang Saya, Project Unggulan, Skill, dan Kontak.\n' +
        '4. **Desain wireframe & tema**: pilih maksimal 2 warna aksen, pastikan nyaman dibuka di HP maupun laptop.\n' +
        '5. **Bangun dengan React + Tailwind**: buat komponen modular (`Hero`, `ProjectCard`, `Contact`).\n' +
        '6. **Deploy & uji coba**: deploy ke Vercel/Netlify/GitHub Pages, cek kecepatan dan semua link.\n\n' +
        'Mau langsung saya buatkan **Project + semua daftar tugasnya** di trackermu?',
      blueprint: {
        projectName: 'Website Portofolio Pribadi',
        description: 'Portofolio React + Tailwind berisi 3 studi kasus project terbaik, halaman kontak, dan deployment live.',
        goalId: goals[0]?.id || null,
        deadline: '2027-01-31',
        tasks: [
          { title: 'Tentukan target audiens & kumpulkan 3 project terbaik', priority: 'Tinggi', due: '2026-12-30' },
          { title: 'Tulis ringkasan studi kasus tiap project (masalah, solusi, tech stack)', priority: 'Tinggi', due: '2027-01-02' },
          { title: 'Sketsa wireframe Hero, Project, About, dan Contact', priority: 'Sedang', due: '2027-01-04' },
          { title: 'Implementasi komponen React + Tailwind dark mode responsif', priority: 'Tinggi', due: '2027-01-12' },
          { title: 'Deploy ke Vercel / GitHub Pages & uji semua tautan', priority: 'Sedang', due: '2027-01-18' },
        ],
      },
      suggestions: [],
    };
  }

  // 2. React / API / Bruno learning blueprint
  if (q.includes('react') || q.includes('bruno') || q.includes('api') || q.includes('backend')) {
    return {
      text:
        'Untuk membangun aplikasi **React + REST API + Bruno** secara terstruktur:\n\n' +
        '1. **Rancang kontrak JSON & endpoint** dulu sebelum coding UI.\n' +
        '2. **Buat koleksi di folder `bruno/`** dengan file environment (`local.bru`) agar ikut tersimpan di Git.\n' +
        '3. **Tes semua CRUD di Bruno** (`GET`, `POST`, `PATCH`, `DELETE`).\n' +
        '4. **Sambungkan ke React** melalui satu modul `src/api/client.js` (Axios/Fetch) plus *loading & error state*.\n\n' +
        'Klik tombol di bawah kalau mau langsung dibuatkan blueprint tugasnya:',
      blueprint: {
        projectName: 'Belajar Full-Stack React + Bruno',
        description: 'Latihan merancang API, testing dengan Bruno (.bru), dan integrasi ke frontend React.',
        goalId: goals[1]?.id || null,
        deadline: '2027-02-01',
        tasks: [
          { title: 'Desain daftar endpoint REST API & contoh response JSON', priority: 'Tinggi', due: '2026-12-31' },
          { title: 'Setup koleksi Bruno & environment local.bru', priority: 'Tinggi', due: '2027-01-03' },
          { title: 'Uji endpoint GET/POST/PATCH/DELETE di Bruno', priority: 'Sedang', due: '2027-01-06' },
          { title: 'Sambungkan endpoint ke React dengan error handling', priority: 'Sedang', due: '2027-01-10' },
        ],
      },
      suggestions: [],
    };
  }

  // 3. Auto add task command
  if (q.includes('tambah tugas') || q.includes('buat tugas')) {
    const cleanTitle = rawPrompt
      .replace(/tambah tugas|buat tugas|prioritas tinggi|prioritas sedang|prioritas rendah|:/gi, '')
      .trim();
    const prio = q.includes('tinggi') ? 'Tinggi' : q.includes('rendah') ? 'Rendah' : 'Sedang';
    return {
      text: 'Siap! Saya sudah menangkap tugas baru yang kamu minta. Klik **+ Tambah** di bawah untuk memasukkannya ke daftar Tugas:',
      blueprint: null,
      suggestions: [{ title: cleanTitle || 'Tugas baru dari AI Copilot', priority: prio }],
    };
  }

  // 4. Daily schedule / focus plan
  if (q.includes('jadwal') || q.includes('fokus') || q.includes('hari ini')) {
    const topTasks = tasks.filter((t) => t.status !== 'Selesai');
    const undoneHabits = habits.filter((h) => !h.doneToday);
    const t1 = topTasks[0]?.title || 'Istirahat atau rapikan catatan di Vault';
    const t2 = topTasks[1]?.title || 'Review progres project minggu ini';
    return {
      text:
        `Ini saran **jadwal fokus hari ini** berdasarkan data trackermu:\n\n` +
        `• **Blok 1 (45 mnt — Fokus Penuh)**: ${t1}\n` +
        `• **Istirahat (10 mnt)**: regangkan badan & minum air\n` +
        `• **Blok 2 (45 mnt — Eksekusi)**: ${t2}\n` +
        `• **Penutup Malam**: ${undoneHabits.length ? `centang habit "${undoneHabits[0].name}"` : 'semua habit hari ini sudah tuntas!'}\n\n` +
        `Kamu juga bisa langsung nyalakan **Focus Timer** di tab Keseharian.`,
      blueprint: null,
      suggestions: [],
    };
  }

  // 5. Evaluation / Review
  if (q.includes('evaluasi') || q.includes('review') || q.includes('progres') || q.includes('analisis')) {
    return {
      text:
        `**Ringkasan Kondisi Tracker Saat Ini:**\n\n` +
        `• **Tugas**: ${completedTasksCount} selesai, **${openTasksCount} masih terbuka**.\n` +
        `• **Habit**: ${habitsDoneCount}/${habits.length} tercentang hari ini (streak tertinggi: **${maxStreak} hari**).\n` +
        `• **Project**: ${projects.length} project aktif/perencanaan.\n` +
        `• **Goal Masa Depan**: rata-rata progres **${avgGoalProgress}%**.\n` +
        `• **Keuangan**: saldo tercatat **${formatRupiah(balance)}**.\n\n` +
        `Saran singkat: selesaikan 1 tugas prioritas tinggi dulu sebelum membuka project baru agar momentum tetap terjaga.`,
      blueprint: null,
      suggestions: [],
    };
  }

  // 6. Generic breakdown / any topic
  const cleanTopic = rawPrompt
    .replace(/langkah|cara|membuat|bikin|pecah|rencana|tolong|saya ingin|mau|aku|saya/gi, '')
    .trim() || 'project baru';

  return {
    text:
      `Berikut rancangan langkah awal untuk **${cleanTopic}**:\n\n` +
      `1. **Definisikan hasil akhir (MVP)**: tentukan versi paling kecil yang sudah bisa dipakai.\n` +
      `2. **Riset & kumpulkan referensi**: simpan semua link/catatan penting di tab **Vault**.\n` +
      `3. **Kerjakan inti fitur dulu**: jangan terjebak menyempurnakan detail sebelum fungsi utama jalan.\n` +
      `4. **Uji & evaluasi**: minta feedback, catat perbaikan, lalu tandai selesai.\n\n` +
      `Mau langsung dimasukkan ke trackermu sebagai project & tugas?`,
    blueprint: {
      projectName: cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1),
      description: `Roadmap awal hasil diskusi bersama AI Copilot untuk "${cleanTopic}".`,
      goalId: goals[0]?.id || null,
      deadline: '2027-02-01',
      tasks: [
        { title: `Tentukan ruang lingkup MVP untuk ${cleanTopic}`, priority: 'Tinggi', due: '2026-12-30' },
        { title: `Kumpulkan referensi & catat di Vault: ${cleanTopic}`, priority: 'Sedang', due: '2027-01-02' },
        { title: `Eksekusi versi pertama ${cleanTopic}`, priority: 'Tinggi', due: '2027-01-08' },
        { title: `Review hasil & rapikan dokumentasi ${cleanTopic}`, priority: 'Rendah', due: '2027-01-14' },
      ],
    },
    suggestions: [],
  };
}
