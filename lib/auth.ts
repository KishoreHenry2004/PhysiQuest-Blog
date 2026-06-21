import { createHmac, timingSafeEqual } from "crypto";

const secret = process.env.ADMIN_SESSION_SECRET || "change-this-local-development-secret";
const adminEmail = process.env.ADMIN_EMAIL || "admin@physiquest.local";
const adminPassword = process.env.ADMIN_PASSWORD || "PhysiQuest#2026";

export const adminCookieName = "physiquest_admin";

export function verifyAdminCredentials(email: string, password: string) {
  return email.trim().toLowerCase() === adminEmail.toLowerCase() && password === adminPassword;
}

export function createAdminToken(email: string) {
  const payload = Buffer.from(
    JSON.stringify({ email, role: "admin", exp: Date.now() + 1000 * 60 * 60 * 8 })
  ).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyAdminToken(token?: string) {
  if (!token || !token.includes(".")) return false;
  const [payload, signature] = token.split(".");
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const provided = Buffer.from(signature);
  const actual = Buffer.from(expected);
  if (provided.length !== actual.length || !timingSafeEqual(provided, actual)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed.role === "admin" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}
