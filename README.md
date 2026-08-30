# ✦ gptcommand — AI Image Prompt Studio & Showcase

> **Transform Standard Photos into Technical AI Masterpieces.**  
> Platform showcase dan katalog interaktif untuk 21+ *slash command prompt* khusus ChatGPT DALL-E 3, Midjourney v6, dan Flux.1 dengan perbandingan visual *Before/After*, simulator interaktif, dan Admin CMS dinamis (*Zero Hardcoded Policy*).

---

## 📸 Antarmuka Aplikasi (Tangkapan Layar Playwright)

### 1. Landing Page Showcase & Live 3D Hologram Background
> Background 3D partikel dan wireframe geometris interaktif (*60 FPS Mouse Parallax*) dipadukan dengan terminal simulator ChatGPT live.

![Landing Page Hero 3D](public/screenshots/01-landing-hero-3d.png)

---

### 2. Interactive Before/After Image Comparison Slider
> Komponen pembanding gambar teknis interaktif dengan drag 60fps, clipping polygon, navigasi keyboard panah, dan mode *Hold to Peek*.

![Catalog Showcase](public/screenshots/02-catalog-showcase.png)

---

### 3. Setup ChatGPT Slash Command Mode
> Modal 1-klik copy untuk memandu pengguna mengaktifkan mode slash command (`/anatomy pizza`, `/microscopic coffee`) ke akun ChatGPT mereka (*Custom Instructions / Custom GPT*).

![ChatGPT Slash Mode Setup](public/screenshots/03-chatgpt-slash-mode.png)

---

### 4. Dynamic Variable Customizer & Multi-Model Switcher
> Modal kustomisasi parameter variabel `[Subject]`, rasio aspek (1:1, 16:9, 9:16), target model AI (*ChatGPT, Midjourney, Flux*), dan 1-click copy dengan audio sintetis.

![Variable Customizer Modal](public/screenshots/04-variable-customizer.png)

---

### 5. Admin CMS Portal (Login & Dashboard Overview)
> Akses kontrol admin yang diamankan oleh JWT Edge Middleware, memantau metrik real-time katalog prompt langsung dari database Supabase PostgreSQL.

![Admin Login](public/screenshots/05-admin-login.png)
![Admin Dashboard](public/screenshots/06-admin-dashboard.png)

---

### 6. Command Management Datatable & Community Moderation Queue
> Antarmuka manajemen prompt commands, dynamic variable builder, asset image dropzone ke Supabase Storage, dan antrean moderasi usulan prompt komunitas.

![Admin Commands](public/screenshots/07-admin-commands.png)
![Admin Submissions](public/screenshots/08-admin-submissions.png)

---

## 🏛️ Arsitektur & Diagram Alur Sistem (Flow & Logic)

```mermaid
graph TD
    subgraph Public Visitor Flow
        A[Visitor Landing Page] --> B[Hero Showcase & 3D Canvas]
        A --> C[Interactive ChatGPT Slash Simulator]
        A --> D[Catalog Grid 3D Tilt Cards]
        D -->|Drag Slider| E[Before/After Image Comparison]
        D -->|Click Customize| F[Variable Customizer Modal]
        D -->|Star/Bookmark| G[Offline LocalStorage Vault]
        A -->|Submit New Prompt| H[Community Submit Modal]
    end

    subgraph Backend & Database Flow
        H -->|POST /api/community/submit| I[("Supabase DB: community_submissions")]
        I -->|Status: PENDING| J[Admin Moderation Queue]
        J -->|Admin Approve Action| K[Auto-create Command in DB]
        K -->|Live Sync| D
    end

    subgraph Admin CMS Flow
        Admin[Lead System Admin] -->|Login /admin/login| L[JWT Authentication]
        L -->|Edge Middleware Guard| M[Admin Panel /admin]
        M --> N[Commands CRUD & Versioning]
        M --> O[Categories & Tags Master Data]
        M --> P[Upload Assets to Supabase Bucket]
        M --> Q[Audit Trail Logs Viewer]
    end
```

---

## ⚙️ Logika Bisnis & Alur Kerja Detail

### 1. Alur Penggunaan Slash Command di ChatGPT
Pengguna dapat mengintegrasikan seluruh 21 prompt command ke dalam akun ChatGPT mereka tanpa perlu mengetik prompt panjang berulang kali:
1. Pengguna membuka modal **"ChatGPT Slash Mode"** di website `gptcommand`.
2. Pengguna menekan tombol **"Copy Master System Prompt"**.
3. Pengguna menempelkan (*paste*) prompt tersebut ke menu **ChatGPT Settings → Custom Instructions** (atau membuat **Custom GPT**).
4. Di ruang chat ChatGPT, pengguna cukup mengetik:
   ```text
   /anatomy pizza
   /microscopic coffee bean
   /explodedview mechanical watch
   ```
5. ChatGPT langsung mengeksekusi deskripsi teknis dan men-generate gambar anatomi / mikroskopik / exploded view yang sesuai secara otomatis.

---

### 2. Alur Pengajuan Komunitas & Moderasi (*Community Submission Flow*)
1. **Pengajuan Publik**: Pengunjung website menekan tombol **"Submit Prompt"** pada Navbar, mengisi *Command Key* (contoh: `/origami`), *Title*, *Prompt Template*, dan *Submitter Info*.
2. **Validasi & Penyimpanan**: Data divalidasi dengan skema Zod dan disimpan di tabel `community_submissions` Supabase dengan status `PENDING`.
3. **Review oleh Admin**: Admin membuka panel [`/admin/submissions`](http://localhost:3005/admin/submissions).
4. **Persetujuan Otomatis (*Approve & Auto-publish*)**:
   - Ketika Admin menekan tombol **"Approve & Publish"**, sistem secara otomatis mengonversi submission menjadi record baru di tabel `commands` dengan status `PUBLISHED`.
   - Perubahan langsung dicatat ke tabel `audit_logs`.
   - Prompt baru tersebut **langsung muncul secara real-time** pada katalog publik di landing page (*Zero Code Deployment*).

---

### 3. Alur Manajemen Admin CMS (*Zero Hardcoded Policy*)
1. **Keamanan & Route Guard**: Rute `/admin/*` diproteksi oleh **Next.js Edge Middleware** menggunakan token JWT (`jose`) dan HTTP-Only Cookie (`gptcommand_admin_token`, masa aktif 7 hari).
2. **Versioning Prompt**: Setiap kali template prompt diedit pada form admin, sistem secara otomatis menaikkan nomor revisi (`revisionVersion`) dan mencatat versi lama ke tabel `prompt_versions`.
3. **Storage Image Pipeline**: Upload gambar Before & After melalui dropzone multi-part langsung diunggah ke **Supabase Storage Bucket (`command-assets`)** dan menghasilkan URL CDN publik.
4. **Master Data Runtime**: Admin dapat menambah kategori dan tag baru secara instan di menu Master Data tanpa perlu memodifikasi kode sumber (*zero hardcode*).

---

## 🛠️ Tech Stack & Workspace Monorepo

* **Framework Core**: Next.js 14 (App Router, Server Components & Server Actions)
* **Monorepo Tooling**: Turborepo, npm workspaces
* **Database & ORM**: Supabase PostgreSQL, Prisma ORM v5.22.0
* **Storage**: Supabase Storage Bucket (`command-assets`)
* **Styling & 3D**: Vanilla Tailwind CSS (Dark AI Studio Theme), HTML5 3D Canvas Engine, Framer Motion
* **Authentication**: JWT via `jose`, `bcryptjs`, Edge Middleware
* **Testing Suite**: Vitest (Unit Tests), Playwright (E2E & Screenshots)

```text
├── apps/
│   └── web/                     # Next.js 14 Web App & Admin CMS
│       ├── app/
│       │   ├── (public) page.tsx# Showcase Landing Page
│       │   ├── admin/           # Admin CMS Dashboard & Datatables
│       │   └── api/             # REST APIs & Edge OpenGraph Generator
│       ├── components/          # Sliders, Modals, 3D Canvas, Simulator
│       └── middleware.ts        # Edge Route Guard
├── packages/
│   ├── database/                # Prisma Schema & Supabase Client
│   ├── shared/                  # Zod Schemas, Result Pattern, Prompt Compiler
│   ├── ui/                      # Design Tokens & Tailwind Theme
│   └── config/                  # TypeScript Base Configurations
└── scripts/
    └── capture-screenshots.js   # Automated Playwright Screenshot Capture
```

---

## 🚀 Panduan Menjalankan Proyek Secara Lokal

### 1. Kloning Repository & Instalasi
```bash
git clone https://github.com/AhmadArifff/image-generator-gpt.git
cd image-generator-gpt
git checkout dev
npm install
```

### 2. Konfigurasi Environment Variable (`.env`)
Pastikan file `.env` di root dan `apps/web/.env` telah terisi kredensial Supabase Anda:
```env
DATABASE_URL="postgresql://postgres.keyiuwecxaxexpfhhkqb:L7p04CiihpYu6eZL@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.keyiuwecxaxexpfhhkqb:L7p04CiihpYu6eZL@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres"
NEXT_PUBLIC_SUPABASE_URL="https://keyiuwecxaxexpfhhkqb.supabase.co"
JWT_SECRET="gptcommand-ultra-secure-jwt-secret-token-key-2026"
```

### 3. Sinkronisasi Database & Seeding 21 Command Awal
```bash
npm run db:push
npm run db:seed
```

### 4. Menjalankan Server Development
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) (atau [http://localhost:3005](http://localhost:3005)) di browser Anda.

### 5. Kredensial Login Admin CMS
* **URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
* **Email**: `admin@gptcommand.dev`
* **Password**: `Admin@GPTCommand2026!`

### 6. Menjalankan Pengujian Otomatis (QA Tests)
```bash
# Unit Tests (Vitest)
npm --workspace=@gptcommand/shared test

# Capture UI Screenshots (Playwright)
node scripts/capture-screenshots.js
```

---

## 📄 Lisensi
Didistribusikan di bawah Lisensi MIT. Lihat file [`LICENSE`](LICENSE) untuk informasi lebih lanjut.
