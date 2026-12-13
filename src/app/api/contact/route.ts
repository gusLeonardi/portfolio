import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 12_000;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5_000;
const WINDOW_SECONDS = 600;
const MAX_REQUESTS = 5;

interface ContactPayload { name?: unknown; email?: unknown; message?: unknown; company?: unknown; }
type MemoryEntry = { count: number; expiresAt: number };
const memoryRateLimit = new Map<string, MemoryEntry>();

function getClientIdentifier(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? request.headers.get("x-real-ip") ?? "unknown";
}

async function hashIdentifier(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

async function checkDistributedRateLimit(key: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const endpoint = url.endsWith("/pipeline") ? url : `${url.replace(/\/$/, "")}/pipeline`;
  const response = await fetch(endpoint, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify([["INCR", key], ["EXPIRE", key, WINDOW_SECONDS]]) });
  if (!response.ok) return null;
  const result = await response.json() as { result?: unknown }[];
  const count = Number(result?.[0]?.result ?? 0);
  return { allowed: count <= MAX_REQUESTS, retryAfter: WINDOW_SECONDS };
}

async function isRateLimited(request: Request) {
  const key = `portfolio:contact:${await hashIdentifier(getClientIdentifier(request))}`;
  try {
    const distributed = await checkDistributedRateLimit(key);
    if (distributed) return distributed;
  } catch {
    // The endpoint remains available if the optional distributed limiter is unavailable.
  }
  const now = Date.now();
  const current = memoryRateLimit.get(key);
  if (!current || current.expiresAt <= now) { memoryRateLimit.set(key, { count: 1, expiresAt: now + WINDOW_SECONDS * 1000 }); return { allowed: true, retryAfter: WINDOW_SECONDS }; }
  current.count += 1;
  if (memoryRateLimit.size > 1_000) for (const [entryKey, entry] of memoryRateLimit) if (entry.expiresAt <= now) memoryRateLimit.delete(entryKey);
  return { allowed: current.count <= MAX_REQUESTS, retryAfter: Math.ceil((current.expiresAt - now) / 1000) };
}

function errorResponse(error: string, status: number) { return NextResponse.json({ error }, { status }); }

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) return errorResponse("Request body is too large.", 413);
  const rate = await isRateLimited(request);
  if (!rate.allowed) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfter) } });

  let rawBody = "";
  try { rawBody = await request.text(); } catch { return errorResponse("Invalid request body.", 400); }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) return errorResponse("Request body is too large.", 413);
  let payload: ContactPayload;
  try { payload = JSON.parse(rawBody) as ContactPayload; } catch { return errorResponse("Invalid request body.", 400); }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return errorResponse("Invalid request body.", 400);
  if (typeof payload.company === "string" && payload.company.trim()) return NextResponse.json({ ok: true });
  if (typeof payload.name !== "string" || typeof payload.email !== "string" || typeof payload.message !== "string") return errorResponse("Invalid request fields.", 400);

  const name = payload.name.trim(); const email = payload.email.trim(); const message = payload.message.trim();
  if (name.length > MAX_NAME_LENGTH || email.length > MAX_EMAIL_LENGTH || message.length > MAX_MESSAGE_LENGTH) return errorResponse("One or more fields are too long.", 413);
  if (!name || !email || !message) return errorResponse("Missing required fields.", 400);
  if (!EMAIL_REGEX.test(email)) return errorResponse("Invalid email address.", 400);
  if (message.length < 10) return errorResponse("Message is too short.", 400);

  const apiKey = process.env.RESEND_API_KEY; const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey || !to) return errorResponse("Contact form is not configured yet.", 503);
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({ from: "Portfolio Contact <onboarding@resend.dev>", to: [to], replyTo: email, subject: `Novo contato de ${name}`, text: `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}` });
    if (error) return errorResponse("Failed to send message.", 502);
    return NextResponse.json({ ok: true });
  } catch { return errorResponse("Failed to send message.", 500); }
}
