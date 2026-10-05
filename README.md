# Deep Jiyani — AI / ML Engineer Portfolio

A premium, production-grade personal portfolio website for **Deep Jiyani** (AI / ML Engineer · Generative AI & Full-Stack Development), created with a bespoke **Cinematic Dark** aesthetic, responsive layout, smooth micro-animations, and a **real, production-ready LLM-powered AI Twin chatbot**.

---

## ✨ Features & Architecture

- **Real LLM-Powered AI Twin (`POST /api/chat`)**:
  - Genuine conversational AI assistant reflecting Deep's professional background, skills, and projects.
  - OpenAI-compatible serverless backend architecture (`/api/chat.js`) deployable on Vercel or any Node.js environment.
  - Single source of truth in `data/deep-profile.json`.
  - Contextual multi-turn conversation memory for follow-up questions.
  - Strict server-side prompt engineering preventing hallucinations, enforcing accuracy, and redirecting out-of-scope inquiries.
  - Zero client-side API key exposure.
- **Cinematic Dark Design System**:
  - Obsidian dark palette (`#08080a`), rich crimson/terracotta (`#e0565b`), and atmospheric glassmorphism panels.
  - Clean typography system using **Plus Jakarta Sans** and **JetBrains Mono**.
- **Real Resume Projects & Interactive Modal**:
  - **NoteKar**: AI-powered WhatsApp bookkeeping and ERP assistant using a local Qwen model.
  - **Textile MES**: Manufacturing execution system for textile wet processing with live planning and traceability.
  - **VirtuLinked AI**: Local-LLM desktop outreach platform using Mixtral and Puppeteer.
  - **Smart AI Image Cropper**: Subject-aware computer vision pipeline with YOLOv8 & OpenCV.
  - Accessible `<dialog>` modal showing comprehensive architecture specs and tags.
- **Experience & Education Timeline**:
  - Verified milestones: Qwesys Digital Solutions (Jan 2026 – Present), DNJ TECHX, ByteWhales Infotech.
  - Education: B.E. in Computer Engineering at S. S. Atmanand Saraswati Institute of Technology (GTU), CGPA: 8.68/10.
- **Interactive Contact Deck**:
  - One-click copy email address (`deepj2510@gmail.com`) to clipboard with animated toast notification.
  - Direct links to LinkedIn (`www.linkedin.com/in/deep-jiyani2510`).

---

## 🛠️ Environment Variables Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Set the following environment variables:

| Variable | Description | Default |
|---|---|---|
| `LLM_API_KEY` | API key for OpenAI, Groq, OpenRouter, or other provider | Required for inference |
| `LLM_MODEL` | Model identifier to use (e.g., `gpt-4o-mini`, `llama-3.3-70b-versatile`) | `gpt-4o-mini` |
| `LLM_BASE_URL` | Base URL for OpenAI-compatible completions API | `https://api.openai.com/v1` |
| `PORT` | Local dev server port | `3000` |

---

## 🚀 How to Run Locally

### Option 1: Local Dev Server (Recommended - Includes Chat API)
Run with Node.js:
```bash
npm run dev
```
or:
```bash
node dev-server.js
```
Then visit `http://localhost:3000` in your browser. This runs both the static website and the `/api/chat` serverless endpoint locally.

### Option 2: Vercel CLI
```bash
npx vercel dev
```

---

## 🌐 Production Deployment

### Deploying to Vercel
1. Link your repository in the Vercel dashboard or run `npx vercel`.
2. In the Vercel Project Settings > **Environment Variables**, add:
   - `LLM_API_KEY`: Your provider API key
   - `LLM_MODEL`: (Optional, e.g. `gpt-4o-mini`)
   - `LLM_BASE_URL`: (Optional, e.g. `https://api.openai.com/v1` or `https://api.groq.com/openai/v1`)
3. Deploy! Vercel will automatically route `/api/chat` to `api/chat.js` and serve static files from the repository root.
