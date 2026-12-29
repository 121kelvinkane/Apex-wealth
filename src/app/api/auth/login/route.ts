import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/ledger";
import { verifyPassword, createSessionToken, setSessionCookie, publicUser, HttpError, fail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    console.log("[LOGIN] Request received");
    const body = await req.json();
    console.log("[LOGIN] Parsed body:", { email: body.email, hasPassword: !!body.password });

    const user = await prisma.user.findUnique({ where: { email: body.email } });
    console.log("[LOGIN] User lookup result:", user ? `Found ${user.email}` : "Not found");

    if (!user?.passwordHash) {
      console.log("[LOGIN] No password hash on user record");
      throw new HttpError(401, "BAD_CREDENTIALS");
    }

    console.log("[LOGIN] Verifying password...");
    const isValid = await verifyPassword(body.password || "", user.passwordHash);
    console.log("[LOGIN] Password verification result:", isValid);

    if (!isValid) throw new HttpError(401, "BAD_CREDENTIALS");

    console.log("[LOGIN] Creating session token...");
    const token = await createSessionToken(user.id);
    
    const res = NextResponse.json({ user: publicUser(user) });
    setSessionCookie(res, token);
    console.log("[LOGIN] Success");
    return res;
  } catch (e: any) {
    console.error("[LOGIN] CRASH:", e);
    return fail(e);
  }
}