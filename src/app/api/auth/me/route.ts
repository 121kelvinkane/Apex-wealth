import { NextResponse } from "next/server";
import { getSessionUser, publicUser } from "@/lib/auth";
export async function GET() {
  const u = await getSessionUser();
  return NextResponse.json({ user: u ? publicUser(u) : null });
}