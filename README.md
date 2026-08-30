# gptcommand — AI Image Prompt Showcase & Studio

[![Vercel](https://img.shields.io/badge/Deployed%20with-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-EF4444?style=for-the-badge&logo=turborepo)](https://turbo.build)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](./LICENSE)

**gptcommand** adalah platform web showcase, katalog interaktif, dan Content Management System (CMS) untuk prompt image generator AI (seperti ChatGPT DALL-E, Midjourney, Stable Diffusion, dan Flux).

---

## ✨ Fitur Utama

- ⚡ **Interactive Before/After Comparison**: 3 mode perbandingan visual (*Split Slider 60fps*, *Hover Peek*, dan *Side-by-Side Dual View*).
- ⌨️ **Global Command Palette (`Cmd+K` / `/`)**: Navigasi cepat ala Spotlight/Raycast untuk mencari command dan copy prompt instan.
- 🎯 **1-Click Copy Engine with Variable Injector**: Personalisasi variabel prompt (`[Subject]`, `[Lighting]`, `[Aspect Ratio]`) dengan live syntax highlighter.
- 🤖 **Multi-Model Support**: Format prompt disesuaikan per engine AI (**ChatGPT DALL-E 3**, **Midjourney v6**, **Flux.1**).
- 🖼️ **Dynamic Social OpenGraph Cards**: Auto-generate kartu share visual Before vs After via `@vercel/og`.
- 🛠️ **Admin CMS (Zero Hardcoded Master Data)**: CRUD dinamis untuk commands, categories, tags, image uploads ke Supabase Bucket, serta pencatatan audit log & riwayat versi.

---

## 🌿 Strategi Percabangan Git (Branching Model)

Proyek ini menerapkan *Standard Branching Workflow*:
- 🚀 **`main`**: Branch stabil untuk **Production Release** (terhubung otomatis ke domain produksi Vercel). Merge ke `main` dilakukan secara manual setelah validasi.
- 🛠️ **`dev`**: Branch aktif untuk **Development & Fitur Baru** (terhubung ke *Vercel Preview Deployments*). Seluruh proses coding harian dan commit dilakukan pada branch ini.

---

## 🏗️ Struktur Arsitektur Monorepo (Turborepo)

```
image-generator-gpt/
├── apps/
│   ├── web/            # Next.js 14+ PWA (Landing Page, Catalog, Admin CMS UI)
│   └── api/            # Express.js / Serverless API Handlers & Sharp Image Pipeline
├── packages/
│   ├── database/       # Prisma ORM Schema & Supabase Client
│   ├── shared/         # Zod Validation Schemas, TypeScript DTOs, & Utils
│   ├── ui/             # Shared Shadcn UI Primitives & Tailwind Tokens
│   └── config/         # Shared ESLint & TSConfig Tooling
├── PRD.md              # Product Requirements Document Lengkap (v1.2.0)
└── turbo.json          # Turborepo Pipeline Config
```

---

## 🗄️ Konfigurasi Supabase Database & Storage

- **Instance Region**: `ap-southeast-2` (Asia Pacific Southeast)
- **Project Ref**: `keyiuwecxaxexpfhhkqb`
- **Connection Pooler (Port 6543)**: Untuk Vercel Serverless Functions (`DATABASE_URL`)
- **Direct Connection (Port 5432)**: Untuk Prisma Migrations (`DIRECT_URL`)
- **Storage Bucket**: `command-assets` (Public CDN read + WebP optimization)

### Supabase Agent Skills Setup:
```bash
npx skills add supabase/agent-skills
```

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](./LICENSE).
