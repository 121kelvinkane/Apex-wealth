import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/ledger";
import { hashPassword, createSessionToken, setSessionCookie, publicUser, HttpError, fail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    console.log("[REGISTER] Request received");
    const body = await req.json();
    const { email, password, name } = body;
    
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      throw new HttpError(400, "Please enter a valid email address");
    }
    if (!password || password.length < 8) {
      throw new HttpError(400, "Password must be at least 8 characters");
    }
    if (!name || name.trim().length < 2) {
      throw new HttpError(400, "Please enter your name");
    }
    
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new HttpError(409, "An account with this email already exists");
    
    const hash = await hashPassword(password);
    
    const user = await prisma.$transaction(async (tx) => {
      const u = await tx.user.create({ 
        data: { 
          email, 
          passwordHash: hash,
          name: name.trim()
        } 
      });
      
      await tx.account.create({ 
        data: { 
          code: `USER_WALLET_${u.id}`, 
          type: "USER_WALLET", 
          userId: u.id 
        } 
      });
      
      return u;
    });
    
    console.log("[REGISTER] User created, setting session cookie...");
    const token = await createSessionToken(user.id);
    
    const res = NextResponse.json({ user: publicUser(user) });
    setSessionCookie(res, token);
    
    console.log("[REGISTER] Success, cookie set");
    return res;
  } catch (e: any) {
    console.error("[REGISTER] CRASH:", e);
    return fail(e);
  }
}