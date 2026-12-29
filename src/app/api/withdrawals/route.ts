import { NextRequest, NextResponse } from "next/server";
import { prisma, postEntry, walletBalanceMinor } from "@/lib/ledger";
import { requireUser, HttpError, fail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    console.log("[WITHDRAW-API] Request received");
    const user = await requireUser();
    
    const { amountMinor } = await req.json();
    const amt = BigInt(amountMinor ?? 0);
    
    if (amt <= 0n) throw new HttpError(400, "BAD_AMOUNT");
    
    console.log("[WITHDRAW-API] Checking balance...");
    const balance = await walletBalanceMinor(user.id);
    if (balance < amt) throw new HttpError(400, "INSUFFICIENT_FUNDS");
    
    console.log("[WITHDRAW-API] Finding wallet account...");
    const wallet = await prisma.account.findFirst({ 
      where: { userId: user.id, type: "USER_WALLET" } 
    });
    if (!wallet) throw new HttpError(500, "NO_WALLET");
    
    console.log("[WITHDRAW-API] Creating withdrawal in transaction...");
    const result = await prisma.$transaction(async (tx) => {
      // Debit wallet (reserve funds)
      await postEntry({
        idempotencyKey: `withdrawal_init_${Date.now()}_${user.id}`,
        kind: "WITHDRAWAL",
        reference: "PENDING",
        actorId: user.id,
        lines: [
          { accountCode: wallet.code, direction: "DEBIT", amountMinor: amt },
          { accountCode: "PLATFORM_CLEARING", direction: "CREDIT", amountMinor: amt },
        ],
      });
      
      // Create withdrawal request
      const withdrawal = await tx.withdrawalRequest.create({
        data: { 
          userId: user.id, 
          amountMinor: amt, 
          status: "PENDING" 
        },
      });
      
      return withdrawal;
    });
    
    console.log("[WITHDRAW-API] Success");
    return NextResponse.json({ 
      withdrawal: result, 
      newBalance: (await walletBalanceMinor(user.id)).toString() 
    });
  } catch (e) {
    console.error("[WITHDRAW-API] Error:", e);
    return fail(e);
  }
}