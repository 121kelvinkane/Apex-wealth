import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const codes = [
    { code: "PLATFORM_CLEARING", type: "PLATFORM_CLEARING" as const },
    { code: "PROVIDER_RECEIVABLE_STRIPE", type: "PROVIDER_RECEIVABLE" as const },
    { code: "REFERRAL_PAYABLE", type: "REFERRAL_PAYABLE" as const },
    { code: "REVENUE", type: "REVENUE" as const },
  ];
  for (const c of codes) await prisma.account.upsert({ where: { code: c.code }, update: {}, create: c });

  const demo = await prisma.user.upsert({ where: { email: "demo@gridbot.test" }, update: {}, create: { email: "demo@gridbot.test", role: "USER", kycStatus: "PENDING" } });
  await prisma.account.upsert({ where: { code: "USER_WALLET_DEMO" }, update: {}, create: { code: "USER_WALLET_DEMO", type: "USER_WALLET", userId: demo.id } });

  const admin = await prisma.user.upsert({
    where: { email: "admin@gridbot.test" }, update: {},
    create: { email: "admin@gridbot.test", role: "ADMIN", kycStatus: "VERIFIED", passwordHash: bcrypt.hashSync("AdminPass123!", 10) },
  });
  await prisma.account.upsert({ where: { code: `USER_WALLET_${admin.id}` }, update: {}, create: { code: `USER_WALLET_${admin.id}`, type: "USER_WALLET", userId: admin.id } });

  console.log("Seeded: chart of accounts + demo user (0 balance) + sandbox admin.");
}
main().finally(() => prisma.$disconnect());