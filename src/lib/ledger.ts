import { PrismaClient, EntryKind } from "@prisma/client";
export const prisma = new PrismaClient();
type LineInput = { accountCode: string; direction: "DEBIT" | "CREDIT"; amountMinor: bigint | number };

// Double-entry, idempotent, atomic. User wallet is a LIABILITY: CREDIT increases balance.
export async function postEntry(opts: { idempotencyKey: string; kind: EntryKind; reference?: string; actorId?: string; lines: LineInput[] }) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.journalEntry.findUnique({ where: { idempotencyKey: opts.idempotencyKey }, include: { lines: true } });
    if (existing) return existing; // idempotency: never double-post
    const debits = opts.lines.filter(l => l.direction === "DEBIT").reduce((s, l) => s + BigInt(l.amountMinor), 0n);
    const credits = opts.lines.filter(l => l.direction === "CREDIT").reduce((s, l) => s + BigInt(l.amountMinor), 0n);
    if (debits !== credits) throw new Error("UNBALANCED_ENTRY");
    if (debits <= 0n) throw new Error("NON_POSITIVE_ENTRY");
    const accounts = await tx.account.findMany({ where: { code: { in: opts.lines.map(l => l.accountCode) } } });
    const map = new Map(accounts.map(a => [a.code, a.id]));
    for (const l of opts.lines) if (!map.has(l.accountCode)) throw new Error("UNKNOWN_ACCOUNT:" + l.accountCode);
    const entry = await tx.journalEntry.create({
      data: {
        idempotencyKey: opts.idempotencyKey, kind: opts.kind, reference: opts.reference,
        status: "POSTED", postedAt: new Date(),
        lines: { create: opts.lines.map(l => ({ accountId: map.get(l.accountCode)!, direction: l.direction, amountMinor: BigInt(l.amountMinor), currency: "XOF" })) },
      },
      include: { lines: true },
    });
    await tx.auditLog.create({ data: { actorId: opts.actorId, action: "LEDGER_POST", payload: { entryId: entry.id, kind: opts.kind, reference: opts.reference } } });
    return entry;
  });
}

export async function walletBalanceMinor(userId: string): Promise<bigint> {
  const acct = await prisma.account.findFirst({ where: { userId, type: "USER_WALLET" } });
  if (!acct) return 0n;
  const agg = await prisma.ledgerLine.groupBy({ by: ["direction"], where: { accountId: acct.id }, _sum: { amountMinor: true } });
  let bal = 0n;
  for (const g of agg) { const s = g._sum.amountMinor ?? 0n; bal += g.direction === "CREDIT" ? s : -s; }
  return bal;
}