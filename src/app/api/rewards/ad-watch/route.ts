import { NextRequest, NextResponse } from "next/server";
import { prisma, postEntry, walletBalanceMinor } from "@/lib/ledger";
import { requireUser, HttpError, fail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    console.log("[AD-REWARD] Request received");
    const user = await requireUser();
    
    const rewardAmount = 50n; 
    
    const wallet = await prisma.account.findFirst({ 
      where: { userId: user.id, type: "USER_WALLET" } 
    });
    
    if (!wallet) throw new HttpError(500, "NO_WALLET");
    
    // Ensure clearing account exists to prevent P2025 errors
    await prisma.account.upsert({
      where: { code: "PLATFORM_CLEARING" },
      update: {},
      create: { code: "PLATFORM_CLEARING", type: "PLATFORM_CLEARING" }
    });

    console.log("[AD-REWARD] Posting ledger entry...");
    await postEntry({
      idempotencyKey: `ad_reward_${Date.now()}_${user.id}`,
      kind: "REFERRAL_CREDIT", 
      reference: "AD_WATCH_REWARD",
      actorId: user.id,
      lines: [
        { accountCode: "PLATFORM_CLEARING", direction: "DEBIT", amountMinor: rewardAmount },
        { accountCode: wallet.code, direction: "CREDIT", amountMinor: rewardAmount },
      ],
    });
    
    console.log("[AD-REWARD] Success");
    return NextResponse.json({ 
      success: true, 
      reward: rewardAmount.toString(),
      newBalance: (await walletBalanceMinor(user.id)).toString() 
    });
  } catch (e: any) {
    console.error("[AD-REWARD] Error:", e);
    return fail(e);
  }
}