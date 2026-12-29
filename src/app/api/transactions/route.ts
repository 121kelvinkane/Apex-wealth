import { NextResponse } from "next/server";
import { prisma } from "@/lib/ledger";
import { requireUser, fail } from "@/lib/auth";
export async function GET() {
  try {
    const u = await requireUser();
    const wallet = await prisma.account.findFirst({ where: { userId: u.id, type: "USER_WALLET" } });
    if (!wallet) return NextResponse.json({ transactions: [] });
    const lines = await prisma.ledgerLine.findMany({
      where: { accountId: wallet.id }, include: { entry: true },
      orderBy: { createdAt: "desc" }, take: 50,
    });
    return NextResponse.json({
      transactions: lines.map((l) => ({
        id: l.id, kind: l.entry.kind, direction: l.direction,
        amountMinor: l.amountMinor.toString(), reference: l.entry.reference,
        status: l.entry.status, createdAt: l.createdAt,
      })),
    });
  } catch (e) { return fail(e); }
}