import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "./ledger";

export const SESSION_COOKIE = "gw_session";
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET || "dev-only-change-me");

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export function fail(e: unknown) {
  if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
  return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
}
export const hashPassword = (p: string) => bcrypt.hash(p, 10);
export const verifyPassword = (p: string, h: string) => bcrypt.compare(p, h);

export async function createSessionToken(userId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })  // <-- ADD THIS LINE
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
}
export function setSessionCookie(res: NextResponse, token: string) {
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}
export async function getSessionUser() {
  const c = await cookies();
  const t = c.get(SESSION_COOKIE)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, secret());
    return await prisma.user.findUnique({ where: { id: payload.sub as string } });
  } catch { return null; }
}
export async function requireUser() {
  const u = await getSessionUser();
  if (!u) throw new HttpError(401, "UNAUTHENTICATED");
  return u;
}
export async function requireKyc(u: { kycStatus: string }) {
  if (u.kycStatus !== "VERIFIED") throw new HttpError(403, "KYC_REQUIRED");
  return u;
}
export const publicUser = (u: any) => ({ 
  id: u.id, 
  email: u.email, 
  name: u.name, // Add name
  role: u.role, 
  kycStatus: u.kycStatus 
});