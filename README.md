# Muda Movement Indonesia — Website & Chatbot AI (n8n)

Website multi-halaman **Muda Movement Indonesia** (*Learning, Developing, Empowering*) yang dibangun menggunakan React, TypeScript, Vite, dan Tailwind CSS, lengkap dengan integrasi **Live Preview Dokumen/SRT (View Only)** dan **Chatbot AI (MUDA Assistant)** berbasis **n8n + Google Gemini**.

## Fitur Utama
- **Multi-halaman**: Beranda (`/`), Tentang (`/tentang`), Program (`/program`), Detail Program (`/program/kepalin`, `/program/learning-camp`, `/program/rise-dream`), Arsip Karya & Dokumen (`/karya`), serta Kontak (`/kontak`).
- **Program Utama**:
  - **KEPALIN** — *Kepalkan Kebaikan, Bagikan Keberkahan* (Aktif · Kolaborasi Muda Movement × Rumah Zakat).
  - **Learning Camp MAI 15** — Kolaborasi dengan **MAI Institute** (`@mai_institute`).
  - **RISE DREAM** — *Every Dream Deserves a Chance* (**Coming Soon**), lengkap dengan pemutar audio narasi & subtitle sinkron (`.srt`).
- **Live Preview Hanya-Baca (No-Download)**: Modal preview langsung untuk dokumen `.docx`, `.pdf` (`#toolbar=0`), dan `.srt` tanpa tombol unduh, serta pemutar audio dengan `controlsList="nodownload noplaybackrate"`.
- **Chatbot AI (MUDA Assistant — n8n)**: Widget chat yang terhubung ke workflow n8n (`n8n/Muda_Movement_Chatbot_AI_n8n_Workflow.json`) menggunakan Google Gemini dan *Window Buffer Memory* per sesi pengunjung.

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env
# Isi VITE_N8N_CHAT_WEBHOOK_URL di file .env dengan URL Production Webhook n8n Anda
npm run dev
```

## Build Produksi

```bash
npm run build
```

## Workflow Chatbot n8n
File workflow siap impor tersedia di [`n8n/Muda_Movement_Chatbot_AI_n8n_Workflow.json`](n8n/Muda_Movement_Chatbot_AI_n8n_Workflow.json).
