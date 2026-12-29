import { NextRequest, NextResponse } from "next/server";
import { prisma, walletBalanceMinor } from "@/lib/ledger";
import { confirmDeposit } from "@/lib/deposits";
import { requireUser, HttpError, fail } from "@/lib/auth";
export async function POST(req: NextRequest) {
  try {
    if (process.env.SANDBOX_MODE !== "true" || process.env.NODE_ENV === "production")
      throw new HttpError(403, "SANDBOX_DISABLED");
    const u = await requireUser();
    const { intentId } = await req.json();
    const intent = await prisma.paymentIntent.findFirst({ where: { id: intentId, userId: u.id } });
    if (!intent) throw new HttpError(404, "NO_INTENT");
    if (intent.status === "CONFIRMED")
      return NextResponse.json({ balanceMinor: (await walletBalanceMinor(u.id)).toString(), idempotent: true });
    const { balanceMinor } = await confirmDeposit({
      provider: "sandbox", providerRef: intent.id, localIntentId: intent.id,
      userId: u.id, amountMinor: intent.amountMinor, actorId: u.id,
    });
    return NextResponse.json({ balanceMinor: balanceMinor.toString() });
  } catch (e) { return fail(e); }
}