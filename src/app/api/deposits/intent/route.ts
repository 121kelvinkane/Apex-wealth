import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/ledger";
import { requireUser, HttpError, fail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const u = await requireUser();
    const { amountMinor } = await req.json();
    const amt = BigInt(amountMinor ?? 0);
    if (amt <= 0n || amt > 1_000_000n) throw new HttpError(400, "BAD_AMOUNT");
    const local = await prisma.paymentIntent.create({
      data: { userId: u.id, provider: "manual", amountMinor: amt, status: "PENDING", idempotencyKey: `intent_${randomUUID()}` },
    });
    return NextResponse.json({ intentId: local.id, sandbox: process.env.SANDBOX_MODE === "true" });
  } catch (e) { return fail(e); }
}