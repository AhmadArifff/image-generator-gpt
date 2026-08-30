# Product Requirements Document (PRD) — gptcommand

**Nama Produk:** gptcommand  
**Arsitektur:** Turborepo Monorepo (Next.js PWA + Express/Serverless API + Shared Packages)  
**Database & Storage:** Supabase PostgreSQL (PgBouncer Pooler) + Supabase Storage Bucket  
**Deployment Target:** Vercel (Edge Network & Serverless Infrastructure)  
**Versi:** v1.2.0 (Enterprise Monorepo & AI Studio Architecture)  
**Status:** Approved / Ready for Implementation  
**Target Rilis:** Q3 2026  
**Author:** AI Product Management Team (Collaboration with Lead /pm, /frontend, /backend, /qa)

---

## 1. Executive Summary

**gptcommand** adalah platform web showcase, katalog interaktif, dan content management system (CMS) untuk prompt image generator AI (seperti ChatGPT DALL-E, Midjourney, Stable Diffusion, Flux, dll). Platform ini memungkinkan kreator, desainer, prompt engineer, dan digital marketer untuk mengeksplorasi kumpulan perintah prompt (*slash commands* & specialized styles) yang menghasilkan transformasi visual ekstrem dari gambar biasa/objek dasar menjadi karya visual berstandar industri.

Aplikasi ini dibangun dengan arsitektur **Turborepo Monorepo** yang terstruktur rapi, menggunakan **Supabase PostgreSQL** sebagai basis data relasional berperforma tinggi dengan koneksi *Connection Pooling*, **Supabase Bucket Storage** untuk aset visual teroptimasi CDN, serta di-*deploy* secara otomatis ke **Vercel** dengan memanfaatkan *Remote Caching* dan *Edge Network*.

```mermaid
mindmap
  root((gptcommand Core Features))
    Public Showcase Experience
      Interactive Comparison Slider Peek SideBySide
      Global Command Palette Cmd+K
      1-Click Copy with Variable Injector
      Multi-Model Syntax Selector DALL-E Midjourney Flux
      Dynamic Social OpenGraph Cards
    Admin CMS & Management
      Zero Hardcoded Master Data CRUD
      Prompt Versioning & Revision History
      Automated BlurHash & Color Palette Extraction
      Audit Logging & Compliance
    Cloud Infrastructure
      Turborepo Monorepo Pipeline
      Supabase Connection Pooling PgBouncer
      Supabase Storage Bucket command-assets
      Vercel Edge Network Deployment
```

### Fitur Unggulan Utama:
1. **Multi-Mode Image Comparison View**: Tiga mode perbandingan visual (*Split Slider*, *Hover Peek*, dan *Side-by-Side Grid*) dengan rendering mulus 60 FPS.
2. **Global Command Palette (`Cmd+K` / `/`)**: Navigasi cepat ala Spotlight/Raycast untuk mencari command dan menyalin prompt instan tanpa menyentuh mouse.
3. **1-Click Copy Engine with Variable Injector & Multi-Model Selector**: Personalisasi variabel prompt (`[Subject]`, `[Lighting]`, `[Aspect Ratio]`) dengan format sintaks spesifik per model AI (ChatGPT/DALL-E 3, Midjourney v6, Flux.1).
4. **Dynamic OpenGraph Social Card Generator**: Rendering kartu visual share media sosial dinamis via `@vercel/og` Edge API.
5. **Zero Hardcoded Master Data Admin CMS**: Manajemen konten, kategori, tag, riwayat revisi, dan audit log secara *runtime* tanpa perlu redeploy kode.

---

## 2. Problem Statement & Market Context

### 2.1 Latar Belakang & Masalah
1. **Prompt Inconsistency Across AI Models**: Pengguna ChatGPT, Midjourney, dan Flux sering kesulitan merangkai prompt teknis yang tepat untuk menghasilkan gaya visual spesifik (misal: *exploded view*, *x-ray*, *schematic*, *knolling*, atau *blueprint*).
2. **Ketiadaan Visual Benchmark (Before vs After)**: Pengguna tidak mengetahui bagaimana suatu input referensi bertransformasi menjadi output visual AI yang kompleks jika tidak ada perbandingan langsung.
3. **Duplikasi Kode & Ketiadaan Type-Safety**: Proyek aplikasi modern sering mengalami ketidaksinkronan tipe data antara frontend dan backend jika tidak dikelola dalam struktur *Monorepo* dengan *shared packages*.
4. **Isu Skalabilitas & Connection Exhaustion**: Aplikasi serverless yang terhubung langsung ke PostgreSQL tanpa *Connection Pooling* rentan mengalami *database connection exhaustion*.
5. **Kebutuhan Skalabilitas Konten & Audit Trail**: Admin membutuhkan CMS dinamis untuk terus menambah perintah prompt baru seiring tren AI, lengkap dengan pencatatan audit log dan riwayat versi.

### 2.2 Target Solusi
Membangun ekosistem **Turborepo Monorepo** dengan `apps/web` (Next.js PWA), `apps/api` (Backend Service / Serverless Handlers), `packages/database` (Prisma + Supabase), dan `packages/shared` (Zod + TypeScript DTOs). Seluruh sistem dioptimasi untuk deployment di **Vercel** dan penyimpanan di **Supabase Cloud**.

---

## 3. User Personas

| Persona | Profil & Karakteristik | Kebutuhan Utama | Pain Points |
| :--- | :--- | :--- | :--- |
| **Desainer & Visual Artist (Rian, 27)** | Mencari inspirasi visual & konsep ilustrasi teknis untuk klien. | Membutuhkan prompt siap pakai untuk *cutaway*, *exploded view*, dan *schematic* dengan aspect ratio fleksibel. | Menghabiskan token & waktu berjam-jam untuk *trial-error* prompt tanpa hasil konsisten. |
| **Content Creator & Marketer (Sarah, 24)** | Membutuhkan visual dramatis untuk materi promosi & infografis. | Mencari prompt seperti *ingredient explosion*, *360view*, *shotsetup*, dan *whiteboard*. | Kurang paham istilah prompt teknis (*camera angles*, *lighting models*, *render engines*). |
| **Prompt Engineer & Power User (Alex, 29)** | Ingin akses cepat via keyboard dan varian format Midjourney/ChatGPT. | Membutuhkan Command Palette (`Cmd+K`), sintaks token pills, dan export JSON/Markdown. | Antarmuka web lambat dan tidak efisien untuk *workflow* serba cepat. |
| **Product Manager & Content Admin (Budi, 32)** | Pengelola platform gptcommand. | Dashboard CMS untuk menambah, mengedit, mengunggah asset perbandingan, memoderasi submisssion, dan melihat audit log. | Sulit memperbarui katalog jika data master ter-hardcode di kode frontend. |

---

## 4. Initial Commands Catalog (21 Seed Commands)

Katalog awal *gptcommand* mencakup 21 gaya prompt visual teknis dan kreatif:

```mermaid
mindmap
  root((gptcommand Catalog))
    Technical & Engineering
      /blueprint
      /schematic
      /xray
      /cutaway
      /full labeled cross-section
      /crosssection
    3D & Exploded Anatomy
      /anatomy
      /explodedview
      /layers
      /layerbylayer
      /piecebypiece
      /360view
    Commercial & Product
      /footwear tech pack
      /ingredient explosion
      /labeled ingredient breakdown
      /factoryline
      /shotsetup
    Scientific & Educational
      /microscopic
      /visual learning whiteboard
      /timelineboard
      /handwritten
```

### Rincian 21 Command Awal:

| No | Command | Deskripsi Gaya Visual | Kategori | Parameter Dinamis Utama | Model Target Didukung |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/anatomy` | Anatomi internal struktur biologis/mekanis dengan label detail | Science & Tech | `[Subject]`, `[Detail Level]`, `[Style]` | ChatGPT, Midjourney, Flux |
| 2 | `/xray` | Tampilan tembus pandang sinar-X monokrom/kontras tinggi | Technical | `[Object]`, `[Color Tint]`, `[Density]` | ChatGPT, Midjourney |
| 3 | `/blueprint` | Sketsa arsitektur/teknik garis putih/cyan di latar cyanotype | Engineering | `[Subject]`, `[Grid Type]`, `[Annotation]` | ChatGPT, Midjourney, Flux |
| 4 | `/layers` | Pemisahan lapisan material multi-dimensi secara vertikal | Product Design | `[Product]`, `[Layer Count]`, `[Material]` | ChatGPT, Midjourney |
| 5 | `/explodedview` | Komponen produk dibongkar terurai di ruang 3D (knolling/exploded) | Industrial Design | `[Device]`, `[Assembly State]`, `[Background]` | ChatGPT, Midjourney, Flux |
| 6 | `/360view` | Grid multi-sudut pandang (Depan, Samping, Belakang, Top, Iso) | 3D Modeling | `[Character/Object]`, `[Angles]`, `[Lighting]` | ChatGPT, Midjourney |
| 7 | `/microscopic` | Tampilan zoom ekstrem elektron mikroskop (SEM/TEM) | Science | `[Organism/Material]`, `[Magnification]` | ChatGPT, Midjourney |
| 8 | `/cutaway` | Potongan separuh bodi yang memperlihatkan mekanisme internal | Technical | `[Vehicle/Machine]`, `[Slice Angle]` | ChatGPT, Midjourney, Flux |
| 9 | `/handwritten` | Konsep sketsa jurnal penemu kuno / catatan tangan da Vinci | Artistic | `[Concept]`, `[Paper Texture]`, `[Ink]` | ChatGPT, Midjourney |
| 10 | `/ingredient explosion` | Ledakan dinamis bahan baku melayang di sekitar produk | Commercial Food | `[Food/Drink]`, `[Ingredients]`, `[Motion]` | ChatGPT, Midjourney, Flux |
| 11 | `/footwear tech pack` | Lembar spesifikasi teknis desain sepatu dengan ukuran & material | Fashion Tech | `[Shoe Model]`, `[Colorway]`, `[Outsole Spec]` | ChatGPT, Midjourney |
| 12 | `/labeled ingredient breakdown` | Pembagian bahan makanan terisolasi rapi dengan teks penjelas | Food Photography | `[Dish]`, `[Display Layout]`, `[Typography]` | ChatGPT, Midjourney |
| 13 | `/factoryline` | Proses manufaktur produk pada ban berjalan industri otomatis | Industrial | `[Product]`, `[Robotic Arms]`, `[Atmosphere]` | ChatGPT, Midjourney |
| 14 | `/shotsetup` | Tampilan di balik layar setup kamera studio sinematik & lighting | Cinematic | `[Scene]`, `[Camera Rig]`, `[Key Light]` | ChatGPT, Midjourney, Flux |
| 15 | `/visual learning whiteboard` | Ilustrasi konsep edukasi gaya infografis papan tulis interaktif | Education | `[Topic]`, `[Diagram Style]`, `[Icons]` | ChatGPT, Midjourney |
| 16 | `/full labeled cross-section` | Irisan melintang komprehensif dengan garis penunjuk teks akurat | Educational | `[Subject]`, `[Callout Box]`, `[Perspective]` | ChatGPT, Midjourney, Flux |
| 17 | `/timelineboard` | Garis waktu evolusi produk/sejarah dari masa ke masa | Infographic | `[Evolution Subject]`, `[Eras]`, `[Progression]` | ChatGPT, Midjourney |
| 18 | `/crosssection` | Penampang irisan 2D/3D struktur bangunan atau perangkat | Architecture | `[Building/Device]`, `[Section Line]` | ChatGPT, Midjourney, Flux |
| 19 | `/schematic` | Diagram skematik simbolis kelistrikan/aliran sistem logika | Engineering | `[System]`, `[Standard ISO]`, `[Complexity]` | ChatGPT, Midjourney |
| 20 | `/layerbylayer` | Animasi sekuensial langkah demi langkah penumpukan lapisan | Motion/Step | `[Construct]`, `[Step Order]`, `[Visibility]` | ChatGPT, Midjourney |
| 21 | `/piecebypiece` | Tampilan dekonstruksi modular per komponen part terisolasi | Manufacturing | `[Assembly]`, `[Part Labels]`, `[Spacing]` | ChatGPT, Midjourney, Flux |

---

## 5. Turborepo Monorepo Architecture & Project Structure

Proyek dikelola dengan **Turborepo** (`npm` / `pnpm workspaces`) untuk memaksimalkan efisiensi build, *dependency isolation*, dan *reusability* modul antar lapisan aplikasi.

```mermaid
graph TD
    subgraph MonorepoRoot ["Turborepo Monorepo (gptcommand)"]
        subgraph AppsFolder ["apps/"]
            Web["apps/web (Next.js 14+ PWA)"]
            API["apps/api (Express.js / Serverless API)"]
        end

        subgraph PackagesFolder ["packages/"]
            DB["packages/database (Prisma + Supabase)"]
            Shared["packages/shared (Zod Schemas + DTOs)"]
            UI["packages/ui (Shadcn + Tailwind Tokens)"]
            Config["packages/config (ESLint + TSConfig)"]
        end
    end

    Web --> DB
    Web --> Shared
    Web --> UI
    Web --> Config

    API --> DB
    API --> Shared
    API --> Config

    DB --> SupabaseDB[("Supabase PostgreSQL")]
    API --> SupabaseStorage[("Supabase Storage Bucket")]
    
    AppsFolder -.->|Deploy Pipeline| VercelCloud["Vercel Platform (Edge & Functions)"]
```

### 5.1 Detail Struktur Direktori

```
image-generator-gpt/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Turborepo lint, test, typecheck
│       └── release.yml            # Deployment validation
├── apps/
│   ├── web/                       # Next.js App Router (Frontend + Admin UI + PWA)
│   │   ├── app/
│   │   │   ├── (public)/          # Landing page, /catalog, /commands/[slug]
│   │   │   ├── (admin)/           # /admin/login, /admin/commands, /admin/master, /admin/audit
│   │   │   ├── api/
│   │   │   │   └── og/            # Dynamic OpenGraph Social Image Generator (@vercel/og)
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/            # Slider, Palette, Variable Modal, Syntax Highlighter
│   │   ├── hooks/                 # useCopyPrompt, useComparisonMode with Result Pattern
│   │   ├── store/                 # Zustand state stores (Filter, Command Palette, Bookmark Vault)
│   │   ├── public/                # PWA manifest, icons, static assets
│   │   ├── next.config.mjs
│   │   └── package.json
│   └── api/                       # Standalone Express.js Service / Serverless Backend
│       ├── src/
│       │   ├── controllers/       # HTTP request handlers with Guard Clauses
│       │   ├── services/          # Business logic with Result Pattern
│       │   ├── middlewares/       # Auth guard, error handling, rate limiting
│       │   ├── cron/              # Scheduled analytics aggregation worker
│       │   └── routes/            # REST API route definitions
│       └── package.json
├── packages/
│   ├── database/                  # Centralized Data Access Layer
│   │   ├── prisma/
│   │   │   ├── schema.prisma      # Supabase PostgreSQL schema
│   │   │   ├── seed.ts            # Seeder for 21 initial commands
│   │   │   └── migrations/
│   │   ├── src/
│   │   │   ├── client.ts          # Singleton Prisma Client with connection pooling
│   │   │   └── supabase.ts        # Supabase client (Storage, RLS)
│   │   └── package.json
│   ├── shared/                    # Shared Types, DTOs & Validation
│   │   ├── src/
│   │   │   ├── schemas/           # Zod schemas (commandSchema, userSchema, etc.)
│   │   │   ├── types/             # TypeScript interfaces
│   │   │   └── utils/             # Prompt compiler, slugifier, formatters
│   │   └── package.json
│   ├── ui/                        # Shared Design System
│   │   ├── src/                   # Shared Shadcn UI primitives
│   │   ├── tailwind.config.ts     # Global Tailwind token presets
│   │   └── package.json
│   └── config/                    # Shared Developer Tooling
│       ├── eslint/
│       └── typescript/
├── turbo.json                     # Turborepo pipeline configuration
├── package.json                   # Monorepo root package.json
└── pnpm-workspace.yaml            # Workspace configuration
```

### 5.2 Standard Tech Stack Summary

- 💻 **Frontend**: Next.js 14+ (App Router, PWA-Ready) + Tailwind CSS + Zustand
- 🧩 **UI Components**: Shadcn UI (`npx shadcn@latest init`) + Untitled UI + Lucide React SVG Icons + `cmdk` (Command Palette)
- 🎭 **Animations**: Framer Motion & AnimeJS (Micro-interactions 60fps)
- ⚙️ **Backend Framework**: Express.js (TypeScript) / Next.js Serverless API Handlers
- 🗄️ **Database**: Supabase PostgreSQL (with PgBouncer Transaction Connection Pooler)
- 📦 **Storage**: Supabase Storage Bucket (CDN-backed asset delivery)
- 🛠️ **ORM**: Prisma ORM (`packages/database/prisma/schema.prisma`)
- 🔒 **Authentication**: Better Auth + JWT Token (Rotation & Role-Based Access Control / RBAC)
- 🖼️ **Dynamic Social Media Cards**: `@vercel/og` Edge API Engine
- 🌿 **Monorepo Engine**: Turborepo (`npm` / `pnpm` workspaces)
- 🚀 **Deployment Target**: Vercel (Edge Network & Serverless Functions)

---

## 6. Scope & Feature Breakdown (MoSCoW Matrix)

| Feature | Category | Deskripsi | Prioritas |
| :--- | :--- | :--- | :--- |
| **Multi-Mode Image Comparison View** | Frontend (`apps/web`) | Tiga mode perbandingan: *Split Slider*, *Hover/Hold Peek*, dan *Side-by-Side Grid*. | **Must Have (P0)** |
| **Global Command Palette (`Cmd+K` / `/`)** | Frontend (`apps/web`) | Akses instan pencarian command, filter kategori, dan copy prompt tanpa mouse via `cmdk`. | **Must Have (P0)** |
| **Prompt Catalog Grid with Infinite Search** | Frontend (`apps/web`) | Grid katalog responsif dengan pencarian instan teks, filter kategori dinamis, dan multi-tag. | **Must Have (P0)** |
| **1-Click Copy Engine with Variable Injector** | Frontend (`apps/web`) | Modal kustomisasi variabel prompt (`[Subject]`, `[Lighting]`) dengan live syntax highlight. | **Must Have (P0)** |
| **Admin Authentication & RBAC Guard** | Auth & Sec | Halaman login admin dengan proteksi rute, token JWT rotation, dan brute-force rate limit. | **Must Have (P0)** |
| **Command Management (CRUD Form)** | Admin CMS (`apps/web`) | Form input lengkap: Title, Slug, Command, Multi-Model Templates, Before/After Image, Variables. | **Must Have (P0)** |
| **Dynamic Master Categories & Tags** | Admin CMS (`apps/web`) | CRUD kategori dan tag dinamis di runtime (*Zero hardcoding master data*). | **Must Have (P0)** |
| **Supabase Image Storage Pipeline with Sharp** | Backend (`apps/api`) | Upload file gambar Before & After teroptimasi (WebP, max 350KB) + BlurHash generation. | **Must Have (P0)** |
| **Supabase PgBouncer Connection Pool** | Backend (`packages/database`) | Integrasi PgBouncer Transaction Pooler untuk mencegah connection limit exhaustion di Vercel. | **Must Have (P0)** |
| **Vercel Remote Caching & Deployment** | DevOps | Konfigurasi Turborepo build cache & auto deployment ke Vercel Edge Network. | **Must Have (P0)** |
| **Multi-Model Target Selector (DALL-E / Midjourney / Flux)** | Frontend/Backend | Pemilihan format sintaks prompt sesuai AI engine tujuan beserta parameter rasio. | **Should Have (P1)** |
| **Dynamic OpenGraph Card Generator (`@vercel/og`)** | SEO / Edge | Rendering otomatis gambar kartu Before/After untuk social share (Twitter/Discord/LinkedIn). | **Should Have (P1)** |
| **Audit Logging & Revision History** | Backend/CMS | Pencatatan setiap aksi admin dan versioning template prompt untuk rollback. | **Should Have (P1)** |
| **Supabase Scheduled Cron (Analytics Aggregator)** | Backend (`apps/api`) | Cron job per jam untuk menghitung Top Trending Commands & database keep-alive. | **Should Have (P1)** |
| **Mobile & Tablet First PWA & Offline Bookmark Vault** | Frontend (`apps/web`) | Akses offline ke prompt berbintang via IndexedDB/localStorage. | **Should Have (P1)** |
| **Automated Color Palette / Ambient Glow** | Backend/Frontend | Ekstraksi warna dominan gambar (Sharp/Vibrant) untuk efek ambient glow di kartu UI. | **Could Have (P2)** |
| **Community Prompt Submission with Review Queue** | Features | Form publik untuk pengguna mengirimkan prompt baru dengan moderasi admin. | **Could Have (P2)** |
| **Public Developer API with API Key (v2 Ready)** | Integration | Endpoint API eksternal untuk plugin Figma/VS Code/Discord bot. | **Won't Have (P3 - v2)** |

---

## 7. Database & Supabase Cloud Architecture

### 7.1 Supabase Connection Configuration & Credentials Setup

Konfigurasi koneksi database **Supabase PostgreSQL** untuk *gptcommand* menggunakan *Shared Transaction Pooler* (PgBouncer) pada region **ap-southeast-2** (Asia Pacific Southeast):

| Parameter | Nilai Konfigurasi | Deskripsi |
| :--- | :--- | :--- |
| **Project Reference ID** | `keyiuwecxaxexpfhhkqb` | Identifikasi unik instance Supabase |
| **Host (Pooler)** | `aws-0-ap-southeast-2.pooler.supabase.com` | Shared Transaction Connection Pooler |
| **Port (Transaction)** | `6543` | Port PgBouncer untuk Vercel Serverless Functions |
| **Port (Direct/Session)** | `5432` | Port koneksi langsung untuk Prisma Migrations |
| **Database Name** | `postgres` | Basis data utama |
| **Database User** | `postgres.keyiuwecxaxexpfhhkqb` | User database terspesifikasi per instance |
| **Region** | `ap-southeast-2` | AWS Asia Pacific (Sydney/Southeast) |

#### Format Environment Variables (`.env` / Vercel Secrets):
```env
# 1. DATABASE_URL (Shared Transaction Pooler via Port 6543 untuk Runtime Vercel & Prisma Client)
DATABASE_URL="postgresql://postgres.keyiuwecxaxexpfhhkqb:[YOUR-PASSWORD]@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"

# 2. DIRECT_URL (Direct Connection via Port 5432 untuk Prisma Migrations & Introspection)
DIRECT_URL="postgresql://postgres.keyiuwecxaxexpfhhkqb:[YOUR-PASSWORD]@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres"

# 3. Supabase Public & Service Keys
NEXT_PUBLIC_SUPABASE_URL="https://keyiuwecxaxexpfhhkqb.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="[YOUR-ANON-KEY]"
SUPABASE_SERVICE_ROLE_KEY="[YOUR-SERVICE-ROLE-KEY]"
```

> [!TIP]
> **Supabase Agent Skills**: Untuk meningkatkan akurasi dan kapabilitas AI agent dalam mengelola database, schema, dan storage di proyek ini, jalankan perintah:
> ```bash
> npx skills add supabase/agent-skills
> ```

---

### 7.2 Database Schema (Prisma Model di `packages/database`)

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")      // Transaction Pooler (Port 6543) for Vercel Serverless
  directUrl = env("DIRECT_URL")        // Direct Connection (Port 5432) for Migrations
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  SUPERADMIN
  ADMIN
  EDITOR
}

enum Status {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum SubmissionStatus {
  PENDING
  APPROVED
  REJECTED
}

model User {
  id            String      @id @default(uuid())
  email         String      @unique
  passwordHash  String
  name          String
  role          Role        @default(EDITOR)
  isActive      Boolean     @default(true)
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt
  commands      Command[]   @relation("AuthorCommands")
  auditLogs     AuditLog[]

  @@map("users")
}

model Category {
  id          String    @id @default(uuid())
  name        String    @unique
  slug        String    @unique
  description String?
  iconName    String?   // Lucide icon identifier (e.g. "Layers", "Cpu", "Eye")
  orderIndex  Int       @default(0)
  isActive    Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  commands    Command[]

  @@map("categories")
}

model Tag {
  id         String       @id @default(uuid())
  name       String       @unique
  slug       String       @unique
  createdAt  DateTime     @default(now())
  commands   CommandTag[]

  @@map("tags")
}

model Command {
  id                  String           @id @default(uuid())
  commandKey          String           @unique // e.g. "/explodedview", "/blueprint"
  title               String
  slug                String           @unique
  description         String           @db.Text
  promptTemplate      String           @db.Text // Default template (ChatGPT DALL-E)
  modelTemplates      Json?            // Format: {"midjourney": "...", "flux": "..."}
  supportedModels     String[]         @default(["ChatGPT", "Midjourney", "Flux"])
  aspectRatioPresets  String[]         @default(["1:1", "16:9", "9:16", "4:5"])
  defaultParams       Json             // Format: [{"key":"Subject","label":"Subject","default":"DSLR Camera"}]
  beforeImageUrl      String           // Supabase Storage CDN URL
  afterImageUrl       String           // Supabase Storage CDN URL
  thumbnailUrl        String?
  blurHash            String?          // Low Quality Image Placeholder
  dominantColor       String?          // Hex color for ambient UI glow (e.g. "#06B6D4")
  categoryId          String
  category            Category         @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  status              Status           @default(PUBLISHED)
  isFeatured          Boolean          @default(false)
  viewCount           Int              @default(0)
  copyCount           Int              @default(0)
  orderIndex          Int              @default(0)
  revisionVersion     Int              @default(1)
  createdById         String
  createdBy           User             @relation("AuthorCommands", fields: [createdById], references: [id])
  tags                CommandTag[]
  promptVersions      PromptVersion[]
  createdAt           DateTime         @default(now())
  updatedAt           DateTime         @updatedAt

  @@index([categoryId])
  @@index([status])
  @@index([commandKey])
  @@map("commands")
}

model PromptVersion {
  id             String   @id @default(uuid())
  commandId      String
  command        Command  @relation(fields: [commandId], references: [id], onDelete: Cascade)
  versionNumber  Int
  promptTemplate String   @db.Text
  modelTemplates Json?
  changelogNote  String?
  createdById    String
  createdAt      DateTime @default(now())

  @@map("prompt_versions")
}

model CommandTag {
  commandId String
  tagId     String
  command   Command @relation(fields: [commandId], references: [id], onDelete: Cascade)
  tag       Tag     @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([commandId, tagId])
  @@map("command_tags")
}

model CommunitySubmission {
  id             String           @id @default(uuid())
  authorName     String
  authorEmail    String?
  commandKey     String
  title          String
  description    String           @db.Text
  promptTemplate String           @db.Text
  referenceUrl   String?
  status         SubmissionStatus @default(PENDING)
  adminNote      String?
  reviewedAt     DateTime?
  createdAt      DateTime         @default(now())

  @@index([status])
  @@map("community_submissions")
}

model AuditLog {
  id         String   @id @default(uuid())
  entity     String   // e.g. "Command", "Category", "Tag"
  entityId   String
  action     String   // e.g. "CREATE", "UPDATE", "ARCHIVE", "DELETE"
  oldValues  Json?
  newValues  Json?
  userId     String
  user       User     @relation(fields: [userId], references: [id])
  ipAddress  String?
  userAgent  String?
  createdAt  DateTime @default(now())

  @@index([entity, entityId])
  @@index([userId])
  @@map("audit_logs")
}

model SystemSetting {
  key         String   @id
  value       String   @db.Text
  description String?
  updatedAt   DateTime @updatedAt

  @@map("system_settings")
}
```

### 7.3 Supabase Storage Bucket Configuration
- **Bucket Name**: `command-assets` (Public bucket)
- **Folder Structure**:
  - `commands/before/{uuid}.webp` — Original/Normal reference image
  - `commands/after/{uuid}.webp` — AI generated result image
  - `commands/thumbs/{uuid}.webp` — Fast-loading responsive thumbnails
- **Access Policies**:
  - `Public Read`: Siapa saja dapat memuat gambar melalui CDN URL global
  - `Authenticated Upload/Delete`: Dibatasi hanya untuk Admin/Superadmin melalui token Supabase Service Role

---

## 8. Vercel Deployment & DevOps Pipeline

```mermaid
flowchart LR
    DevPush["Git Push to dev / main"] --> GitHubActions["GitHub Actions / Vercel CI"]
    GitHubActions --> TurboCache["Turborepo Remote Cache Check"]
    TurboCache --> LintTest["Lint, Typecheck & Vitest"]
    LintTest --> BuildApps["Build apps/web & apps/api"]
    BuildApps --> VercelDeploy["Deploy to Vercel"]
    
    subgraph VercelRuntime ["Vercel Runtime Environment"]
        Edge["Vercel Edge Network (CDN, Static & @vercel/og)"]
        Serverless["Vercel Serverless Functions (Next.js API & Express)"]
    end
    
    VercelDeploy --> Edge
    VercelDeploy --> Serverless
    Serverless -->|PgBouncer Pooled Connection| Supabase[("Supabase Cloud (PostgreSQL + Storage)")]
```

### 8.1 Vercel Environment Variables Configuration

| Variable | Scope | Contoh Nilai Terkonfigurasi | Deskripsi |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | Serverless / API | `postgresql://postgres.keyiuwecxaxexpfhhkqb:[PASSWORD]@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true` | Supabase Transaction Connection Pooler (Port 6543) |
| `DIRECT_URL` | Migrations / CLI | `postgresql://postgres.keyiuwecxaxexpfhhkqb:[PASSWORD]@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres` | Supabase Direct Connection (Port 5432) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public / Web | `https://keyiuwecxaxexpfhhkqb.supabase.co` | Endpoint URL instance Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public / Web | `eyJhbGciOi...` | Supabase Public Anonymous API Key |
| `SUPABASE_SERVICE_ROLE_KEY` | Serverless Only | `eyJhbGciOi...` | Supabase Secret Key (Upload Storage & Bypass RLS) |
| `JWT_SECRET` | Serverless Only | `super-secret-jwt-token-key-256bit` | Kunci enkripsi token autentikasi Admin |
| `TURBO_TOKEN` & `TURBO_TEAM` | CI/CD | `[Vercel Turbo Tokens]` | Konfigurasi Turborepo Remote Caching pada Vercel |

---

## 9. Comprehensive Architectural Perspectives & Recommendations

### 9.1 /frontend — UI/UX Pro Max & Frontend Engineering Guide (`apps/web`)

```mermaid
flowchart LR
    A[User on gptcommand] --> B[Global Palette Cmd+K]
    A --> C[Comparison Multi-Mode]
    A --> D[Live Syntax Highlighting]
    
    C --> C1[1. Split Slider 60fps]
    C --> C2[2. Hover/Hold Peek Mode]
    C --> C3[3. Side-by-Side Dual View]
    
    D --> D1[Interactive Monospace Pills]
    D --> D2[Aspect Ratio Switcher 1:1, 16:9]
    D --> D3[Instant 1-Click Copy Engine]
```

#### 1. Design Aesthetics & Visual Tokens
- **Theme**: Dark AI Studio Aesthetic (Deep Slate `#090D16`, Dark Obsidian `#0F172A`, Accent Neon Cyan `#06B6D4`, Electric Indigo `#6366F1`, Crisp White `#F8FAFC`).
- **Typography**: Inter / Outfit for display titles + JetBrains Mono for command prompts & code blocks.
- **Glassmorphism & Micro-animations**: Subtle backdrop blur (`backdrop-blur-md bg-slate-900/60 border border-slate-800/80`), hover glowing card borders, and smooth 150-300ms cubic bezier transitions.
- **Strict No-Emoji Policy**: Menggunakan **Lucide React** SVG (`<Copy />`, `<Layers />`, `<SlidersHorizontal />`, `<Sparkles />`, `<Command />`).

#### 2. Core Interactive Components
1. **`MultiModeComparison` Component**:
   - **Split Slider Mode**: Touch-enabled (44x44px handle) dengan drag line horizontal, keyboard arrow navigation, dan `touch-action: pan-y` agar tidak memicu swipe gesture navigasi mobile.
   - **Hover/Hold Peek Mode**: Menampilkan gambar AI penuh; saat tombol/spasi ditahan, gambar asli muncul secara instan.
   - **Side-by-Side Mode**: Tampilan berdampingan untuk desktop view dan presentasi perbandingan.
2. **`GlobalCommandPalette` (`Cmd+K` / `/`)**:
   - Dibangun dengan `cmdk` primitive library.
   - Menyediakan live search, navigasi filter kategori, dan tombol cepat "Copy Prompt" langsung dari bar pencarian.
3. **`PromptSyntaxHighlighter`**:
   - Variabel di dalam prompt (misal `[Subject]`, `[Lighting]`) dirender sebagai badge tombol interaktif.
   - Dilengkapi dengan *Model Switcher Tabs* (ChatGPT DALL-E, Midjourney, Flux) dan *Aspect Ratio Toggle* (`--ar 16:9`, `--ar 1:1`).
4. **`BlurHash` & Zero Layout Shift (CLS < 0.05)**:
   - Menampilkan placeholder blur instan sebelum gambar WebP Supabase selesai dimuat di Next.js `<Image />`.

---

### 9.2 /backend — API Architecture, Safe Flow & Supabase Cloud (`apps/api` & `packages/database`)

#### 1. RESTful API Endpoint Contract

```
PUBLIC APIs:
GET    /api/v1/commands                 -> List command katalog (Pagination, Filter, Search, Sort)
GET    /api/v1/commands/:slug           -> Detail command beserta template multi-model & variabel
GET    /api/v1/categories               -> List kategori aktif (Dynamic Master Data)
GET    /api/v1/tags                     -> List tag aktif
POST   /api/v1/commands/:id/copy        -> Increment copy counter (Rate limited 60 req/min)
POST   /api/v1/community/submit         -> Kirim usulan command baru dari komunitas
GET    /api/og                          -> Dynamic OpenGraph Image Generator (@vercel/og)

ADMIN APIs (Protected by JWT Auth & RBAC Middleware):
POST   /api/v1/auth/login               -> Admin Login (Returns HttpOnly Refresh Token + Bearer Access Token)
POST   /api/v1/auth/refresh             -> Token Rotation
GET    /api/v1/admin/commands           -> Datatable admin command (termasuk status Draft & Archived)
POST   /api/v1/admin/commands           -> Create new command (Validated by Zod schema)
PUT    /api/v1/admin/commands/:id       -> Update command & record prompt version
DELETE /api/v1/admin/commands/:id       -> Soft delete / archive command
POST   /api/v1/admin/upload             -> Sharp WebP + BlurHash + Color Palette extraction -> Supabase Bucket
GET    /api/v1/admin/audit-logs         -> List log audit aktivitas admin
GET    /api/v1/admin/submissions        -> Moderation dashboard usulan komunitas
PUT    /api/v1/admin/submissions/:id    -> Approve / Reject usulan komunitas
CRUD   /api/v1/admin/categories         -> Manage Categories (Master Data)
CRUD   /api/v1/admin/tags               -> Manage Tags (Master Data)
```

#### 2. Backend Safe Logic Flow (Service Layer Result Pattern)
```typescript
// apps/api/src/services/command.service.ts
import { prisma } from "@gptcommand/database";
import { CreateCommandInput, Result } from "@gptcommand/shared";

export class CommandService {
  async createCommand(dto: CreateCommandInput, userId: string, ipAddress?: string): Promise<Result<Command>> {
    // 1. Guard Clause: Validasi Duplikasi Command Key
    const existing = await prisma.command.findUnique({
      where: { commandKey: dto.commandKey }
    });
    if (existing) {
      return Result.fail(`Command ${dto.commandKey} already exists.`);
    }

    // 2. Guard Clause: Validasi Kategori
    const category = await prisma.category.findUnique({
      where: { id: dto.categoryId }
    });
    if (!category) {
      return Result.fail("Invalid category ID.");
    }

    try {
      const command = await prisma.command.create({
        data: {
          ...dto,
          createdById: userId,
          promptVersions: {
            create: {
              versionNumber: 1,
              promptTemplate: dto.promptTemplate,
              modelTemplates: dto.modelTemplates,
              createdById: userId,
              changelogNote: "Initial creation"
            }
          }
        },
        include: { category: true, tags: { include: { tag: true } } }
      });

      // 3. Catat Audit Log
      await prisma.auditLog.create({
        data: {
          entity: "Command",
          entityId: command.id,
          action: "CREATE",
          newValues: dto as any,
          userId,
          ipAddress
        }
      });

      return Result.ok(command);
    } catch (error) {
      logger.error("Failed to create command", { error, dto, userId });
      throw new DatabaseException("Failed to persist command in Supabase PostgreSQL.");
    }
  }
}
```

#### 3. Image Optimization Pipeline (Sharp + BlurHash + Vibrant)
1. Menerima upload file gambar (Max 5MB).
2. Konversi ke **WebP** dengan kualitas 85% & resize max width 1920px.
3. Ekstraksi string **BlurHash** (32 karakter) untuk LQIP.
4. Ekstraksi **Dominant Color Hex** via `node-vibrant` untuk ambient glowing theme.
5. Unggah file hasil proses ke Supabase Bucket `command-assets` dengan penamaan UUID v4.

---

### 9.3 /qa — Quality Assurance, Shift-Left Strategy & Test Cases

```mermaid
flowchart TD
    subgraph QualityGates ["Quality Gates in CI/CD"]
        TypeScript["TypeScript Strict (0 errors)"]
        ESLint["ESLint Clean"]
        Coverage["Unit Coverage >= 80%"]
        Lighthouse["Lighthouse Score >= 92"]
        SecurityScan["OWASP & Dependency Audit"]
        VisualRegression["Playwright Snapshot Regression"]
    end
```

#### 1. QA Test Scenarios & Cases

```
Test Case: [TC-CMD-001] Verify Multi-Mode Comparison & Touch Gesture
├── Precondition: User membuka detail kartu command "/anatomy" di mobile Safari/Chrome
├── Input: Mouse drag / Touch swipe horizontal 50% ke kanan & switch mode ke "Side-by-Side"
├── Steps:
│   1. Load catalog page di viewport mobile 375px
│   2. Drag slider handle dari koordinat X:100 ke X:300
│   3. Verifikasi touch-action: pan-y tidak memicu swipe back browser
│   4. Klik tombol toggle "Side-by-Side"
├── Expected Result: Transisi antar mode berjalan mulus (>=60fps) tanpa glitch visual
├── Priority: Critical (P0)
└── Category: UI/UX & Touch Interaction

Test Case: [TC-CMD-002] Dynamic Variable Replacement & Model Selector
├── Precondition: Modal "Customize Prompt" untuk "/footwear tech pack" terbuka
├── Input: Variable [Subject]="Running Shoes", Model="Midjourney", Aspect Ratio="16:9"
├── Steps:
│   1. Ketik nilai variabel
│   2. Pilih tab model "Midjourney"
│   3. Pilih opsi aspect ratio "16:9"
│   4. Klik tombol "Copy Prompt"
├── Expected Result: Clipboard berisi prompt dengan format Midjourney + suffix "--ar 16:9"
├── Priority: Critical (P0)
└── Category: Functional & String Parsing

Test Case: [TC-A11Y-003] WCAG 2.1 AA Keyboard Accessibility for Slider
├── Precondition: Fokus keyboard berada pada handle slider Before/After
├── Input: Tekan tombol Arrow Left / Arrow Right
├── Steps:
│   1. Tab ke elemen slider handle
│   2. Tekan tombol Arrow Right 5 kali berturut-turut
├── Expected Result: Slider bergeser dengan step 5% per klik dan atribut aria-valuenow terupdate
├── Priority: High (P1)
└── Category: Accessibility (a11y)

Test Case: [TC-SEC-004] Prompt Injection & XSS Sanitization
├── Precondition: Form variabel atau community submission aktif
├── Input: String payload: "<script>alert('xss')</script> [invalid regex pattern"
├── Steps:
│   1. Masukkan payload ke field variabel
│   2. Submit / generate prompt preview
├── Expected Result: String di-escape dengan aman dan compiler tidak mengalami error/crash
├── Priority: Critical (P0)
└── Category: Security & Input Sanitization
```

---

## 10. Admin Content Management System (Form Specification)

Halaman Admin Form (`/admin/commands/[id]/edit` dan `/admin/commands/new`) dirancang dengan antarmuka yang ramah pengguna:

```
+-------------------------------------------------------------------------------+
|  GPTCOMMAND ADMIN - Manage Command (v1.2.0)                                  |
+-------------------------------------------------------------------------------+
|  Title:           [ Exploded Component View                               ]   |
|  Command Key:     [ /explodedview                                         ]   |
|  Slug:            [ exploded-component-view                               ]   |
|  Category:        [ Industrial Design (Dropdown from Supabase DB)       v ]   |
|  Tags:            [ [3d-render x] [knolling x] [engineering x] [+ Add]   ]   |
|  Status:          (o) Published   ( ) Draft   ( ) Archived                    |
|  Featured:        [X] Display in Hero Showcase                                |
+-------------------------------------------------------------------------------+
|  PROMPT TEMPLATES BY AI MODEL:                                                |
|  [ Tab: ChatGPT DALL-E (Default) ]  [ Tab: Midjourney v6 ]  [ Tab: Flux.1 ]   |
|  +-------------------------------------------------------------------------+  |
|  | Create an ultra-detailed 3D exploded view of [Subject], showing all     |  |
|  | internal components floating in clean isometric space, [Lighting]...   |  |
|  +-------------------------------------------------------------------------+  |
|  Aspect Ratio Presets:  [X] 1:1 Square   [X] 16:9 Landscape   [X] 9:16 Story  |
|                                                                               |
|  Variables Configuration (Dynamic JSON Builder):                              |
|  - Key: "Subject"   | Label: "Main Object"   | Default: "Mechanical Watch"    |
|  - Key: "Lighting"  | Label: "Light Setup"   | Default: "Studio Softbox"      |
|  [+ Add Variable Field]                                                       |
+-------------------------------------------------------------------------------+
|  MEDIA ASSETS (Supabase Storage: command-assets):                             |
|  [Before Image (Original)]            [After Image (AI Generated)]           |
|  +---------------------------+        +---------------------------+           |
|  | [ Drag & Drop / Upload ]  |        | [ Drag & Drop / Upload ]  |           |
|  | Preview: watch_normal.webp|        | Preview: watch_exploded.wp|           |
|  | BlurHash: L6PZfSi_.AyE... |        | Ambient Glow: #06B6D4     |           |
|  +---------------------------+        +---------------------------+           |
+-------------------------------------------------------------------------------+
|  Changelog Note:  [ Updated lighting parameters for DALL-E 3 v2           ]   |
|  [ Cancel ]                                       [ Save & Publish Command ]  |
+-------------------------------------------------------------------------------+
```

---

## 11. Project Roadmap & Milestones

```mermaid
gantt
    title gptcommand Monorepo Development Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundation
    Turborepo Monorepo & PWA Setup       :done,    des1, 2026-09-01, 2026-09-04
    Supabase PostgreSQL & Storage Setup  :active,  des2, 2026-09-04, 2026-09-08
    Design System & Tailwind Tokens      :         des3, 2026-09-06, 2026-09-10
    
    section Phase 2: MVP Core & Upgrades
    Multi-Mode Comparison Slider & Peek  :         des4, 2026-09-11, 2026-09-16
    Command Palette Cmd+K & Search Grid  :         des5, 2026-09-17, 2026-09-22
    1-Click Copy & Multi-Model Selector  :         des6, 2026-09-23, 2026-09-26
    Seed 21 Commands in Supabase DB      :         des7, 2026-09-27, 2026-09-30
    
    section Phase 3: Admin CMS & Backend
    Better Auth & RBAC Security Guard    :         des8, 2026-10-01, 2026-10-06
    Command & Master Data CRUD Forms     :         des9, 2026-10-07, 2026-10-14
    Sharp, BlurHash & Storage Pipeline   :         des10, 2026-10-15, 2026-10-19
    Audit Logging & Scheduled Cronjob    :         des11, 2026-10-20, 2026-10-23
    
    section Phase 4: QA & Vercel Release
    Playwright E2E & Visual Regression   :         des12, 2026-10-24, 2026-10-28
    Performance, a11y & Security Audit   :         des13, 2026-10-29, 2026-10-30
    Vercel Production Deployment         :         des14, 2026-10-31, 2026-10-31
```

---

## 12. RACI Matrix (Responsibility Assignment)

| Role / Decision Area | PM (/pm) | Lead Frontend (/frontend) | Lead Backend (/backend) | Lead QA (/qa) | Stakeholder |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Product Vision & Scope** | **Accountable / Responsible** | Consulted | Consulted | Consulted | Informed |
| **Monorepo Architecture (Turborepo)** | Consulted | Responsible | **Accountable / Responsible** | Consulted | Informed |
| **UI/UX Design & Multi-Mode Comparison** | Consulted | **Accountable / Responsible** | Consulted | Consulted | Informed |
| **Command Palette & PWA Offline Vault** | Informed | **Accountable / Responsible** | Consulted | Consulted | Informed |
| **Supabase Schema & Connection Pooling**| Consulted | Consulted | **Accountable / Responsible** | Consulted | Informed |
| **API Contract & Safe Logic Flow** | Consulted | Consulted | **Accountable / Responsible** | Consulted | Informed |
| **Vercel CI/CD & Deploy Pipeline** | Consulted | Responsible | **Accountable / Responsible** | Consulted | Informed |
| **Test Cases, a11y & Quality Gates** | Consulted | Consulted | Consulted | **Accountable / Responsible** | Informed |
| **Release & Deployment Decision** | **Accountable** | Responsible | Responsible | Responsible | Sign-off |

*(R = Responsible, A = Accountable, C = Consulted, I = Informed)*

---

## 13. Success Metrics & Key Performance Indicators (KPIs)

1. **User Engagement & Viral Loop**:
   - Total prompt copy rate >= 40% dari total visitor unik.
   - Penggunaan Command Palette (`Cmd+K`) >= 25% dari total sesi desktop.
   - Click-through rate dari social media share (Dynamic OpenGraph) > 5.5%.
2. **Performance & Vercel Metrics**:
   - Google Lighthouse Performance Score >= 92.
   - Largest Contentful Paint (LCP) <= 2.2s.
   - Cumulative Layout Shift (CLS) <= 0.05.
   - Turborepo remote build time < 90 detik di Vercel CI.
3. **Operational & Data Quality**:
   - Waktu penambahan command baru oleh Admin melalui CMS < 2 menit per command.
   - Zero hardcoded data di repository frontend (`apps/web`).

---

## 14. Sign-off & Next Steps

Dokumen PRD **v1.2.0** ini telah lengkap merangkum seluruh saran penyempurnaan dari **`/pm`**, **`/frontend`**, **`/backend`**, dan **`/qa`**.

**Langkah Implementasi Berikutnya:**
1. Inisialisasi Turborepo workspace (`apps/web`, `apps/api`, `packages/database`, `packages/shared`, `packages/ui`).
2. Konfigurasi instance Supabase Cloud (PgBouncer connection string port 6543, bucket `command-assets`, dan RLS policies).
3. Migrasi skema Prisma (`packages/database/prisma/schema.prisma`) dan eksekusi seeder untuk 21 command awal.
4. Setup desain antarmuka Next.js dengan Shadcn UI, Framer Motion, dan `cmdk`.
