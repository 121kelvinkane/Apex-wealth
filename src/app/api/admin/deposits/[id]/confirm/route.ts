import { NextRequest, NextResponse } from "next/server";
import { prisma, walletBalanceMinor } from "@/lib/ledger";
import { confirmDeposit } from "@/lib/deposits";
import { requireUser, HttpError, fail } from "@/lib/auth";

// PRODUCTION credit path: an ADMIN reconciles a bank/mobile-money transfer
// against the statement, then posts to the ledger. reference = external bank tx id.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireUser();
    if (admin.role !== "ADMIN") throw new HttpError(403, "ADMIN_ONLY");
    const { id } = await params;
    const { reference } = await req.json();
    if (!reference || String(reference).trim().length < 4) throw new HttpError(400, "BANK_REFERENCE_REQUIRED");
    const intent = await prisma.paymentIntent.findUnique({ where: { id } });
    if (!intent) throw new HttpError(404, "NO_INTENT");
    if (intent.status === "CONFIRMED")
      return NextResponse.json({ balanceMinor: (await walletBalanceMinor(intent.userId)).toString(), idempotent: true });
    const { balanceMinor } = await confirmDeposit({
      provider: "manual", providerRef: String(reference).trim(), localIntentId: intent.id,
      userId: intent.userId, amountMinor: intent.amountMinor, actorId: admin.id,
    });
    return NextResponse.json({ balanceMinor: balanceMinor.toString() });
  } catch (e) { return fail(e); }
}