import { NextResponse } from "next/server";
import { prisma } from "@/lib/ledger";
import { requireUser, publicUser, HttpError, fail } from "@/lib/auth";
export async function POST() {
  try {
    if (process.env.SANDBOX_MODE !== "true" || process.env.NODE_ENV === "production")
      throw new HttpError(403, "SANDBOX_DISABLED");
    const u = await requireUser();
    const updated = await prisma.user.update({ where: { id: u.id }, data: { kycStatus: "VERIFIED" } });
    await prisma.auditLog.create({ data: { actorId: u.id, action: "KYC_SIMULATED", payload: { sandbox: true } } });
    return NextResponse.json({ user: publicUser(updated) });
  } catch (e) { return fail(e); }
}