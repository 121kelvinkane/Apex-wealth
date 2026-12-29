import { NextResponse } from "next/server";
import { walletBalanceMinor } from "@/lib/ledger";
import { requireUser, fail } from "@/lib/auth";
export async function GET() {
  try {
    const u = await requireUser();
    return NextResponse.json({ balanceMinor: (await walletBalanceMinor(u.id)).toString(), currency: "XOF" });
  } catch (e) { return fail(e); }
}