# 🚀 Tynker Pro Max - Educational Coding Platform

Tynker Pro Max adalah platform pembelajaran logika pemrograman tingkat profesional untuk anak usia SD (Kelas 1-6). Dibangun dengan teknologi modern untuk memberikan pengalaman belajar yang imersif, interaktif, dan persisten.

## ✨ Fitur Unggulan

- **🔐 Full Authentication**: Sistem login dan registrasi siswa dengan proteksi enkripsi.
- **💾 Persistent Progress**: Progres belajar, bintang, dan XP tersimpan aman di database SQLite.
- **🏁 Smart Resume**: Fitur otomatis melanjutkan level terakhir yang sedang dikerjakan.
- **🏆 Live Leaderboard**: Papan peringkat interaktif untuk memotivasi kompetisi antar siswa.
- **🎨 Premium UI/UX**: Antarmuka Glassmorphism yang modern dengan animasi real-time.
- **🔊 Immersive Audio**: Efek suara 8-bit tersintesis untuk setiap aksi coding.
- **📚 5 Modul Tematik (50 Level)**:
  - 🚀 **Space Explorer**: Dasar instruksi (Sequence).
  - ⚓ **Ocean Clean-up**: Pengulangan (Loops).
  - 🤖 **Robot Factory**: Percabangan (Conditionals).
  - 🌴 **Logic Jungle**: Tantangan gabungan konsep.
  - 🛸 **Mars Colony**: Konsep lanjut menggunakan Variabel & Fungsi.

## 🚀 Cara Menjalankan (Docker)

Platform ini sudah siap kontainer, Anda cukup menjalankan:

```bash
# Clone repository ini (setelah diupload ke github)
# git clone https://github.com/username/tynker-pro-max.git
# cd tynker-pro-max

# Jalankan dengan Docker Compose
docker-compose up --build -d
```

**Akses Aplikasi:** [http://localhost:3005](http://localhost:3005)

## 🛠️ Stack Teknologi

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Editor**: [Blockly](https://developers.google.com/blockly)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: SQLite
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Auth**: JWT (Lightweight `jose`) & `bcryptjs`
- **Deployment**: Docker & Docker Compose

## 📂 Struktur Proyek

- `src/app/api`: Endpoint untuk Auth, Progres, dan Leaderboard.
- `src/app/course/[id]`: Mesin permainan dinamis dengan sistem tema.
- `src/components`: Komponen UI premium (AuthModal, Leaderboard, BlocklyEditor).
- `prisma/seed.ts`: Script manajemen konten level dan kurikulum.

---
Dibuat dengan ❤️ untuk masa depan pendidikan teknologi Indonesia.
