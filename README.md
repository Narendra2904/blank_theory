# Blank Theory Studio

Official portfolio and client inquiry website for **Blank Theory** — a graphic design studio specializing in brand identity, packaging, and commercial ad key visuals.

## Features

- **Multi-page Studio Site**:
  - `/` (`site/index.html`) — Home showcase
  - `/work` (`site/work.html`) — Portfolio projects (`/projects` redirects to `/work`)
  - `/services` (`site/services.html`) — Service offerings and packages
  - `/about` (`site/about.html`) — Studio overview
  - `/contact` (`site/contact.html`) — Project inquiry form with service pre-selection (`?service=...&project=...`)
  - `/career` (`site/career.html`) & `/news` (`site/news.html`) — Additional pages
- **Node.js Static & API Server (`server.mjs`)**:
  - Serves extracted JavaScript chunks from `scripts/` and HTML/static assets from `site/`.
  - Resolves `/_next/image?url=...` locally from `site/`.
  - Handles `POST /api/contact` using **Resend / Brevo / Webhook HTTPS API** (for cloud free tiers like Render) or **Nodemailer SMTP** (for local or paid Node hosts) to email project inquiries directly to `enquiry.blanktheory@gmail.com`.
- **Social Links**: Integrated Behance profile (`https://www.behance.net/sushantchityal`) across navigation, overlays, and footers.

## Project Structure

```text
.
├── server.mjs           # Node.js HTTP server + SMTP contact API
├── package.json         # Project metadata, start script, nodemailer dependency
├── .env.example         # Environment variable template for SMTP
├── .gitignore           # Excludes node_modules and .env secrets
├── site/                # Static HTML pages, CSS, fonts, images, portfolio assets
│   ├── index.html
│   ├── work.html
│   ├── services.html
│   ├── about.html
│   ├── contact.html
│   ├── portfolio/
│   ├── brand/
│   └── _next/
└── scripts/             # Client-side JS bundles served by server.mjs
```

## Prerequisites

- **Node.js** `>= 18.0.0` (tested on Node `v24.22.3`)
- A **Gmail App Password** (if using Gmail SMTP) — requires 2-Step Verification enabled on the Google account.

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   On Windows PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
   Edit `.env` and add your 16-character Gmail App Password (without spaces):
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=enquiry.blanktheory@gmail.com
   SMTP_PASS=your16charapppassword
   CONTACT_TO_EMAIL=enquiry.blanktheory@gmail.com
   CONTACT_FROM_EMAIL=enquiry.blanktheory@gmail.com
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   The site will be available at `http://127.0.0.1:4173/`.

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `4173` | HTTP port the server listens on |
| `HOST` | `0.0.0.0` | Network interface to bind |
| `RESEND_API_KEY` | *(recommended on Render free tier)* | Resend HTTPS API key (uses port 443, never blocked on Render) |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` | Sender address for Resend (`onboarding@resend.dev` sends to your Resend account email) |
| `BREVO_API_KEY` | *(optional)* | Brevo HTTPS API key (alternative to Resend over port 443) |
| `EMAIL_WEBHOOK_URL` | *(optional)* | Custom HTTPS webhook URL (e.g., Google Apps Script Web App) |
| `SMTP_HOST` | `smtp.gmail.com` | Outgoing SMTP server hostname |
| `SMTP_PORT` | `465` | SMTP port (`465` uses TLS/SSL, `587` uses STARTTLS) |
| `SMTP_USER` | `enquiry.blanktheory@gmail.com` | SMTP login username |
| `SMTP_PASS` | *(required if using SMTP)* | SMTP password or Gmail App Password (blocked on Render Free tier) |
| `CONTACT_TO_EMAIL` | `enquiry.blanktheory@gmail.com` | Recipient email address for inquiries |
| `CONTACT_FROM_EMAIL` | `SMTP_USER` | Sender address shown in `From` header for SMTP/Brevo |

## API Endpoints

- `POST /api/contact` — Validates `name`, `email`, and `brief` (plus optional `service` and `budget`), formats an HTML + plain-text email with `Reply-To` set to the client's email, and sends it via SMTP.
- `POST /api/news/subscribe` — Newsletter endpoint returning `{ ok: true }`.
- `GET /_next/image?url=...` — Serves local image files from `site/`.

## Deployment

Because this project uses a persistent Node.js server (`node server.mjs`) with **Nodemailer SMTP** (`POST /api/contact`), deploy it to a **Node.js hosting platform** (not a static-only host like GitHub Pages):

### Recommended: Render (Free / Low-cost Node Web Service)
> **Important for Render Free Tier:** Render blocks outbound SMTP ports `25`, `465`, and `587` on Free web services, so `SMTP_PASS` (Gmail SMTP) will time out on the free tier. Use `RESEND_API_KEY` (HTTPS port `443`) on Render Free Tier instead!

1. Create a free account at [resend.com](https://resend.com) using `enquiry.blanktheory@gmail.com`, then create an API key.
2. Push your code to GitHub (`https://github.com/Narendra2904/blank_theory`).
3. Create a new **Web Service** on [Render](https://render.com) connected to your repository.
4. Configure:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add these environment variables in the Render **Environment** tab:
   - `RESEND_API_KEY` = `re_...` (your Resend API key)
   - `CONTACT_TO_EMAIL` = `enquiry.blanktheory@gmail.com`
   *(Remove `SMTP_PASS` or leave it unset when using `RESEND_API_KEY`. On a paid Render plan, Gmail `SMTP_PASS` works too.)*

### Alternative: Railway or Fly.io
- **Railway**: Connect the GitHub repo, set the same environment variables, and Railway automatically runs `npm install` + `npm start`.
- **VPS / Coolify / PM2**: Run `npm install`, create `.env`, and run `pm2 start server.mjs --name blank-theory` behind Nginx/Caddy with HTTPS.
