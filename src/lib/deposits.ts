import { prisma, postEntry, walletBalanceMinor } from "./ledger";

// The ONLY path that credits a wallet. Idempotent + double-entry + audited.
// provider = "manual" (admin reconciled bank/mobile-money) or "sandbox" (dev only).
export async function confirmDeposit(opts: {
  provider: string; providerRef: string; localIntentId: string;
  userId: string; amountMinor: bigint; actorId?: string;
}) {
  const wallet = await prisma.account.findFirst({ where: { userId: opts.userId, type: "USER_WALLET" } });
  if (!wallet) throw new Error("NO_WALLET");
  const entry = await postEntry({
    idempotencyKey: `deposit_${opts.provider}_${opts.providerRef}`,
    kind: "DEPOSIT",
    reference: opts.providerRef,
    actorId: opts.actorId,
    lines: [
      { accountCode: "PROVIDER_RECEIVABLE_STRIPE", direction: "DEBIT", amountMinor: opts.amountMinor },
      { accountCode: wallet.code, direction: "CREDIT", amountMinor: opts.amountMinor },
    ],
  });
  await prisma.paymentIntent.update({
    where: { id: opts.localIntentId },
    data: { status: "CONFIRMED", providerRef: opts.providerRef },
  });
  await prisma.auditLog.create({
    data: { actorId: opts.actorId, action: "DEPOSIT_CONFIRMED", payload: { provider: opts.provider, providerRef: opts.providerRef, intentId: opts.localIntentId } },
  });
  return { entry, balanceMinor: await walletBalanceMinor(opts.userId) };
}