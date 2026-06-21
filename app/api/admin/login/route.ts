import { NextResponse } from "next/server";
import { adminCookieName, createAdminToken, verifyAdminCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") || "");
  const password = String(form.get("password") || "");

  if (!verifyAdminCredentials(email, password)) {
    return NextResponse.redirect(new URL("/admin/login?auth=failed", request.url), { status: 303 });
  }

  const response = NextResponse.redirect(new URL("/admin/dashboard", request.url), { status: 303 });
  response.cookies.set(adminCookieName, createAdminToken(email), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/"
  });
  return response;
}
