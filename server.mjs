import http from "node:http";
import { readFileSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import nodemailer from "nodemailer";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));
const SCRIPTS_DIR = join(ROOT, "scripts");
const SITE_DIR = join(ROOT, "site");
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "0.0.0.0";

/** Load key=value pairs from .env into process.env without overriding existing env vars. */
function loadDotEnv(envPath) {
  let content;
  try {
    content = readFileSync(envPath, "utf8");
  } catch {
    return;
  }
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadDotEnv(join(ROOT, ".env"));

const CONTACT_TO_EMAIL = (process.env.CONTACT_TO_EMAIL || "enquiry.blanktheory@gmail.com").trim();
const SMTP_HOST = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
const SMTP_PORT = Number((process.env.SMTP_PORT || "465").trim());
const SMTP_USER = (process.env.SMTP_USER || CONTACT_TO_EMAIL).trim();
const SMTP_PASS = (process.env.SMTP_PASS || "").trim();
const CONTACT_FROM_EMAIL = (process.env.CONTACT_FROM_EMAIL || SMTP_USER).trim();
const RESEND_API_KEY = (process.env.RESEND_API_KEY || "").trim();
const RESEND_FROM_EMAIL = (process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev").trim();
const BREVO_API_KEY = (process.env.BREVO_API_KEY || "").trim();
const EMAIL_WEBHOOK_URL = (process.env.EMAIL_WEBHOOK_URL || "").trim();

let mailTransporter = null;
function getTransporter() {
  if (!SMTP_PASS) return null;
  if (!mailTransporter) {
    mailTransporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });
  }
  return mailTransporter;
}

function activeEmailProvider() {
  if (RESEND_API_KEY) return "resend";
  if (BREVO_API_KEY) return "brevo";
  if (EMAIL_WEBHOOK_URL) return "webhook";
  if (SMTP_PASS) return "smtp";
  return "none";
}

function hasEmailProvider() {
  return activeEmailProvider() !== "none";
}

/** Send inquiry via HTTPS API (port 443, works on Render free tier) or SMTP fallback. */
async function sendInquiryEmail({ name, email, service, budget, brief, subject, text, html }) {
  if (RESEND_API_KEY) {
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "User-Agent": "blank-theory-studio/1.0",
      },
      body: JSON.stringify({
        from: `Blank Theory Inquiry <${RESEND_FROM_EMAIL}>`,
        to: [CONTACT_TO_EMAIL],
        reply_to: [email],
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Resend API error ${resp.status}: ${errText}`);
    }
    return "resend";
  }

  if (BREVO_API_KEY) {
    const resp = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": BREVO_API_KEY,
        "Content-Type": "application/json",
        "User-Agent": "blank-theory-studio/1.0",
      },
      body: JSON.stringify({
        sender: { name: "Blank Theory Inquiry", email: CONTACT_FROM_EMAIL },
        to: [{ email: CONTACT_TO_EMAIL }],
        replyTo: { email, name },
        subject,
        textContent: text,
        htmlContent: html,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Brevo API error ${resp.status}: ${errText}`);
    }
    return "brevo";
  }

  if (EMAIL_WEBHOOK_URL) {
    const resp = await fetch(EMAIL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: CONTACT_TO_EMAIL, name, email, service, budget, brief, subject, text, html }),
      signal: AbortSignal.timeout(15000),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Webhook error ${resp.status}: ${errText}`);
    }
    return "webhook";
  }

  const transporter = getTransporter();
  await transporter.sendMail({
    from: `"Blank Theory Inquiry" <${CONTACT_FROM_EMAIL}>`,
    to: CONTACT_TO_EMAIL,
    replyTo: `"${name.replaceAll('"', "")}" <${email}>`,
    subject,
    text,
    html,
  });
  return "smtp";
}

function sanitizeHeaderValue(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".mp4": "video/mp4",
  ".wav": "audio/wav",
};

/** Resolve a URL path safely inside baseDir, returning null on traversal. */
function safeResolve(baseDir, relPath) {
  const cleaned = normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const full = resolve(baseDir, cleaned);
  if (full !== baseDir && !full.startsWith(baseDir + (process.platform === "win32" ? "\\" : "/"))) {
    return null;
  }
  return full;
}

async function tryReadRegularFile(filePath) {
  if (!filePath) return null;
  try {
    const info = await stat(filePath);
    if (!info.isFile()) return null;
    return await readFile(filePath);
  } catch {
    return null;
  }
}

function contentTypeFor(filePath) {
  return MIME_TYPES[extname(filePath).toLowerCase()] || "application/octet-stream";
}

function send(res, status, body, contentType) {
  res.writeHead(status, {
    "Content-Type": contentType,
    "Cache-Control": "no-cache",
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  const pathname = decodeURIComponent(parsed.pathname);

  if (req.method === "POST" && pathname === "/api/news/subscribe") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ ok: true, localPreview: true, message: "Subscribed in local preview." }));
    return;
  }

  if (req.method === "POST" && pathname === "/api/contact") {
    const chunks = [];
    let totalBytes = 0;
    for await (const chunk of req) {
      totalBytes += chunk.length;
      if (totalBytes > 1024 * 1024) {
        sendJson(res, 413, { ok: false, error: "Request payload too large." });
        return;
      }
      chunks.push(chunk);
    }

    let payload = {};
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    } catch {
      sendJson(res, 400, { ok: false, error: "Invalid request payload." });
      return;
    }

    const name = sanitizeHeaderValue(payload.name);
    const email = sanitizeHeaderValue(payload.email);
    const service = sanitizeHeaderValue(payload.service || "Project Inquiry");
    const budget = sanitizeHeaderValue(payload.budget);
    const brief = String(payload.brief || "").trim();

    if (!name || !email || !brief || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sendJson(res, 400, {
        ok: false,
        error: "Please enter a valid name, email address, and project brief.",
      });
      return;
    }

    console.log("[Blank Theory Inquiry]", { name, email, service, budget, brief });

    if (!hasEmailProvider()) {
      console.error("[Blank Theory Inquiry] No email provider configured (set RESEND_API_KEY, BREVO_API_KEY, EMAIL_WEBHOOK_URL, or SMTP_PASS).");
      sendJson(res, 503, {
        ok: false,
        error: `Email delivery is not configured yet. Please email ${CONTACT_TO_EMAIL} directly.`,
      });
      return;
    }

    const subject = `New Project Inquiry from ${name} — ${service}`;
    const textLines = [
      "New Project Inquiry from Blank Theory website",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      ...(budget ? [`Budget: ${budget}`] : []),
      "",
      "Project Brief:",
      brief,
    ];

    const htmlBody = `
      <div style="font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; color: #111; line-height: 1.5; max-width: 600px;">
        <h2 style="margin: 0 0 16px;">New Project Inquiry</h2>
        <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
          <tr><td style="padding: 6px 12px 6px 0; color: #666; width: 100px;"><strong>Name</strong></td><td style="padding: 6px 0;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 12px 6px 0; color: #666;"><strong>Email</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 6px 12px 6px 0; color: #666;"><strong>Service</strong></td><td style="padding: 6px 0;">${escapeHtml(service)}</td></tr>
          ${budget ? `<tr><td style="padding: 6px 12px 6px 0; color: #666;"><strong>Budget</strong></td><td style="padding: 6px 0;">${escapeHtml(budget)}</td></tr>` : ""}
        </table>
        <div style="padding: 14px; background: #f6f6f6; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(brief)}</div>
      </div>
    `;

    try {
      const provider = await sendInquiryEmail({
        name,
        email,
        service,
        budget,
        brief,
        subject,
        text: textLines.join("\n"),
        html: htmlBody,
      });
      console.log(`[Blank Theory Inquiry] Email sent via ${provider} to ${CONTACT_TO_EMAIL}`);
      sendJson(res, 200, { ok: true, message: "Inquiry received." });
    } catch (err) {
      const provider = activeEmailProvider();
      const reason = String(err?.message || err?.code || "Unknown error");
      console.error(`[Blank Theory Inquiry] Email send failed (${provider}):`, err);
      sendJson(res, 500, {
        ok: false,
        provider,
        reason,
        error: `Could not send email right now. Please email ${CONTACT_TO_EMAIL} directly.`,
      });
    }
    return;
  }

  if (req.method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      provider: activeEmailProvider(),
      to: CONTACT_TO_EMAIL,
    });
    return;
  }

  if (pathname === "/projects") {
    res.writeHead(302, { Location: "/work" });
    res.end();
    return;
  }

  // Serve Next.js /_next/image?url=... from local static assets in site/
  if (pathname === "/_next/image") {
    const imgUrl = parsed.searchParams.get("url") || "";
    const localRel = imgUrl.replace(/^\/+/, "");
    const candidate = safeResolve(SITE_DIR, localRel);
    const buf = await tryReadRegularFile(candidate);
    if (buf) {
      send(res, 200, buf, contentTypeFor(candidate));
      return;
    }
    send(res, 404, "Image not found", "text/plain; charset=utf-8");
    return;
  }

  // 1. Prefer the exact REA-extracted JavaScript files in scripts/
  const rel = pathname.replace(/^\/+/, "");
  if (rel) {
    const fromScripts = safeResolve(SCRIPTS_DIR, rel);
    const scriptBuf = await tryReadRegularFile(fromScripts);
    if (scriptBuf) {
      send(res, 200, scriptBuf, contentTypeFor(fromScripts));
      return;
    }
  }

  // 2. Serve HTML pages and static assets (CSS, fonts, images) from site/
  const candidates =
    pathname === "/"
      ? ["index.html"]
      : [rel, `${rel}.html`, join(rel, "index.html")];

  for (const cand of candidates) {
    const full = safeResolve(SITE_DIR, cand);
    const buf = await tryReadRegularFile(full);
    if (buf) {
      send(res, 200, buf, contentTypeFor(full));
      return;
    }
  }

  send(res, 404, "Not found", "text/plain; charset=utf-8");
});

server.listen(PORT, HOST, () => {
  const displayHost = HOST === "0.0.0.0" ? "127.0.0.1" : HOST;
  console.log(`Blank Theory studio server running at http://${displayHost}:${PORT}/`);
});
